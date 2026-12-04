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

Estado em 2026-11-28: **141 verdes, 1 pulado (FU-11), 0 falhas, 0 `todo`**.

Sete dos oito defeitos catalogados estão corrigidos (BUG-01 a BUG-05 e BUG-08,
mais a metade barata do BUG-07), e o feed foi regenerado a cada correção para
confirmar o resultado contra os 118 blogs reais. O BUG-06 virou decisão de
manter o comportamento.

O feed saiu de **13,39 MiB (89,2% do teto do Miniflux) para 11,41 MiB (76,1%)**.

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
| FU-10 | `location` **relativo** é resolvido contra a URL de origem, como manda a RFC 7231 | OK (era BUG-04) |
| FU-11 | Estourando `TIMEOUT_MS` (20s) destrói o request e rejeita com `Timeout`. Pulado por padrão por levar 20s | OK |
| FU-12 | `location` relativo sem barra resolve a partir do diretório da URL atual | OK |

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
| XE-08 | **É idempotente**: `'&amp;'` → `'&amp;'`, e `&#39;` é preservado por já ser referência numérica válida | OK (era BUG-01) |
| XE-09 | `null` → `'null'`, `undefined` → `'undefined'` (passa por `String()`) | QUIRK |
| XE-10 | `2026` → `'2026'` | OK |
| XE-11 | Escapa os cinco numa só passada | OK |
| XE-12 | Aplicar duas vezes dá o mesmo resultado que uma | OK |
| XE-13 | `&` que não abre entidade continua virando `&amp;` | OK |
| XE-14 | `&amp;lt;script&amp;gt;` **não** vira markup. Nada é decodificado: decodificar `&amp;` antes de `&lt;` transformaria texto escapado em tag de verdade | OK |
| XE-15 | Entidade que o XML não define (`&nbsp;`, `&mdash;`) é escapada, senão o documento fica inválido por "undefined entity" | OK |
| XE-16 | Referência numérica decimal e hexadecimal é preservada | OK |

## 6. `buscarFeed(url)`

| ID | Comportamento | |
|---|---|---|
| BF-01 | Detecta RSS por `rss.channel` e lê `channel[0].item` | OK |
| BF-02 | Detecta Atom por `feed.entry` | OK |
| BF-03 | Formato não reconhecido → `[]` e avisa no log | OK |
| BF-04 | XML malformado → `[]` e avisa | OK |
| BF-05 | Erro de HTTP → `[]`, sem lançar | OK |
| BF-06 | Corta em `POSTS_POR_BLOG` (**10**) itens por blog, pela ordem que a origem entrega. Era 30; baixado em 2026-11-28 por causa do tamanho | OK |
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
| BF-17 | `pubDate` que o `Date` não entende cai para a época zero, via `lerData` — o mesmo tratamento do campo ausente | OK (era BUG-05) |
| BF-18 | As cinco entidades previstas em XML são resolvidas pelo parser; o que vem duplamente codificado da origem (`&amp;amp;`) sobra como `&amp;` | OK |
| BF-19 | CDATA na description é entregue sem as marcas | OK |
| BF-20 | `updated` inválido no Atom também cai para a época zero | OK |

## 7. Montagem do documento

Extraída do `main()` para ficar testável. `test/montar-feed.test.mjs`.

| ID | Comportamento | |
|---|---|---|
| OP-01 | `ordenarPosts` junta as listas de todos os blogs numa só | OK |
| OP-02 | Ordena do mais recente para o mais antigo | OK |
| OP-03 | Descarta post sem link | OK |
| OP-04 | Lista vazia devolve lista vazia | OK |
| OP-05 | Link repetido entra uma vez só, mantendo a ocorrência mais recente. A deduplicação vem **depois** da ordenação, por isso | OK (era BUG-02) |
| OP-06 | Link repetido entre blogs diferentes também cai para um | OK |
| OP-07 | Links distintos não são afetados | OK |
| EC-01 | `escaparCdata` deixa texto sem `]]>` intacto | OK |
| EC-02 | Cada `]]>` é dividido em dois blocos de CDATA | OK |
| EC-03 | Várias ocorrências são todas tratadas | OK |
| EC-04 | Vazio, `null` e `undefined` viram string vazia | OK |
| MI-01 | O `<item>` sai no formato exato do feed publicado, pinado byte a byte | OK |
| MI-02 | O título junta nome do blog e do post com travessão | OK |
| MI-03 | `title`, `link` e `guid` são escapados | OK |
| MI-04 | A description vai dentro de CDATA, com o HTML intacto | OK |
| MI-05 | `]]>` na description não encerra o CDATA antes da hora | OK (era BUG-03) |
| MI-06 | O texto do post sobrevive ao escape do `]]>` — a correção não pode comer conteúdo | OK |
| MF-01 | O documento sai no formato exato do feed publicado, pinado byte a byte, incluindo a linha em branco antes do primeiro `<item>` | OK |
| MF-02 | Vários itens são separados por uma linha em branco | OK |
| MF-03 | Feed sem nenhum post continua sendo documento válido | OK |

