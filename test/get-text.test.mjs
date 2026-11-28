import test from 'node:test';
import assert from 'node:assert/strict';
import { getText } from '../scripts/gerar-feed-global.js';

// getText normaliza os formatos que o xml2js produz com explicitArray: true.
// Ver spec/gerador-feed.spec.md secao 3.

test('GT-01 string volta igual', () => {
  assert.equal(getText('texto'), 'texto');
});

test('GT-02 valores falsy viram string vazia', () => {
  assert.equal(getText(null), '');
  assert.equal(getText(undefined), '');
  assert.equal(getText(''), '');
  assert.equal(getText(false), '');
});

test('GT-03 array devolve apenas o primeiro elemento', () => {
  assert.equal(getText(['a', 'b', 'c']), 'a');
});

test('GT-04 array vazio vira string vazia', () => {
  assert.equal(getText([]), '');
});

test('GT-05 objeto com _ devolve o _', () => {
  assert.equal(getText({ _: 'conteudo' }), 'conteudo');
});

test('GT-06 objeto com $t devolve o $t', () => {
  assert.equal(getText({ $t: 'conteudo' }), 'conteudo');
});

test('GT-07 objeto sem _ nem $t vira string vazia', () => {
  assert.equal(getText({ outro: 'x' }), '');
});

test('GT-08 array aninhado desce recursivamente', () => {
  assert.equal(getText([[{ _: 'fundo' }]]), 'fundo');
});

test('GT-09 zero vira string vazia, nao "0"', () => {
  // QUIRK: o guard `if (!val)` pega o zero antes de chegar no String(val).
  assert.equal(getText(0), '');
});

test('GT-10 numero diferente de zero vira string', () => {
  assert.equal(getText(42), '42');
});

test('GT-11 _ vazio cai para o $t', () => {
  // QUIRK: a cadeia `val._ || val.$t` trata _ vazio como ausente.
  assert.equal(getText({ _: '', $t: 'reserva' }), 'reserva');
});

test('GT-12 objeto de atributos do xml2js nao e confundido com texto', () => {
  assert.equal(getText({ $: { href: 'https://exemplo.com/' } }), '');
});
