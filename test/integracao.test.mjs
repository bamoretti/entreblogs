import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseStringPromise } from 'xml2js';
import {
  buscarFeed, xmlEscape, ordenarPosts, montarFeed, POSTS_POR_BLOG,
} from '../scripts/gerar-feed-global.js';
import { servidor, corpo } from './helpers/servidor.mjs';

// Integração: roda a transformação real sobre respostas reais de feeds,
// servidas de test/fixtures por um servidor local. Nada de rede externa.
// Procedência das fixtures: test/fixtures/README.md
//
// Os valores esperados são literais escritos à mão a partir do conteúdo de
// cada arquivo, não recalculados pelo código sob teste.

const aqui = path.dirname(fileURLToPath(import.meta.url));
const fixture = (nome) => fs.readFileSync(path.join(aqui, 'fixtures', nome), 'utf8');

// Serve a fixture e devolve o que buscarFeed extraiu dela.
async function transformar(nome) {
  const s = await servidor(corpo(fixture(nome)));
  try {
    return await buscarFeed(s.url);
  } finally {
    await s.fechar();
  }
}

// Lê a fixture INTEIRA, sem o corte de POSTS_POR_BLOG, para os casos que ficam
// além da janela. Desde que o corte baixou para 10, o link repetido do dudalog
// (5 posts com o mesmo `/changelog/`) e os posts `/en/` dele não entram mais
// nos 10 primeiros — mas o defeito que eles exercem continua possível em
// qualquer blog cujo link repetido caia dentro da janela, então vale manter o
// caso real coberto no seam do ordenarPosts.
async function todosOsPostsDe(nome) {
  const data = await parseStringPromise(fixture(nome), { explicitArray: true });
  return (data.rss.channel[0].item || []).map((item) => ({
    title: String(item.title?.[0] ?? ''),
    link: String(item.link?.[0] ?? ''),
    date: new Date(String(item.pubDate?.[0] ?? 0)),
    description: String(item.description?.[0] ?? ''),
    blog: 'dudalog',
  }));
}

test('dudalog — RSS escrito à mão', async () => {
  const posts = await transformar('dudalog.rss.xml');

  // A fixture traz 28 itens; o corte de POSTS_POR_BLOG deixa passar 10.
  assert.equal(posts.length, POSTS_POR_BLOG);
  assert.deepEqual(
    { title: posts[0].title, link: posts[0].link, data: posts[0].date.toUTCString() },
    {
      title: 'Dudalog atualizado! Versão 1.4',
      link: 'https://dudalog.neocities.org/changelog/',
      data: 'Tue, 17 Nov 2026 03:00:00 GMT',
    },
  );
  assert.equal(posts[1].title, 'Estreito da escriba');
  assert.equal(posts[1].link, 'https://dudalog.neocities.org/blog/estreito-da-escriba/');
});

test('dudalog — 5 itens com o mesmo link geram o mesmo guid (BUG-02)', async () => {
  // Lido sem o corte: desde que POSTS_POR_BLOG baixou para 10, o /changelog/
  // repetido fica fora da janela. O caso real continua coberto aqui porque o
  // defeito permanece possível em qualquer blog cujo link repetido caia dentro
  // dos 10 — o dudalog só deixou de ser o exemplo que dispara na prática.
  const posts = await todosOsPostsDe('dudalog.rss.xml');
  const distintos = new Set(posts.map((p) => p.link));

  assert.equal(posts.length, 28);
  assert.equal(distintos.size, 24);

  const changelog = posts.filter((p) => p.link === 'https://dudalog.neocities.org/changelog/');
  assert.equal(changelog.length, 5, 'o /changelog/ aparece 5x com o mesmo link');

  // Os 5 geram <guid> idêntico, então um leitor que deduplica por guid
  // mostra 1 e descarta 4. É o que o CT-03 cobra no documento final.
  const guids = new Set(changelog.map((p) => xmlEscape(p.link)));
  assert.equal(guids.size, 1);
});

test('dudalog — o pipeline derruba os 4 itens inúteis (BUG-02 corrigido)', async () => {
  const posts = await todosOsPostsDe('dudalog.rss.xml');
  const finais = ordenarPosts([posts]);

  assert.equal(posts.length, 28);
  assert.equal(finais.length, 24);

  const changelog = finais.filter((p) => p.link === 'https://dudalog.neocities.org/changelog/');
  assert.equal(changelog.length, 1);
  // Sobrou o mais recente dos 5.
  assert.equal(changelog[0].date.toUTCString(), 'Tue, 17 Nov 2026 03:00:00 GMT');
});

