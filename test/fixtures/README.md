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
