import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buscarFeed, xmlEscape, ordenarPosts } from '../scripts/gerar-feed-global.js';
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

test('dudalog — RSS escrito à mão', async () => {
  const posts = await transformar('dudalog.rss.xml');

  assert.equal(posts.length, 28);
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

test('dudalog — 28 itens caem para 24 links distintos (BUG-02)', async () => {
  const posts = await transformar('dudalog.rss.xml');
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
  // buscarFeed continua devolvendo os 28 que o feed de origem traz; quem
  // deduplica é o ordenarPosts, no caminho para o documento final.
  const posts = await transformar('dudalog.rss.xml');
  const finais = ordenarPosts([posts]);

  assert.equal(posts.length, 28);
  assert.equal(finais.length, 24);

  const changelog = finais.filter((p) => p.link === 'https://dudalog.neocities.org/changelog/');
  assert.equal(changelog.length, 1);
  // Sobrou o mais recente dos 5.
  assert.equal(changelog[0].date.toUTCString(), 'Tue, 17 Nov 2026 03:00:00 GMT');
});

test('dudalog — o feed pt-br ainda traz 4 posts em /en/', async () => {
  // Não é bug nosso: o autor mantém posts antigos em inglês no feed principal.
  // Fica fixado para ninguém "consertar" isso achando que é resto do /en/ antigo.
  const posts = await transformar('dudalog.rss.xml');
  const ingles = posts.filter((p) => p.link.includes('/en/'));

  assert.equal(ingles.length, 4);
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

  assert.equal(posts.length, 14);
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

  assert.equal(posts.length, 25);
  assert.equal(
    posts[0].title,
    'Registros cotidianos de alguém que não consegue se organizar para dormir cedo',
  );
  assert.equal(posts[0].link, 'https://oitonotedio.blogspot.com/2026/11/registros-cotidianos-de-alguem-que-nao.html');
  assert.equal(posts[0].date.toUTCString(), 'Tue, 24 Nov 2026 02:30:39 GMT');
});

test('luademarte — Feedburner serve feed de domínio diferente do blog', async () => {
  const posts = await transformar('luademarte.feedburner.xml');

  assert.equal(posts.length, 25);
  assert.equal(posts[0].title, 'Tem dia que é noite');
  // O link do post aponta para o blog, não para o feeds.feedburner.com.
  assert.equal(posts[0].link, 'http://marina-menezes.blogspot.com/2026/11/tem-dia-que-e-noite.html');
  assert.ok(posts.every((p) => !p.link.includes('feedburner')));
});

test('todas as fixtures: nenhum post sai sem link ou sem título', async () => {
  const arquivos = fs.readdirSync(path.join(aqui, 'fixtures')).filter((f) => f.endsWith('.xml'));
  assert.equal(arquivos.length, 7);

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

test('todas as fixtures: nenhuma description contém ]]> (BUG-03)', async () => {
  // Nenhum feed real do grupo dispara o bug hoje. Se um dia disparar,
  // este teste avisa antes de o documento inteiro ficar inválido.
  const arquivos = fs.readdirSync(path.join(aqui, 'fixtures')).filter((f) => f.endsWith('.xml'));

  for (const arquivo of arquivos) {
    const posts = await transformar(arquivo);
    const quebram = posts.filter((p) => p.description.includes(']]>'));
    assert.deepEqual(quebram, [], `${arquivo} tem description com ]]>`);
  }
});