test('dudalog — o feed pt-br traz 4 posts em /en/, todos fora da janela', async () => {
  // Não é bug nosso: o autor mantém posts antigos em inglês no feed principal.
  // Fica fixado para ninguém "consertar" isso achando que é resto do /en/ que
  // removemos da URL do feed. Com o corte em 10 eles não chegam ao documento.
  const todos = await todosOsPostsDe('dudalog.rss.xml');
  const naJanela = await transformar('dudalog.rss.xml');

  assert.equal(todos.filter((p) => p.link.includes('/en/')).length, 4);
  assert.equal(naJanela.filter((p) => p.link.includes('/en/')).length, 0);
});

test('heyimbriel — Atom do Bear Blog', async () => {
  const posts = await transformar('heyimbriel.atom.xml');

  assert.equal(posts.length, 10);
  assert.equal(posts[0].title, 'Talvez GTA VI realmente seja tudo isso.');
  assert.equal(posts[0].link, 'https://heyimbriel.bearblog.dev/talvez-gta-vi-realmente-seja-tudo-isso/');
  assert.equal(posts[0].date.toISOString(), '2026-11-26T16:12:13.077Z');
  assert.ok(posts[0].description.includes('GTA VI'));
});

test('heyimbriel — a 2ª entrada usa updated, não published (BUG-06)', async () => {
  // No arquivo: published 2026-11-22T22:58:00+00:00, updated ...T22:59:00.342031+00:00
  const posts = await transformar('heyimbriel.atom.xml');

  assert.equal(posts[1].title, 'Nota');
  assert.equal(posts[1].date.toISOString(), '2026-11-22T22:59:00.342Z');
});

test('fjnet — Atom do Jekyll', async () => {
  const posts = await transformar('fjnet.atom.xml');

  assert.equal(posts.length, 7);
  assert.equal(posts[0].title, 'Uma carta para mim daqui a dez anos');
  assert.equal(posts[0].link, 'https://fjnet.neocities.org/blog/2026/11/uma-carta-para-mim/');
  assert.equal(posts[0].date.toISOString(), '2026-11-11T00:00:00.000Z');
});

test('fjnet — imagem de caminho relativo passa crua para a description', async () => {
  // Hoje a description vai inteira para dentro do CDATA, sem reescrever URL.
  // O src="/blog/assets/..." só resolve se o leitor usar o link do post como base.
  const posts = await transformar('fjnet.atom.xml');

  assert.match(posts[0].description, /src="\/blog\/assets\/img\/fe\.jpg"/);
});

test('marinabonela — RSS do WordPress prefere content:encoded', async () => {
  const posts = await transformar('marinabonela.rss.xml');

  assert.equal(posts.length, 10);
  assert.equal(posts[0].title, 'Enfim, um novo hobby');
  assert.equal(posts[0].date.toUTCString(), 'Fri, 27 Nov 2026 01:39:05 GMT');

  // No arquivo, content:encoded tem 8892 chars e description tem 320.
  // O gerador tem que pegar o conteúdo completo, não o resumo.
  assert.equal(posts[0].description.length, 8892);
  // "CERÂMICA FRIA" só existe no corpo completo; o resumo corta no "muitas…".
  assert.ok(posts[0].description.includes('CERÂMICA FRIA'), 'pegou o resumo em vez do conteúdo');
  assert.ok(!posts[0].description.includes('são muitas…'), 'pegou o resumo em vez do conteúdo');
});

test('marinabonela — link com & e utm_* sobrevive ao escape', async () => {
  const posts = await transformar('marinabonela.rss.xml');

  assert.equal(
    posts[0].link,
    'https://marinabonela.com/enfim-um-novo-hobby/?utm_source=rss&utm_medium=rss&utm_campaign=enfim-um-novo-hobby',
  );
  assert.equal(
    xmlEscape(posts[0].link),
    'https://marinabonela.com/enfim-um-novo-hobby/?utm_source=rss&amp;utm_medium=rss&amp;utm_campaign=enfim-um-novo-hobby',
  );
});

test('erro418 — Atom do Blogger escolhe o rel=alternate', async () => {
  // Cada entrada do Blogger traz vários <link rel>: self, replies, edit, alternate.
  const posts = await transformar('erro418.blogger-atom.xml');

  assert.equal(posts.length, POSTS_POR_BLOG);
  assert.equal(posts[0].title, 'metaverse');
  assert.equal(posts[0].link, 'https://erro418.blogspot.com/2026/09/metaverse.html');
  assert.ok(!posts.some((p) => p.link.includes('/comments/')), 'pegou link de comentário');
  assert.ok(!posts.some((p) => p.link.includes('blogger.com')), 'pegou link de edição');
});

test('erro418 — post editado depois usa a data de edição (BUG-06)', async () => {
  // No arquivo: published 2026-09-09T10:38:06.713-03:00, updated ...T14:30:59.672-03:00
  const posts = await transformar('erro418.blogger-atom.xml');

  assert.equal(posts[0].date.toISOString(), '2026-09-09T17:30:59.672Z');
});

