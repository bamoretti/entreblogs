import test from 'node:test';
import assert from 'node:assert/strict';
import { buscarFeed, POSTS_POR_BLOG } from '../scripts/gerar-feed-global.js';
import { servidor, corpo } from './helpers/servidor.mjs';

// buscarFeed busca, limpa e normaliza RSS e Atom num formato unico.
// Ver spec/gerador-feed.spec.md secao 6.

// Serve um XML e devolve o resultado de buscarFeed.
async function parse(xml) {
  const s = await servidor(corpo(xml));
  try {
    return await buscarFeed(s.url);
  } finally {
    await s.fechar();
  }
}

const rss = (itens) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel><title>Blog</title>${itens}</channel>
</rss>`;

const atom = (entries) => `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>Blog</title>${entries}</feed>`;

test('BF-01 le itens de RSS 2.0', async () => {
  const posts = await parse(rss(`
    <item>
      <title>Primeiro post</title>
      <link>https://exemplo.com/1</link>
      <pubDate>Tue, 17 Nov 2026 03:00:00 GMT</pubDate>
      <description>resumo um</description>
    </item>`));

  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, 'Primeiro post');
  assert.equal(posts[0].link, 'https://exemplo.com/1');
  assert.equal(posts[0].description, 'resumo um');
  assert.equal(posts[0].date.toUTCString(), 'Tue, 17 Nov 2026 03:00:00 GMT');
});

test('BF-02 le entradas de Atom', async () => {
  const posts = await parse(atom(`
    <entry>
      <title>Entrada atom</title>
      <link rel="alternate" type="text/html" href="https://exemplo.com/a"/>
      <updated>2026-11-24T21:38:00-03:00</updated>
      <content type="html">corpo atom</content>
    </entry>`));

  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, 'Entrada atom');
  assert.equal(posts[0].link, 'https://exemplo.com/a');
  assert.equal(posts[0].description, 'corpo atom');
  assert.equal(posts[0].date.toISOString(), '2026-11-25T00:38:00.000Z');
});

test('BF-03 formato nao reconhecido devolve lista vazia', async () => {
  assert.deepEqual(await parse('<?xml version="1.0"?><qualquer><coisa/></qualquer>'), []);
});

test('BF-04 XML malformado devolve lista vazia', async () => {
  assert.deepEqual(await parse('<rss><channel><item><title>sem fechar'), []);
});

test('BF-05 erro de HTTP devolve lista vazia, sem lancar', async () => {
  const s = await servidor((req, res) => {
    res.writeHead(403);
    res.end();
  });
  try {
    assert.deepEqual(await buscarFeed(s.url), []);
  } finally {
    await s.fechar();
  }
});

test('BF-06 corta em POSTS_POR_BLOG itens, pegando os primeiros', async () => {
  const muitos = Array.from({ length: 50 }, (_, i) =>
    `<item><title>Post ${i}</title><link>https://exemplo.com/${i}</link></item>`).join('');
  const posts = await parse(rss(muitos));

  // O valor em si e decisao de produto, nao de implementacao: baixou de 30
  // para 10 em 2026-11-28 por causa do tamanho do documento.
  assert.equal(POSTS_POR_BLOG, 10);
  assert.equal(posts.length, POSTS_POR_BLOG);
  assert.equal(posts[0].title, 'Post 0');
  assert.equal(posts[POSTS_POR_BLOG - 1].title, `Post ${POSTS_POR_BLOG - 1}`);
  // Corta pela ordem em que o feed de origem entrega, que e do mais recente
  // para o mais antigo em todos os geradores que o grupo usa.
  assert.ok(!posts.some((p) => p.title === `Post ${POSTS_POR_BLOG}`));
});

test('BF-07 remove o DOCTYPE antes do parse', async () => {
  const posts = await parse(`<?xml version="1.0"?>
<!DOCTYPE rss SYSTEM "http://exemplo.com/rss.dtd">
${rss('<item><title>Com doctype</title><link>https://exemplo.com/1</link></item>')}`);

  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, 'Com doctype');
});

test('BF-08 remove declaracao de ENTITY antes do parse', async () => {
  const posts = await parse(`<?xml version="1.0"?>
<!ENTITY bomba "explode">
${rss('<item><title>Com entity</title><link>https://exemplo.com/1</link></item>')}`);

  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, 'Com entity');
});

test('BF-09 RSS sem link cai para o guid', async () => {
  const posts = await parse(rss(`
    <item>
      <title>Sem link</title>
      <guid isPermaLink="true">https://exemplo.com/do-guid</guid>
    </item>`));

  assert.equal(posts[0].link, 'https://exemplo.com/do-guid');
});

