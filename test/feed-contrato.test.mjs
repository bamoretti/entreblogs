import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Contrato do documento publicado: as regras que um leitor estrito exige.
// Roda sobre o feed-entreblogs.xml versionado, nao sobre a rede.
// Ver spec/gerador-feed.spec.md secao 7.
//
// CT-03 e CT-04 estao VERMELHOS de proposito: sao os defeitos BUG-02 e BUG-01.

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const xml = fs.readFileSync(path.join(raiz, 'feed-entreblogs.xml'), 'utf8');

const todos = (re) => [...xml.matchAll(re)].map((m) => m[1]);
const itens = todos(/<item>([\s\S]*?)<\/item>/g);
const guids = todos(/<guid[^>]*>(.*?)<\/guid>/g);
const links = todos(/<link>(.*?)<\/link>/g).slice(1); // o primeiro e o do channel
const datas = todos(/<pubDate>(.*?)<\/pubDate>/g);
const titulos = todos(/<title>(.*?)<\/title>/g).slice(1);

const ORCAMENTO_MIB = 15; // teto padrao do Miniflux (HTTP_CLIENT_MAX_BODY_SIZE)

test('CT-01 o documento e XML bem-formado', () => {
  // Sem dependencia de parser: checa o balanceamento que pode quebrar.
  assert.equal(
    (xml.match(/<!\[CDATA\[/g) || []).length,
    (xml.match(/\]\]>/g) || []).length,
    'abertura e fechamento de CDATA desbalanceados',
  );
  assert.equal((xml.match(/<item>/g) || []).length, (xml.match(/<\/item>/g) || []).length);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml.trimEnd(), /<\/rss>$/);
});

test('CT-02 todo item tem os cinco campos obrigatorios', () => {
  const incompletos = itens.filter((i) =>
    !/<title>/.test(i) || !/<link>/.test(i) || !/<guid/.test(i) ||
    !/<pubDate>/.test(i) || !/<description>/.test(i));

  assert.deepEqual(incompletos, [], `${incompletos.length} itens sem campo obrigatorio`);
});

test('CT-03 nenhum guid repetido', () => {
  // BUG-02 corrigido. Leitor que deduplica por guid (Miniflux) descartava
  // os repetidos, entao o documento carregava itens que ninguem via.
  const vistos = new Set();
  const repetidos = guids.filter((g) => (vistos.has(g) ? true : (vistos.add(g), false)));

  assert.deepEqual(repetidos, [], `guids repetidos: ${[...new Set(repetidos)].join(', ')}`);
});

test('CT-04 nenhum titulo escapa de novo uma entidade XML', () => {
  // BUG-01 corrigido. Antes, titulo que a origem ja entregava escapado era
  // escapado outra vez, e o leitor mostrava &amp; no lugar do &.
  const duplos = titulos.filter((t) =>
    /&amp;(amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);/i.test(t));

  assert.deepEqual(duplos, [], `${duplos.length} titulos com escape duplo`);
});

test(
  'CT-11 nenhum titulo mostra entidade HTML crua ao leitor',
  { todo: 'BUG-08 ainda nao corrigido' },
  () => {
    // VERMELHO — BUG-08. A origem entrega &eacute;, &atilde;, &ccedil; no
    // titulo. Essas entidades nao existem em XML, entao escapar e o certo
    // para o documento valer — mas o leitor acaba exibindo o texto literal
    // "A culpa &eacute; sua" em vez de "A culpa e sua".
    //
    // A correcao e decodificar a entidade para o caractere ANTES de escapar,
    // e so para caractere que nao seja markup: nunca produzir < > & " ' a
    // partir de um decode, senao vira o bug que comeu 5 posts no patch de
    // terceiro que avaliamos.
    const cruas = titulos.filter((t) =>
      /&amp;(?!amp;|lt;|gt;|quot;|apos;|#)[a-zA-Z][a-zA-Z\d]*;/.test(t));

    assert.deepEqual(cruas, [], `${cruas.length} titulos com entidade HTML crua`);
  },
);

test('CT-05 nenhum ]]> dentro de uma description', () => {
  // Verde hoje, mas e o BUG-03: um unico ]]> encerra o CDATA antes da hora
  // e invalida o documento inteiro para qualquer leitor.
  const quebrados = itens.filter((i) => {
    const d = i.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/);
    return d && d[1].includes(']]>');
  });

  assert.deepEqual(quebrados, []);
});

test('CT-06 o documento cabe no orcamento de tamanho', () => {
  const mib = Buffer.byteLength(xml, 'utf8') / 1024 / 1024;

  assert.ok(
    mib < ORCAMENTO_MIB,
    `feed com ${mib.toFixed(2)} MiB, acima do teto de ${ORCAMENTO_MIB} MiB do Miniflux`,
  );
});

test('CT-07 todo link e http(s) absoluto', () => {
  const invalidos = links.filter((l) => !/^https?:\/\/[^/]+/.test(l));

  assert.deepEqual(invalidos, []);
});

test('CT-08 todo pubDate e data valida', () => {
  const invalidas = datas.filter((d) => Number.isNaN(new Date(d).getTime()));

  assert.deepEqual(invalidas, []);
});

test('CT-09 itens em ordem decrescente de data', () => {
  const tempos = datas.map((d) => new Date(d).getTime());
  const foraDeOrdem = tempos.filter((t, i) => i > 0 && t > tempos[i - 1]);

  assert.deepEqual(foraDeOrdem, [], `${foraDeOrdem.length} itens fora de ordem`);
});

test('CT-10 o canal declara os metadados do Entreblogs', () => {
  assert.match(xml, /<title>Entreblogs<\/title>/);
  assert.match(xml, /<link>https:\/\/entreblogs\.com\.br<\/link>/);
  assert.match(xml, /<language>pt-br<\/language>/);
  assert.match(xml, /rel="self"[^>]*feed-entreblogs\.xml|feed-entreblogs\.xml[^>]*rel="self"/);
});
