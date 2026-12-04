import test from 'node:test';
import assert from 'node:assert/strict';
import { getLink } from '../scripts/gerar-feed-global.js';

// getLink extrai a URL de um <link> de Atom, onde o link do post vem
// em rel="alternate" junto de outros rel (self, replies, edit).
// Ver spec/gerador-feed.spec.md secao 4.

const alternate = (href) => ({ $: { rel: 'alternate', type: 'text/html', href } });

test('GL-01 string volta igual', () => {
  assert.equal(getLink('https://exemplo.com/post/'), 'https://exemplo.com/post/');
});

test('GL-02 valores falsy viram string vazia', () => {
  assert.equal(getLink(null), '');
  assert.equal(getLink(undefined), '');
  assert.equal(getLink(''), '');
});

test('GL-03 escolhe o rel=alternate no meio de outros rel', () => {
  const links = [
    { $: { rel: 'replies', href: 'https://exemplo.com/comentarios' } },
    alternate('https://exemplo.com/post/'),
    { $: { rel: 'self', href: 'https://exemplo.com/feed' } },
  ];
  assert.equal(getLink(links), 'https://exemplo.com/post/');
});

test('GL-04 com dois alternate usa o primeiro', () => {
  const links = [alternate('https://exemplo.com/primeiro/'), alternate('https://exemplo.com/segundo/')];
  assert.equal(getLink(links), 'https://exemplo.com/primeiro/');
});

test('GL-05 sem alternate usa o href do primeiro elemento', () => {
  const links = [
    { $: { rel: 'self', href: 'https://exemplo.com/feed' } },
    { $: { rel: 'edit', href: 'https://exemplo.com/editar' } },
  ];
  assert.equal(getLink(links), 'https://exemplo.com/feed');
});

test('GL-06 array de strings cai no getText', () => {
  assert.equal(getLink(['https://exemplo.com/post/']), 'https://exemplo.com/post/');
});

test('GL-07 alternate sem href vira string vazia', () => {
  assert.equal(getLink([{ $: { rel: 'alternate' } }]), '');
});

test('GL-08 primeiro elemento com $ mas sem href vira string vazia', () => {
  assert.equal(getLink([{ $: { rel: 'self' } }]), '');
});

test('GL-09 objeto unico com $.href devolve o href', () => {
  assert.equal(getLink({ $: { href: 'https://exemplo.com/post/' } }), 'https://exemplo.com/post/');
});

test('GL-10 objeto sem $ cai no getText', () => {
  assert.equal(getLink({ _: 'https://exemplo.com/post/' }), 'https://exemplo.com/post/');
});

test('GL-11 nao valida esquema: javascript: passa inalterado', () => {
  // QUIRK: quem filtra link e o main(), e so checa se e truthy.
  assert.equal(getLink('javascript:alert(1)'), 'javascript:alert(1)');
});

test('GL-12 array vazio vira string vazia', () => {
  assert.equal(getLink([]), '');
});
