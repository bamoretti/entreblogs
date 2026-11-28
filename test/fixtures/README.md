# Fixtures — respostas reais de feeds

Cópia **verbatim** do que cada feed devolveu, capturada em **2026-11-28** com o
mesmo `User-Agent` e `Accept` que o gerador usa em produção.

Os testes de integração rodam **offline** contra estes arquivos. O conteúdo dos
blogs muda a cada publicação; se o teste fosse online ele ficaria vermelho por
motivo alheio ao nosso código.

| Arquivo | Origem | Formato | Por que está aqui |
|---|---|---|---|
| `dudalog.rss.xml` | `https://dudalog.neocities.org/feed.xml` | RSS 2.0 escrito à mão | 28 itens, **24 links únicos** — o `/changelog/` repete 5× (caso do BUG-02). Tem 4 links `/en/` que o autor deixou no feed pt-br |
| `heyimbriel.atom.xml` | `https://heyimbriel.bearblog.dev/feed/` | Atom (Bear Blog) | título com emoji; `updated` difere de `published` na 2ª entrada |
| `fjnet.atom.xml` | `https://fjnet.neocities.org/blog/feed.xml` | Atom (Jekyll) | `content` com CDATA e imagem de caminho relativo |
| `marinabonela.rss.xml` | `https://marinabonela.com/feed` | RSS 2.0 (WordPress) | `content:encoded` (8892 chars) convive com `description` (320); link com `&` e `utm_*` |
| `erro418.blogger-atom.xml` | `https://erro418.blogspot.com/feeds/posts/default` | Atom (Blogger) | vários `<link rel>` por entrada (self, replies, edit, alternate) |
| `oitonotedio.blogger-rss.xml` | `https://oitonotedio.blogspot.com/feeds/posts/default?alt=rss` | RSS 2.0 (Blogger `?alt=rss`) | mesma origem do Blogger servida como RSS; HTML pesado com `style=` inline |
| `luademarte.feedburner.xml` | `https://feeds.feedburner.com/31demarco` | Atom (via Feedburner) | proxy: o feed é servido por domínio diferente do blog (`marina-menezes.blogspot.com`) |
| `igormedeiroz-script-cdata.atom.xml` | `https://www.igormedeiroz.com/feeds/posts/default?max-results=500` | Atom (Blogger), uma entrada | **o caso do BUG-03 com dado real** — ver abaixo |

## O caso do `igormedeiroz-script-cdata.atom.xml`

Esta não é uma captura de feed inteiro: é **uma entrada só**, recortada do feed
completo, e existe por um motivo específico.

O post «Coisas para se fazer quando não quero mexer no celular» embute um
`<script>` que usa o par `//<![CDATA[ ... //]]>` da convenção XHTML. Aquele
`]]>` fechava o CDATA do gerador antes da hora e **invalidava o feed global
inteiro**, não só o item. Foi o que motivou a remoção do blog no PR #4.

O post já saiu da janela dos 25 mais recentes que o Blogger entrega por padrão,
então ele não apareceria mais num feed capturado hoje. Esta cópia é a única
forma de manter o caso coberto — e o teste `igormedeiroz — o gerador antigo
invalidaria o documento com esse post` monta o documento do jeito antigo, sem o
`escaparCdata`, e exige que ele **falhe** no parse. Se esse teste começar a
passar, a fixture perdeu o defeito e precisa ser recapturada.

Vale notar o caminho de volta: usamos `updated`, não `published` (decisão
registrada na spec, BUG-06). Se o autor editar esse post, ele volta para o topo
da janela e entra no feed de novo. É exatamente por isso que o caso fica
coberto por fixture em vez de confiar em ele ter envelhecido.

## Como recapturar

Só recapture se quiser cobrir um caso novo, e revise os valores esperados em
`test/integracao.test.mjs` junto — eles são literais escritos à mão a partir do
conteúdo do arquivo, de propósito, para não recalcularem o que o código calcula.

```sh
UA="Mozilla/5.0 (compatible; Entreblogs/1.0; +https://entreblogs.com.br)"
curl -sL -A "$UA" \
  -H "Accept: application/rss+xml, application/atom+xml, application/xml, text/xml, */*" \
  "<url do feed>" -o test/fixtures/<nome>.xml
```
