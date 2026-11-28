import test from 'node:test';
import assert from 'node:assert/strict';
import { removerStyleInline, montarItem } from '../scripts/gerar-feed-global.js';

// Atributo style inline responde por 2,00 dos 2,13 MiB que dá para cortar das
// descriptions — são 39.872 deles, de posts colados do Word e do editor do
// Blogger. Ver spec/gerador-feed.spec.md seção 10, BUG-07.
//
// A remoção é feita dentro de tag, nunca sobre o texto solto: é isso que
// impede que um tutorial sobre CSS perca o conteúdo que está ensinando.

test('RS-01 remove style de aspas duplas', () => {
  assert.equal(
    removerStyleInline('<p style="color: red; margin: 0">texto</p>'),
    '<p>texto</p>',
  );
});

test('RS-02 remove style de aspas simples', () => {
  assert.equal(
    removerStyleInline("<p style='color: red'>texto</p>"),
    '<p>texto</p>',
  );
});

test('RS-03 preserva os outros atributos da tag', () => {
  assert.equal(
    removerStyleInline('<a href="https://x/" style="color:red" title="oi">link</a>'),
    '<a href="https://x/" title="oi">link</a>',
  );
});

test('RS-04 remove de várias tags na mesma description', () => {
  const r = removerStyleInline('<div style="a"><p style="b">x</p><span style="c">y</span></div>');

  assert.equal(r, '<div><p>x</p><span>y</span></div>');
});

test('RS-05 tag sem style passa intacta', () => {
  const html = '<p class="corpo">texto <b>forte</b> e <i>itálico</i></p>';

  assert.equal(removerStyleInline(html), html);
});

test('RS-06 CSS mostrado como texto escapado NÃO é removido', () => {
  // O risco real. Um tutorial que ensina CSS entrega o exemplo escapado, como
  // texto, não como tag. Regex de atributo ingênua come esse trecho e o post
  // perde justamente o que ele ensina — foi assim que o patch de terceiro
  // destruiu 5 posts. Aqui a remoção só acontece dentro de tag de verdade.
  const tutorial = '<p>Cole isto: &lt;p style=&quot;color:red&quot;&gt;oi&lt;/p&gt;</p>';

  assert.equal(removerStyleInline(tutorial), tutorial);
});

test('RS-07 a palavra style no texto corrido não é tocada', () => {
  const html = '<p>o style da casa, style= algo, meu estilo</p>';

  assert.equal(removerStyleInline(html), html);
});

test('RS-08 style dentro de bloco de código marcado como tag é removido', () => {
  // Caso de fronteira assumido: se o blog entrega a tag de verdade dentro de
  // <pre>, ela é tag e o style sai. O conteúdo textual continua ali.
  const r = removerStyleInline('<pre><span style="color:red">codigo</span></pre>');

  assert.equal(r, '<pre><span>codigo</span></pre>');
});

test('RS-09 style sem aspas é removido', () => {
  assert.equal(removerStyleInline('<p style=color:red>x</p>'), '<p>x</p>');
});

test('RS-10 atributo que apenas termina em style é preservado', () => {
  const html = '<p data-style="x" myStyle="y">texto</p>';

  assert.equal(removerStyleInline(html), html);
});

test('RS-11 vazio, null e undefined viram string vazia', () => {
  assert.equal(removerStyleInline(''), '');
  assert.equal(removerStyleInline(null), '');
  assert.equal(removerStyleInline(undefined), '');
});

test('RS-12 o texto visível nunca muda', () => {
  const html = '<div style="x"><p style="y">Primeiro</p><p>Segundo</p><a href="/z" style="w">link</a></div>';
  const soTexto = (s) => s.replace(/<[^>]+>/g, '');

  assert.equal(soTexto(removerStyleInline(html)), soTexto(html));
  assert.equal(soTexto(removerStyleInline(html)), 'PrimeiroSegundolink');
});

test('MI-09 a description do item sai sem style inline', () => {
  const xml = montarItem({
    blog: 'Blog',
    title: 'Titulo',
    link: 'https://exemplo.com/1',
    date: new Date('2026-11-27T12:00:00Z'),
    description: '<p style="mso-fareast-font-family:Calibri">colado do Word</p>',
  });

  assert.match(xml, /<description><!\[CDATA\[<p>colado do Word<\/p>\]\]><\/description>/);
});