## 8. Contrato do documento final

Roda sobre o `feed-entreblogs.xml` versionado, não sobre a rede.

| ID | Regra | Hoje |
|---|---|---|
| CT-01 | CDATA e `<item>` balanceados, declaração XML e `</rss>` no lugar | passa |
| CT-02 | Todo `<item>` tem title, link, guid, pubDate e description | passa |
| CT-03 | `<guid>` único no feed | passa (era BUG-02) |
| CT-04 | Nenhum título escapa de novo uma entidade XML | passa (era BUG-01) |
| CT-05 | Nenhum `]]>` dentro de CDATA | passa (latente) |
| CT-06 | Documento abaixo de 15 MiB | passa a 87,7% (13,16 MiB) |
| CT-07 | Todo `<link>` é http(s) absoluto | passa |
| CT-08 | Todo `<pubDate>` é data válida | passa |
| CT-09 | Itens em ordem decrescente de data | passa |
| CT-10 | O canal declara título, link, idioma e `rel="self"` | passa |
| CT-11 | Nenhum título mostra entidade HTML crua ao leitor | passa (era BUG-08) |
| CT-12 | Nenhuma description carrega `style` inline | passa (era BUG-07, metade barata) |

## 9. Integração com feeds reais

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
| `igormedeiroz` | **o BUG-03 com dado real**: o post que invalidou o feed global em agosto de 2026 e motivou a remoção do blog no PR #4. Uma entrada só, recortada do feed completo, porque o post já saiu da janela dos 25 mais recentes |
| `igormedeiroz` antigo | monta o documento do jeito antigo, sem `escaparCdata`, e exige que **falhe** no parse. É a trava que garante que a fixture ainda exerce o defeito |
| todas | nenhum post sem link, sem título ou com data inválida |
| todas | o documento gerado sempre parseia, e sem perder item |

## 10. Defeitos

| ID | Defeito | Teste | Situação |
|---|---|---|---|
| BUG-01 | `xmlEscape` não era idempotente, então título que já vinha escapado da origem era escapado de novo | XE-08, XE-12, XE-14, CT-04 | **corrigido** |
| BUG-02 | Dois posts com o mesmo `link` geravam `<guid>` idêntico; leitor que deduplica por guid descartava os repetidos | OP-05, OP-06, integração dudalog, CT-03 | **corrigido** |
| BUG-03 | `]]>` na description encerrava o CDATA antes da hora e invalidava o documento inteiro | MI-05, MI-06, EC-01…EC-04, CT-05, integração igormedeiroz | **corrigido**, e validado contra o post real que derrubou o feed em agosto de 2026 |
| BUG-04 | `location` relativo em redirect não era resolvido contra a URL de origem | FU-10, FU-12 | **corrigido** |
| BUG-05 | `pubDate` inválido na origem virava a string `"Invalid Date"` no XML | BF-17, BF-20 | **corrigido** |
| ~~BUG-06~~ | Atom usa `updated` em vez de `published`, então editar um post antigo o joga para o topo | BF-12, integração heyimbriel e erro418 | **não é defeito**: mantido por decisão de 2026-11-28, porque trocar reembaralharia o feed uma vez e remarcaria itens como não lidos |
| BUG-07 | Nada limitava o tamanho do documento; o teto padrão do Miniflux é 15 MiB | CT-06, CT-12, RS-01…RS-12, BF-06 | **endereçado**: `style` inline removido e `POSTS_POR_BLOG` de 30 → 10. Feed de 13,39 → **6,55 MiB (43,6% do teto)** |
| BUG-08 | A origem entrega entidade HTML no título (`&eacute;`, `&atilde;`, `&ccedil;`). Elas não existem em XML, então escapar é o certo para o documento valer — mas o leitor exibia o texto literal `A culpa &eacute; sua` | CT-11, DE-01…DE-07, MI-07, MI-08 | **corrigido** |

