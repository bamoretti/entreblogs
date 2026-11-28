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

test('XE-08 e idempotente: entrada ja escapada nao e escapada de novo', () => {
  // BUG-01 corrigido. Antes, titulo que a origem ja entrega escapado saía com
  // escape duplo — e o leitor mostrava "Google Agenda &amp; Google Tarefas"
  // em vez de "Google Agenda & Google Tarefas".
  assert.equal(xmlEscape('&amp;'), '&amp;');
  assert.equal(xmlEscape('Agenda &amp; Tarefas'), 'Agenda &amp; Tarefas');
  // &#39; ja e referencia numerica valida para o apostrofo: fica como esta,
  // e o leitor renderiza o ' do mesmo jeito.
  assert.equal(xmlEscape('Nana&#39;s'), 'Nana&#39;s');
});

test('XE-12 aplicar duas vezes da o mesmo resultado que uma', () => {
  for (const s of ['a & b', '<b>x</b>', `diz "oi"`, "Nana's", '&amp;', '&lt;b&gt;', 'puro texto']) {
    assert.equal(xmlEscape(xmlEscape(s)), xmlEscape(s), `nao e idempotente para ${s}`);
  }
});

test('XE-13 & solto continua sendo escapado', () => {
  assert.equal(xmlEscape('a & b'), 'a &amp; b');
  assert.equal(xmlEscape('R&D'), 'R&amp;D');
  assert.equal(xmlEscape('100% & 50%'), '100% &amp; 50%');
});

test('XE-15 entidade que o XML nao define e escapada', () => {
  // XML predefine so cinco entidades nomeadas. &nbsp; e &mdash; sao de HTML:
  // deixar passar produziria "undefined entity" e invalidaria o documento.
  assert.equal(xmlEscape('a&nbsp;b'), 'a&amp;nbsp;b');
  assert.equal(xmlEscape('um &mdash; outro'), 'um &amp;mdash; outro');
  assert.equal(xmlEscape('a &naoexiste; b'), 'a &amp;naoexiste; b');
});

test('XE-16 referencia numerica decimal e hexadecimal e preservada', () => {
  assert.equal(xmlEscape('a&#160;b'), 'a&#160;b');
  assert.equal(xmlEscape('a&#x00A0;b'), 'a&#x00A0;b');
});

test('XE-14 entidade duplamente codificada nao vira markup', () => {
  // A ordem do decode importa. Trocar o &amp; antes do &lt; faria
  // '&amp;lt;script&amp;gt;' virar '<script>' de verdade — foi o bug que
  // comeu o conteudo de 5 posts de tutorial no patch que avaliamos.
  assert.equal(xmlEscape('&amp;lt;script&amp;gt;'), '&amp;lt;script&amp;gt;');
  assert.equal(xmlEscape('&amp;lt;b&amp;gt;'), '&amp;lt;b&amp;gt;');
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