test('oitonotedio — Blogger servido como RSS', async () => {
  const posts = await transformar('oitonotedio.blogger-rss.xml');

  assert.equal(posts.length, POSTS_POR_BLOG);
  assert.equal(
    posts[0].title,
    'Registros cotidianos de alguém que não consegue se organizar para dormir cedo',
  );
  assert.equal(posts[0].link, 'https://oitonotedio.blogspot.com/2026/11/registros-cotidianos-de-alguem-que-nao.html');
  assert.equal(posts[0].date.toUTCString(), 'Tue, 24 Nov 2026 02:30:39 GMT');
});

test('luademarte — Feedburner serve feed de domínio diferente do blog', async () => {
  const posts = await transformar('luademarte.feedburner.xml');

  assert.equal(posts.length, POSTS_POR_BLOG);
  assert.equal(posts[0].title, 'Tem dia que é noite');
  // O link do post aponta para o blog, não para o feeds.feedburner.com.
  assert.equal(posts[0].link, 'http://marina-menezes.blogspot.com/2026/11/tem-dia-que-e-noite.html');
  assert.ok(posts.every((p) => !p.link.includes('feedburner')));
});

test('todas as fixtures: nenhum post sai sem link ou sem título', async () => {
  const arquivos = fs.readdirSync(path.join(aqui, 'fixtures')).filter((f) => f.endsWith('.xml'));
  assert.equal(arquivos.length, 8);

  for (const arquivo of arquivos) {
    const posts = await transformar(arquivo);
    assert.ok(posts.length > 0, `${arquivo} não produziu post`);
    assert.deepEqual(posts.filter((p) => !p.link), [], `${arquivo} tem post sem link`);
    assert.deepEqual(posts.filter((p) => !p.title), [], `${arquivo} tem post sem título`);
    assert.deepEqual(
      posts.filter((p) => Number.isNaN(p.date.getTime())),
      [],
      `${arquivo} tem post com data inválida`,
    );
  }
});

test('todas as fixtures: o documento gerado sempre parseia', async () => {
  // A invariante que de fato importa, e a mais forte que temos: qualquer feed
  // real que entre tem que sair como documento bem-formado. Substituiu a
  // sentinela anterior, que afirmava que nenhuma fixture continha ]]> — a
  // fixture do igormedeiroz agora contém, de propósito.
  const arquivos = fs.readdirSync(path.join(aqui, 'fixtures')).filter((f) => f.endsWith('.xml'));

  for (const arquivo of arquivos) {
    const posts = await transformar(arquivo);
    const xml = montarFeed(ordenarPosts([posts]), 'Sat, 28 Nov 2026 18:00:00 GMT');
    const doc = await parseStringPromise(xml, { explicitArray: true });

    assert.equal(
      doc.rss.channel[0].item.length,
      ordenarPosts([posts]).length,
      `${arquivo} perdeu itens no documento`,
    );
  }
});

test('igormedeiroz — o <script> com //]]> nao invalida mais o documento', async () => {
  // Regressao do BUG-03 com o post real que derrubou o feed global em agosto
  // de 2026 e motivou a remocao do blog no PR #4. O <script> do post usa o
  // par //<![CDATA[ ... //]]> da convencao XHTML, e aquele ]]> fechava o
  // CDATA do gerador antes da hora, corrompendo o XML a partir dali.
  const posts = await transformar('igormedeiroz-script-cdata.atom.xml');

  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, 'Coisas para se fazer quando não quero mexer no celular');
  assert.ok(posts[0].description.includes(']]>'), 'a fixture perdeu o ]]> que da sentido ao teste');

  // O documento montado a partir dele tem que continuar valido. Validacao com
  // o proprio xml2js, que ja e dependencia: se ele parseia, esta bem-formado.
  const xml = montarFeed(ordenarPosts([posts]), 'Sat, 28 Nov 2026 18:00:00 GMT');
  const doc = await parseStringPromise(xml, { explicitArray: true });

  assert.equal(doc.rss.channel[0].item.length, 1);

  // O codigo do script sobrevive: o leitor junta os blocos de CDATA e recebe
  // o conteudo original, incluindo o //]]> que causava o problema.
  const descricao = doc.rss.channel[0].item[0].description[0];
  assert.match(descricao, /btn\.addEventListener/);
  assert.ok(descricao.includes(']]>'), 'o ]]> nao voltou intacto para o leitor');
});

test('igormedeiroz — o gerador antigo invalidaria o documento com esse post', async () => {
  // Prova que a fixture ainda exerce o defeito: montada do jeito antigo, sem
  // o escaparCdata, o documento nao parseia. Se este teste comecar a passar
  // sem o escape, a fixture perdeu o caso e precisa ser recapturada.
  const posts = await transformar('igormedeiroz-script-cdata.atom.xml');
  const semEscape = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>x</title>
  <item><title>t</title><link>https://x/</link>
  <description><![CDATA[${posts[0].description}]]></description></item>
</channel></rss>`;

  await assert.rejects(() => parseStringPromise(semEscape, { explicitArray: true }));
});
