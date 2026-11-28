import test from 'node:test';
import assert from 'node:assert/strict';
import { ordenarPosts, montarItem, montarFeed, escaparCdata } from '../scripts/gerar-feed-global.js';

// Montagem do documento, extraída do main() para ficar testável.
// Ver spec/gerador-feed.spec.md seção 7.
//
// Os literais esperados aqui pinam o formato de saída byte a byte, para que
// a extração do main() não mude uma vírgula do feed publicado.

const post = (over = {}) => ({
  blog: 'Blog',
  title: 'Titulo',
  link: 'https://exemplo.com/1',
  date: new Date('2026-11-27T12:00:00Z'),
  description: 'corpo',
  ...over,
});

// Nos testes de junção e ordenação os links têm que ser distintos, senão a
// deduplicação do OP-05 entra em cena e colapsa os posts.
test('OP-01 junta as listas de todos os blogs numa só', () => {
  const r = ordenarPosts([
    [post({ title: 'a', link: 'https://exemplo.com/a' })],
    [post({ title: 'b', link: 'https://exemplo.com/b' })],
  ]);

  assert.equal(r.length, 2);
});

test('OP-02 ordena do mais recente para o mais antigo', () => {
  const r = ordenarPosts([[
    post({ title: 'meio', link: 'https://exemplo.com/m', date: new Date('2026-06-01T00:00:00Z') }),
    post({ title: 'antigo', link: 'https://exemplo.com/a', date: new Date('2020-01-01T00:00:00Z') }),
    post({ title: 'novo', link: 'https://exemplo.com/n', date: new Date('2026-11-01T00:00:00Z') }),
  ]]);

  assert.deepEqual(r.map((p) => p.title), ['novo', 'meio', 'antigo']);
});

test('OP-03 descarta post sem link', () => {
  const r = ordenarPosts([[
    post({ title: 'fica', link: 'https://exemplo.com/fica' }),
    post({ title: 'sai', link: '' }),
  ]]);

  assert.deepEqual(r.map((p) => p.title), ['fica']);
});

test('OP-04 lista vazia devolve lista vazia', () => {
  assert.deepEqual(ordenarPosts([]), []);
  assert.deepEqual(ordenarPosts([[], []]), []);
});

test('OP-05 link repetido entra uma vez só, mantendo o mais recente', () => {
  // BUG-02. O /changelog/ do dudalog aparece 5x com o mesmo link, e os 5
  // geravam <guid> idêntico. Leitor que deduplica por guid (Miniflux) mostra
  // 1 e descarta 4 — então a saída tem 4 itens que nenhum leitor usa.
  // Descartar aqui é melhor que inventar guid sintético: guid sintético faria
  // o leitor exibir 5 entradas idênticas, que é pior do que mostrar 1.
  const r = ordenarPosts([[
    post({ title: 'antigo', link: 'https://exemplo.com/a', date: new Date('2026-01-01T00:00:00Z') }),
    post({ title: 'recente', link: 'https://exemplo.com/a', date: new Date('2026-11-01T00:00:00Z') }),
    post({ title: 'outro', link: 'https://exemplo.com/b', date: new Date('2026-06-01T00:00:00Z') }),
  ]]);

  assert.deepEqual(r.map((p) => p.title), ['recente', 'outro']);
});

test('OP-06 link repetido entre blogs diferentes também cai para um', () => {
  const r = ordenarPosts([
    [post({ blog: 'Um', link: 'https://exemplo.com/a' })],
    [post({ blog: 'Dois', link: 'https://exemplo.com/a' })],
  ]);

  assert.equal(r.length, 1);
});

test('OP-07 links distintos não são afetados pela deduplicação', () => {
  const r = ordenarPosts([[
    post({ link: 'https://exemplo.com/1' }),
    post({ link: 'https://exemplo.com/2' }),
    post({ link: 'https://exemplo.com/3' }),
  ]]);

  assert.equal(r.length, 3);
});

test('MI-01 o item sai no formato exato do feed publicado', () => {
  assert.equal(
    montarItem(post()),
    `
  <item>
    <title>Blog — Titulo</title>
    <link>https://exemplo.com/1</link>
    <guid isPermaLink="true">https://exemplo.com/1</guid>
    <pubDate>Fri, 27 Nov 2026 12:00:00 GMT</pubDate>
    <description><![CDATA[corpo]]></description>
  </item>`,
  );
});

