# Spec — gerador do feed global (`scripts/gerar-feed-global.js`)

Especificação do comportamento **atual** do gerador, levantada por caracterização:
cada linha abaixo tem um teste que a fixa. Serve de rede de segurança — qualquer
correção futura precisa manter tudo que está marcado `OK`, e o que está marcado
`BUG` é a lista de trabalho.

```sh
npm test                 # a suíte toda (90 testes)
npm run test:logica      # só o determinístico e offline: unitários + fixtures
npm run test:contrato    # só o contrato do feed-entreblogs.xml publicado
TESTE_LENTO=1 npm test   # inclui o FU-11, que leva 20s
```

| | |
|---|---|
| Alvo | `scripts/gerar-feed-global.js` |
| Unitários | `test/{get-text,get-link,xml-escape,fetch-url,buscar-feed}.test.mjs` |
| Contrato do documento | `test/feed-contrato.test.mjs` |
| Integração com feeds reais | `test/integracao.test.mjs` + `test/fixtures/` |

Estado em 2026-11-28: **87 verdes, 2 `todo`, 1 pulado (FU-11), 0 falhas**.

Os dois `todo` são o BUG-02 (CT-03) e o BUG-01 (CT-04): defeitos reais, ainda não
corrigidos. Aparecem no log como falha, mas não derrubam o job — senão o gate de
CI impediria a geração do feed em produção por causa de bug que já estava lá.
**Ao corrigir cada um, remova o `{ todo }` e o teste passa a reprovar de verdade.**

### Como a CI usa isso

| Workflow | Roda | Bloqueia? |
|---|---|---|
| `.github/workflows/testes.yml` | `npm test` em todo PR e push na main | sim |
| `.github/workflows/gerar-feed-global.yml` | `npm run test:logica` antes de gerar | sim |
| idem | `npm run test:contrato` depois de gerar | não, é relatório |

O contrato fica fora do gate de propósito: ele mede o feed publicado, que depende
dos 118 blogs de terceiros. O CT-06 vai ficar vermelho quando o feed passar de
15 MiB — e aí bloquearia a geração do feed, que é o oposto do que se quer.

O workflow também confere se o feed foi realmente gerado (existe, passa de 1 MB,
fecha com `</rss>`), como rede contra falha silenciosa.

## Seam sob teste

As funções exportadas do gerador (`fetchUrl`, `getText`, `getLink`, `xmlEscape`,
`buscarFeed`), mais o documento final como contrato.

**Fora do seam:** `main()` concentra leitura do yml, rede, ordenação, montagem do
XML e escrita em disco numa função só, sem injeção de dependência. Ordenação,
filtro de link e o template do `<item>` não são alcançáveis sem extrair essas
partes — é a primeira mudança a decidir.

Única alteração feita no código de produção até aqui: `export` nas funções e um
guard para o `main()` só rodar em execução direta. **Zero mudança de lógica.**

## Marcadores

`OK` = comportamento intencional · `QUIRK` = surpreende mas não causa dano hoje ·
`BUG` = defeito.

---

## 1. Pipeline

```
participantes.yml
      │  main(): filtra entradas com feed não-vazio
      ▼
fetchUrl ──► buscarFeed ──► { title, link, date, description, blog }
                                   │
                                   ▼
                           main(): flat → filter(link) → sort(date desc)
                                   ▼
                           feed-entreblogs.xml
```

Feed que falha nunca derruba a execução: `buscarFeed` captura tudo e devolve `[]`.
Isso é intencional — blog fora do ar não pode impedir a geração dos outros.

## 2. `fetchUrl(url, redirects = 0)`

Fronteira de sistema. Os testes sobem um servidor HTTP real em `127.0.0.1` em vez
de stubbar o módulo `http` do Node.