### BUG-08 — descoberto ao regenerar o feed

Não é regressão do BUG-01: o `xmlEscape` antigo e o novo produzem saída
**idêntica** para `&eacute;`. Os 8 títulos só apareceram porque o blog Pouco
Genial (Tumblr) estava fora do ar no ciclo anterior e voltou.

A correção é decodificar a entidade para o caractere **antes** de escapar, e
apenas para caractere que não seja markup — nunca produzir `< > & " '` a partir
de um decode. Essa restrição é o que separa a correção do erro que comeu o
conteúdo de 5 posts no patch de terceiro que avaliamos, onde decodificar
`&amp;` antes de `&lt;` transformava texto escapado em tag de verdade.

### BUG-07 — o que foi feito e o que sobra

Medição original, aplicando cada regra isoladamente às descriptions:

| Regra | Ocorrências | MiB | |
|---|---|---|---|
| **remover `style="..."` inline** | **39.872** | **2,00** | **aplicado** |
| remover `<iframe>` com conteúdo | 252 | 0,06 | não |
| remover `<svg>` com conteúdo | 58 | 0,04 | não |
| remover `<script>` com conteúdo | 54 | 0,02 | não |
| remover `<style>` com conteúdo | 17 | 0,01 | não |
| remover `<o:p>` do Word | 1.994 | 0,01 | não |

94% do ganho estava no `style=` inline. Resultado medido na regeneração:
39.138 ocorrências → 0, documento de 13,39 → 11,41 MiB (−1,98 MiB), **1776
itens antes e depois e zero itens com mudança no texto visível**.

As regras restantes somam 0,13 MiB e carregam risco desproporcional: são
justamente as que destruíram o texto de 5 posts de tutorial no patch de
terceiro que avaliamos, porque eram tutoriais cujo conteúdo **era** o trecho
de `<script>`/`<style>`. Não foram aplicadas.

### BUG-07 — `POSTS_POR_BLOG` de 30 para 10 (2026-11-28)

A segunda alavanca, e a que domina o tamanho: com 119 blogs, cada post por blog
custa cerca de 0,8 MiB no documento. Medido na regeneração:

| | cap 30 | cap 10 |
|---|---|---|
| tamanho | 11,84 MiB | **6,55 MiB** |
| itens | 1.821 | 1.006 |
| % do teto de 15 MiB | 79,0% | **43,6%** |
| blogs representados | 107 | 108 |

Redução de 5,30 MiB (44,7%). **46 dos 107 blogs não perderam nada**, porque já
tinham 10 posts ou menos no feed; 61 tiveram o histórico encurtado.

Comparação que motivou a escolha do valor:

| Feed | tamanho | itens | bytes/item |
|---|---|---|---|
| Bear Blog (discover, pt) | 0,09 MiB | 20 | 4.819 |
| Lerama | 0,42 MiB | 20 | 22.044 |
| Entreblogs, cap 10 | 6,55 MiB | 1.006 | 6.822 |

Os dois feeds vizinhos entregam 20 itens. Mesmo com cap 10 o Entreblogs entrega
50× mais, porque agrega 119 blogs em vez de uma janela de "o que saiu agora".

**Continua sem limite rígido.** O corte é por blog, não no documento, então o
tamanho ainda sobe conforme a comunidade cresce — só muito mais devagar. A
alavanca que sobra é truncar description: o maior item do feed tem 124.502
bytes, mais que o dobro do maior item do Lerama, então existe uma cauda de
posts gigantes que um teto por item resolveria sem mexer em quantos posts
aparecem.

Fora da lista, por não serem defeito do nosso código: os 4 posts `/en/` no feed do
dudalog (escolha do autor) e o 403 do `inteligencianatural.social.br` para o IP do
runner do GitHub Actions (bloqueio na origem).