test('BF-10 RSS prefere content:encoded a description', async () => {
  const posts = await parse(rss(`
    <item>
      <title>Com os dois</title>
      <link>https://exemplo.com/1</link>
      <description>o resumo curto</description>
      <content:encoded>o conteudo completo</content:encoded>
    </item>`));

  assert.equal(posts[0].description, 'o conteudo completo');
});

test('BF-11 RSS sem pubDate usa a epoca zero', async () => {
  // QUIRK: o post vai para o fim da ordenacao, nao e descartado.
  const posts = await parse(rss('<item><title>Sem data</title><link>https://exemplo.com/1</link></item>'));

  assert.equal(posts[0].date.getTime(), 0);
  assert.equal(posts[0].date.toUTCString(), 'Thu, 01 Jan 1970 00:00:00 GMT');
});

test('BF-12 Atom usa updated e ignora published', async () => {
  // BUG-06: editar um post antigo joga ele para o topo do feed global.
  const posts = await parse(atom(`
    <entry>
      <title>Post antigo editado hoje</title>
      <link rel="alternate" href="https://exemplo.com/a"/>
      <published>2020-01-01T00:00:00Z</published>
      <updated>2026-11-27T00:00:00Z</updated>
    </entry>`));

  assert.equal(posts[0].date.toISOString(), '2026-11-27T00:00:00.000Z');
});

test('BF-13 Atom prefere content a summary', async () => {
  const posts = await parse(atom(`
    <entry>
      <title>Com os dois</title>
      <link rel="alternate" href="https://exemplo.com/a"/>
      <summary>o resumo</summary>
      <content type="html">o conteudo</content>
    </entry>`));

  assert.equal(posts[0].description, 'o conteudo');
});

test('BF-14 Atom sem updated usa a epoca zero', async () => {
  const posts = await parse(atom(`
    <entry><title>Sem data</title><link rel="alternate" href="https://exemplo.com/a"/></entry>`));

  assert.equal(posts[0].date.getTime(), 0);
});

test('BF-15 channel sem item devolve lista vazia', async () => {
  assert.deepEqual(await parse(rss('')), []);
});

test('BF-16 o campo blog sai sempre vazio', async () => {
  // Quem preenche e o main(), com o nome que esta no participantes.yml.
  const posts = await parse(rss('<item><title>X</title><link>https://exemplo.com/1</link></item>'));

  assert.equal(posts[0].blog, '');
});

test('BF-17 pubDate que o Date nao entende cai para a epoca zero', async () => {
  // BUG-05 corrigido. Antes a data saía Invalid Date e o toUTCString()
  // escrevia a string literal "Invalid Date" no XML, que nenhum leitor
  // aceita como data — e um item assim pode derrubar o parse do feed todo.
  // Agora cai para a epoca zero, igual ao pubDate ausente do BF-11.
  const posts = await parse(rss(`
    <item>
      <title>Data torta</title>
      <link>https://exemplo.com/1</link>
      <pubDate>ontem a tarde</pubDate>
    </item>`));

  assert.ok(!Number.isNaN(posts[0].date.getTime()), 'data invalida vazou');
  assert.equal(posts[0].date.getTime(), 0);
  assert.equal(posts[0].date.toUTCString(), 'Thu, 01 Jan 1970 00:00:00 GMT');
});

test('BF-20 updated invalido no Atom tambem cai para a epoca zero', async () => {
  const posts = await parse(atom(`
    <entry>
      <title>Data torta</title>
      <link rel="alternate" href="https://exemplo.com/a"/>
      <updated>semana passada</updated>
    </entry>`));

  assert.equal(posts[0].date.getTime(), 0);
});

test('BF-18 entidade XML no titulo e decodificada pelo parser', async () => {
  // O xml2js resolve as cinco entidades previstas em XML. O que chega
  // duplamente codificado da origem (&amp;amp;) sobra como &amp; aqui.
  const posts = await parse(rss(`
    <item>
      <title>Agenda &amp;amp; Tarefas</title>
      <link>https://exemplo.com/1</link>
    </item>`));

  assert.equal(posts[0].title, 'Agenda &amp; Tarefas');
});

test('BF-19 CDATA na description e entregue sem as marcas', async () => {
  const posts = await parse(rss(`
    <item>
      <title>Com CDATA</title>
      <link>https://exemplo.com/1</link>
      <description><![CDATA[<p>html de verdade</p>]]></description>
    </item>`));

  assert.equal(posts[0].description, '<p>html de verdade</p>');
});