| ID | Comportamento | |
|---|---|---|
| FU-01 | Envia `User-Agent: Mozilla/5.0 (compatible; Entreblogs/1.0; +https://entreblogs.com.br)`. Sem ele, mrclmlt, marinabonela e clandestini respondem 406 | OK |
| FU-02 | Envia `Accept` com `application/rss+xml` e `application/atom+xml` | OK |
| FU-03 | Em 200, resolve com o corpo como string UTF-8 | OK |
| FU-04 | Concatena todos os chunks **antes** de decodificar, então caractere multibyte partido entre chunks não corrompe | OK |
| FU-05 | Segue 301, 302, 303, 307 e 308 — **desde que o `location` seja absoluto** | OK |
| FU-06 | Acima de 5 redirecionamentos rejeita com `Too many redirects` | OK |
| FU-07 | Status fora de 200 e fora da lista de redirect rejeita com `HTTP <status>` | OK |
| FU-08 | Redirect sem header `location` não é seguido; vira `HTTP 301` | QUIRK |
| FU-09 | Erro de socket (conexão recusada) rejeita com o erro original | OK |
| FU-10 | `location` **relativo** vai cru para `http.get`, que exige URL absoluta → rejeita com `ERR_INVALID_URL`. O blog desaparece do feed em silêncio | BUG-04 |
| FU-11 | Estourando `TIMEOUT_MS` (20s) destrói o request e rejeita com `Timeout`. Pulado por padrão por levar 20s | OK |

Não coberto: a escolha entre `https` e `http` por `url.startsWith('https')` — testar
o ramo https exigiria certificado local, e o ganho não paga a complexidade.

## 3. `getText(val)`

Normaliza os formatos que o `xml2js` produz com `explicitArray: true`.

| ID | Entrada | Saída | |
|---|---|---|---|
| GT-01 | `'texto'` | `'texto'` | OK |
| GT-02 | `null`, `undefined`, `''`, `false` | `''` | OK |
| GT-03 | `['a','b','c']` | `'a'` — só o primeiro | OK |
| GT-04 | `[]` | `''` | OK |
| GT-05 | `{ _: 'conteudo' }` | `'conteudo'` | OK |
| GT-06 | `{ $t: 'conteudo' }` | `'conteudo'` | OK |
| GT-07 | `{ outro: 'x' }` | `''` | OK |
| GT-08 | `[[{ _: 'fundo' }]]` | `'fundo'` — desce recursivamente | OK |
| GT-09 | `0` | `''` — o guard `!val` pega o zero antes do `String(val)` | QUIRK |
| GT-10 | `42` | `'42'` | OK |
| GT-11 | `{ _: '', $t: 'reserva' }` | `'reserva'` — a cadeia `\|\|` trata `_` vazio como ausente | QUIRK |
| GT-12 | `{ $: { href } }` | `''` — objeto de atributos não é confundido com texto | OK |

## 4. `getLink(val)`

Extrai a URL do `<link>` de Atom, onde o link do post vem em `rel="alternate"`
junto de outros `rel` (self, replies, edit).

| ID | Entrada | Saída | |
|---|---|---|---|
| GL-01 | `'https://x/'` | a própria string | OK |
| GL-02 | falsy | `''` | OK |
| GL-03 | array com `alternate` no meio de outros `rel` | o `href` do `alternate` | OK |
| GL-04 | array com dois `alternate` | o **primeiro** | OK |
| GL-05 | array sem `alternate` | `href` do primeiro elemento | OK |
| GL-06 | `['https://x/']` | `'https://x/'` via `getText` | OK |
| GL-07 | `alternate` sem `href` | `''` | OK |
| GL-08 | primeiro elemento com `$` mas sem `href` | `''` | OK |
| GL-09 | `{ $: { href } }` | esse `href` | OK |
| GL-10 | `{ _: 'https://x/' }` | `'https://x/'` via `getText` | OK |
| GL-11 | `'javascript:alert(1)'` | passa inalterado — não valida esquema | QUIRK |
| GL-12 | `[]` | `''` | OK |

