import test from 'node:test';
import assert from 'node:assert/strict';
import { xmlEscape } from '../scripts/gerar-feed-global.js';

// xmlEscape protege os campos que vao fora de CDATA: title, link e guid.
// Ver spec/gerador-feed.spec.md secao 5.

test('XE-01 & vira &amp;', () => {
  assert.equal(xmlEscape('a & b'), 'a &amp; b');
});

test('XE-02 < vira &lt;', () => {
  assert.equal(xmlEscape('a < b'), 'a &lt; b');
});

test('XE-03 > vira &gt;', () => {
  assert.equal(xmlEscape('a > b'), 'a &gt; b');
});

test('XE-04 aspa dupla vira &quot;', () => {
  assert.equal(xmlEscape('diz "oi"'), 'diz &quot;oi&quot;');
});

test('XE-05 apostrofo vira &apos;', () => {
  assert.equal(xmlEscape("Nana's"), 'Nana&apos;s');
});

test('XE-06 troca o & primeiro, entao < nao vira &amp;lt;', () => {
  assert.equal(xmlEscape('<b>'), '&lt;b&gt;');
});

test('XE-07 texto sem caractere especial passa intacto', () => {
  assert.equal(xmlEscape('acentuação é preservada'), 'acentuação é preservada');
});

test('XE-08 nao e idempotente: entrada ja escapada e escapada de novo', () => {
  // BUG-01. Titulo que a origem ja entrega escapado sai com escape duplo.
  // E o que produz "Google Agenda &amp;amp; Google Tarefas" no feed publicado.
  assert.equal(xmlEscape('&amp;'), '&amp;amp;');
  assert.equal(xmlEscape('Nana&#39;s'), 'Nana&amp;#39;s');
});

test('XE-09 null e undefined viram o texto literal', () => {
  // QUIRK: o String() converte em vez de virar string vazia.
  assert.equal(xmlEscape(null), 'null');
  assert.equal(xmlEscape(undefined), 'undefined');
});

test('XE-10 numero vira string', () => {
  assert.equal(xmlEscape(2026), '2026');
});

test('XE-11 escapa todos os cinco de uma vez', () => {
  assert.equal(xmlEscape(`<a href="x">& '`), '&lt;a href=&quot;x&quot;&gt;&amp; &apos;');
});