test('MI-02 o título junta nome do blog e do post com travessão', () => {
  const xml = montarItem(post({ blog: 'Meu Blog', title: 'Meu Post' }));

  assert.match(xml, /<title>Meu Blog — Meu Post<\/title>/);
});

test('MI-03 title, link e guid são escapados', () => {
  const xml = montarItem(post({
    blog: 'A & B',
    title: '<b>oi</b>',
    link: 'https://exemplo.com/?a=1&b=2',
  }));

  assert.match(xml, /<title>A &amp; B — &lt;b&gt;oi&lt;\/b&gt;<\/title>/);
  assert.match(xml, /<link>https:\/\/exemplo\.com\/\?a=1&amp;b=2<\/link>/);
  assert.match(xml, /<guid isPermaLink="true">https:\/\/exemplo\.com\/\?a=1&amp;b=2<\/guid>/);
});

test('MI-04 a description vai dentro de CDATA, com o HTML intacto', () => {
  const xml = montarItem(post({ description: '<p>html & cia</p>' }));

  assert.match(xml, /<description><!\[CDATA\[<p>html & cia<\/p>\]\]><\/description>/);
});

test('EC-01 texto sem ]]> passa intacto', () => {
  assert.equal(escaparCdata('<p>normal & cia</p>'), '<p>normal & cia</p>');
});

test('EC-02 cada ]]> é dividido em dois blocos de CDATA', () => {
  assert.equal(escaparCdata('a]]>b'), 'a]]]]><![CDATA[>b');
});

test('EC-03 várias ocorrências são todas tratadas', () => {
  const r = escaparCdata(']]>x]]>y]]>');

  assert.equal((r.match(/\]\]>/g) || []).length, 3, 'um fechamento por bloco aberto');
  assert.equal((r.match(/<!\[CDATA\[/g) || []).length, 3);
});

test('EC-04 vazio, null e undefined viram string vazia', () => {
  assert.equal(escaparCdata(''), '');
  assert.equal(escaparCdata(null), '');
  assert.equal(escaparCdata(undefined), '');
});

test('MF-01 o documento sai no formato exato do feed publicado', () => {
  assert.equal(
    montarFeed([post()], 'Fri, 27 Nov 2026 18:00:00 GMT'),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Entreblogs</title>
    <link>https://entreblogs.com.br</link>
    <atom:link href="https://entreblogs.com.br/feed-entreblogs.xml" rel="self" type="application/rss+xml"/>
    <description>Todas as postagens dos blogs participantes do Entreblogs</description>
    <language>pt-br</language>
    <lastBuildDate>Fri, 27 Nov 2026 18:00:00 GMT</lastBuildDate>

  <item>
    <title>Blog — Titulo</title>
    <link>https://exemplo.com/1</link>
    <guid isPermaLink="true">https://exemplo.com/1</guid>
    <pubDate>Fri, 27 Nov 2026 12:00:00 GMT</pubDate>
    <description><![CDATA[corpo]]></description>
  </item>
  </channel>
</rss>`,
  );
});

test('MF-02 vários itens são separados por uma linha em branco', () => {
  const xml = montarFeed([post({ title: 'um' }), post({ title: 'dois' })], 'agora');

  assert.match(xml, /<\/item>\n\n  <item>/);
  assert.equal((xml.match(/<item>/g) || []).length, 2);
});

test('MI-05 ]]> na description não encerra o CDATA antes da hora', () => {
  // BUG-03. Um único ]]> no corpo de um post invalida o documento inteiro
  // para todo leitor, não só o item afetado.
  const xml = montarItem(post({ description: 'código: if (a[b[c]]>d) {}' }));

  const fechamentos = (xml.match(/\]\]>/g) || []).length;
  const aberturas = (xml.match(/<!\[CDATA\[/g) || []).length;
  assert.equal(fechamentos, aberturas, 'CDATA desbalanceado: o ]]> do corpo vazou');
});

test('MI-06 o texto do post sobrevive ao escape do ]]>', () => {
  // Corrigir o BUG-03 não pode comer o conteúdo: o leitor tem que continuar
  // vendo o texto original depois de juntar os blocos de CDATA.
  const original = 'código: if (a[b[c]]>d) {}';
  const xml = montarItem(post({ description: original }));

  const partes = [...xml.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]>/g)].map((m) => m[1]);
  assert.equal(partes.join(''), original);
});

test('MF-03 feed sem nenhum post continua sendo documento válido', () => {
  const xml = montarFeed([], 'Fri, 27 Nov 2026 18:00:00 GMT');

  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<\/rss>$/);
  assert.ok(!xml.includes('<item>'));
});