## 5. `xmlEscape(str)`

Protege os campos que vão fora de CDATA: `title`, `link` e `guid`.

| ID | Comportamento | |
|---|---|---|
| XE-01 | `&` → `&amp;` | OK |
| XE-02 | `<` → `&lt;` | OK |
| XE-03 | `>` → `&gt;` | OK |
| XE-04 | `"` → `&quot;` | OK |
| XE-05 | `'` → `&apos;` | OK |
| XE-06 | Troca o `&` primeiro, então `<` não vira `&amp;lt;` | OK |
| XE-07 | Texto sem caractere especial passa intacto, acento incluído | OK |
| XE-08 | **Não é idempotente**: `'&amp;'` → `'&amp;amp;'`. É o que produz `Google Agenda &amp;amp; Google Tarefas` no feed publicado | BUG-01 |
| XE-09 | `null` → `'null'`, `undefined` → `'undefined'` (passa por `String()`) | QUIRK |
| XE-10 | `2026` → `'2026'` | OK |
| XE-11 | Escapa os cinco numa só passada | OK |

## 6. `buscarFeed(url)`

| ID | Comportamento | |
|---|---|---|
| BF-01 | Detecta RSS por `rss.channel` e lê `channel[0].item` | OK |
| BF-02 | Detecta Atom por `feed.entry` | OK |
| BF-03 | Formato não reconhecido → `[]` e avisa no log | OK |
| BF-04 | XML malformado → `[]` e avisa | OK |
| BF-05 | Erro de HTTP → `[]`, sem lançar | OK |
| BF-06 | Corta em `POSTS_POR_BLOG` (30) itens por blog | OK |
| BF-07 | Remove `<!DOCTYPE ...>` antes do parse | OK |
| BF-08 | Remove `<!ENTITY ...>` antes do parse (evita expansão de entidade) | OK |
| BF-09 | RSS: usa `<link>`; se vazio, cai para `<guid>` | OK |
| BF-10 | RSS: `content:encoded` tem precedência sobre `<description>` | OK |
| BF-11 | RSS: sem `<pubDate>` a data vira época zero (1970), e o post vai para o fim da ordenação em vez de ser descartado | QUIRK |
| BF-12 | Atom: usa `<updated>` e **ignora `<published>`**, então post antigo editado sobe para o topo. **Decidido em 2026-11-28: manter assim.** Trocar para `published` reembaralharia o feed uma vez e remarcaria itens como não lidos em alguns leitores | decisão |
| BF-13 | Atom: `<content>` tem precedência sobre `<summary>` | OK |
| BF-14 | Atom: sem `<updated>` a data vira época zero | QUIRK |
| BF-15 | `channel` sem nenhum `item` → `[]` | OK |
| BF-16 | `blog` sai sempre `''` — quem preenche é o `main()` | OK |
| BF-17 | `pubDate` que o `Date` não entende produz `Invalid Date`, e o `toUTCString()` do `main()` escreve a string literal `"Invalid Date"` no XML | BUG-05 |
| BF-18 | As cinco entidades previstas em XML são resolvidas pelo parser; o que vem duplamente codificado da origem (`&amp;amp;`) sobra como `&amp;` | OK |
| BF-19 | CDATA na description é entregue sem as marcas | OK |

## 7. Contrato do documento final

Roda sobre o `feed-entreblogs.xml` versionado, não sobre a rede.

| ID | Regra | Hoje |
|---|---|---|
| CT-01 | CDATA e `<item>` balanceados, declaração XML e `</rss>` no lugar | passa |
| CT-02 | Todo `<item>` tem title, link, guid, pubDate e description | passa |
| CT-03 | `<guid>` único no feed | **falha (`todo`)** — `dudalog.neocities.org/changelog/` ×5 |
| CT-04 | Nenhum título com escape duplo | **falha (`todo`)** — 1 título |
| CT-05 | Nenhum `]]>` dentro de CDATA | passa (latente) |
| CT-06 | Documento abaixo de 15 MiB | passa a 87,7% (13,16 MiB) |
| CT-07 | Todo `<link>` é http(s) absoluto | passa |
| CT-08 | Todo `<pubDate>` é data válida | passa |
| CT-09 | Itens em ordem decrescente de data | passa |
| CT-10 | O canal declara título, link, idioma e `rel="self"` | passa |

