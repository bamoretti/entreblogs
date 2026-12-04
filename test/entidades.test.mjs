import test from 'node:test';
import assert from 'node:assert/strict';
import { decodificarEntidadesHtml, montarItem } from '../scripts/gerar-feed-global.js';

// Entidade HTML que a origem entrega no título precisa virar o caractere antes
// de o título ser escapado, senão o leitor mostra "&eacute;" literal.
// Ver spec/gerador-feed.spec.md seção 10, BUG-08.

test('DE-01 entidade de letra acentuada vira o caractere', () => {
  assert.equal(decodificarEntidadesHtml('A culpa &eacute; sua'), 'A culpa é sua');
  assert.equal(decodificarEntidadesHtml('Ver&atilde;o'), 'Verão');
  assert.equal(decodificarEntidadesHtml('Perten&ccedil;o'), 'Pertenço');
  assert.equal(decodificarEntidadesHtml('Magn&oacute;lias'), 'Magnólias');
  assert.equal(decodificarEntidadesHtml('al&iacute;vio'), 'alívio');
});

test('DE-02 entidade de pontuação tipográfica vira o caractere', () => {
  assert.equal(decodificarEntidadesHtml('um &mdash; outro'), 'um — outro');
  assert.equal(decodificarEntidadesHtml('a&hellip;'), 'a…');
  assert.equal(decodificarEntidadesHtml('&ldquo;oi&rdquo;'), '“oi”');
  assert.equal(decodificarEntidadesHtml('a&nbsp;b'), 'a b');
});

test('DE-03 as cinco entidades do XML NÃO são decodificadas', () => {
  // É a trava central. Decodificar &lt; aqui produziria markup de verdade a
  // partir de texto que a origem escapou — o bug que comeu 5 posts no patch
  // de terceiro que avaliamos.
  assert.equal(decodificarEntidadesHtml('&lt;script&gt;'), '&lt;script&gt;');
  assert.equal(decodificarEntidadesHtml('&amp;'), '&amp;');
  assert.equal(decodificarEntidadesHtml('&quot;x&quot;'), '&quot;x&quot;');
  assert.equal(decodificarEntidadesHtml('&apos;'), '&apos;');
});

test('DE-04 referência numérica fica como está', () => {
  // O xmlEscape já preserva referência numérica, e o leitor resolve.
  assert.equal(decodificarEntidadesHtml('a&#160;b'), 'a&#160;b');
  assert.equal(decodificarEntidadesHtml('&#60;'), '&#60;');
});

test('DE-05 entidade desconhecida fica como está', () => {
  assert.equal(decodificarEntidadesHtml('&naoexiste;'), '&naoexiste;');
  assert.equal(decodificarEntidadesHtml('&xyz123;'), '&xyz123;');
});

test('DE-06 uma passada só: o que o decode produz não é redecodificado', () => {
  // '&amp;eacute;' tem que sair intacto. Se o decode fosse recursivo ou se o
  // &amp; estivesse no mapa, isso viraria 'é' e o escape duplo da origem
  // seria silenciosamente "consertado" — mas pelo caminho errado, e o mesmo
  // mecanismo transformaria '&amp;lt;' em markup.
  assert.equal(decodificarEntidadesHtml('&amp;eacute;'), '&amp;eacute;');
});

test('DE-07 texto sem entidade passa intacto', () => {
  assert.equal(decodificarEntidadesHtml('título normal com acento é ã ç'), 'título normal com acento é ã ç');
  assert.equal(decodificarEntidadesHtml(''), '');
  assert.equal(decodificarEntidadesHtml(null), '');
});

test('MI-07 o título do item sai com o acento, não com a entidade', () => {
  // BUG-08 ponta a ponta, com um título real do Pouco Genial.
  const xml = montarItem({
    blog: 'Pouco Genial',
    title: 'A culpa &eacute; sua, viu?',
    link: 'https://exemplo.com/1',
    date: new Date('2026-11-27T12:00:00Z'),
    description: '',
  });

  assert.match(xml, /<title>Pouco Genial — A culpa é sua, viu\?<\/title>/);
  assert.ok(!xml.includes('&amp;eacute;'), 'a entidade vazou para o título');
});

test('MI-08 título com entidade XML escapada na origem não vira markup', () => {
  const xml = montarItem({
    blog: 'Blog',
    title: '&lt;script&gt;alert(1)&lt;/script&gt;',
    link: 'https://exemplo.com/1',
    date: new Date('2026-11-27T12:00:00Z'),
    description: '',
  });

  assert.match(xml, /<title>Blog — &lt;script&gt;alert\(1\)&lt;\/script&gt;<\/title>/);
  assert.ok(!/<title>[^<]*<script/.test(xml), 'markup injetado no título');
});