## 8. Integração com feeds reais

Respostas verbatim de 7 feeds, capturadas em 2026-11-28 e servidas por servidor
local. Procedência e motivo de cada uma: `test/fixtures/README.md`.

| Teste | O que prova |
|---|---|
| `dudalog` | RSS à mão; 28 itens, primeiro item e data conferidos |
| `dudalog` duplicados | 28 itens → **24 links distintos**; o `/changelog/` repete 5× e os 5 geram o mesmo `<guid>` (BUG-02 com dado real) |
| `dudalog` `/en/` | o feed pt-br ainda traz 4 posts em inglês — do autor, não nosso |
| `heyimbriel` | Atom do Bear Blog; título com emoji |
| `heyimbriel` updated | `published` 22:58 vs `updated` 22:59 → o gerador usa o 22:59 (BUG-06 com dado real) |
| `fjnet` | Atom do Jekyll |
| `fjnet` relativo | `src="/blog/assets/img/fe.jpg"` passa cru para o CDATA, sem reescrita |
| `marinabonela` | WordPress; pega os 8892 chars do `content:encoded`, não os 320 do resumo |
| `marinabonela` link | link com `&` e `utm_*` sobrevive ao `xmlEscape` |
| `erro418` | Atom do Blogger; escolhe `alternate` entre self/replies/edit |
| `erro418` editado | `published` 10:38 vs `updated` 14:30 → usa o 14:30 (BUG-06) |
| `oitonotedio` | mesma origem Blogger servida como RSS via `?alt=rss` |
| `luademarte` | Feedburner: feed num domínio, links do post em outro |
| todas | nenhum post sem link, sem título ou com data inválida |
| todas | nenhuma description contém `]]>` (sentinela do BUG-03) |

## 9. Defeitos conhecidos

| ID | Defeito | Teste | Evidência | Severidade |
|---|---|---|---|---|
| BUG-01 | `xmlEscape` não é idempotente, então título que já vem escapado da origem é escapado de novo | CT-04 (`todo`), XE-08 | 1 título no feed publicado | baixa, cosmética |
| BUG-02 | Dois posts com o mesmo `link` geram `<guid>` idêntico; leitor que deduplica por guid descarta os repetidos | CT-03 (`todo`), integração dudalog | 5 itens → 1 no Miniflux | média |
| BUG-03 | `]]>` na description encerra o CDATA antes da hora e invalida o documento inteiro | CT-05, integração (sentinelas) | nenhuma ocorrência hoje | **alta** se ocorrer |
| BUG-04 | `location` relativo em redirect não é resolvido contra a URL de origem | FU-10 | — | baixa |
| BUG-05 | `pubDate` inválido na origem vira a string `"Invalid Date"` no XML | BF-17 | nenhuma ocorrência hoje | média se ocorrer |
| ~~BUG-06~~ | Atom usa `updated` em vez de `published`, então editar um post antigo o joga para o topo | BF-12, integração heyimbriel e erro418 | 2 casos reais nas fixtures | **não é defeito: comportamento mantido por decisão de 2026-11-28** |
| BUG-07 | Nada limita o tamanho do documento; o teto padrão do Miniflux é 15 MiB | CT-06 | 13,16 MiB = 87,7% do teto | **alta**, crescente |

Fora da lista, por não serem defeito do nosso código: os 4 posts `/en/` no feed do
dudalog (escolha do autor) e o 403 do `inteligencianatural.social.br` para o IP do
runner do GitHub Actions (bloqueio na origem).
