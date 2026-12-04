import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchUrl, USER_AGENT } from '../scripts/gerar-feed-global.js';
import { servidor, corpo } from './helpers/servidor.mjs';

// fetchUrl e a fronteira de sistema do gerador. Os testes usam um servidor
// HTTP real em 127.0.0.1 em vez de stubbar o modulo http do Node.
// Ver spec/gerador-feed.spec.md secao 2.

test('FU-01 envia o User-Agent do Entreblogs', async () => {
  const s = await servidor(corpo('<rss/>'));
  try {
    await fetchUrl(s.url);
    assert.equal(s.pedidos[0].headers['user-agent'], USER_AGENT);
    // O UA importa: sem ele, mrclmlt, marinabonela e clandestini respondem 406.
    assert.match(s.pedidos[0].headers['user-agent'], /Entreblogs/);
  } finally {
    await s.fechar();
  }
});

test('FU-02 envia Accept com os tipos de feed', async () => {
  const s = await servidor(corpo('<rss/>'));
  try {
    await fetchUrl(s.url);
    const accept = s.pedidos[0].headers['accept'];
    assert.match(accept, /application\/rss\+xml/);
    assert.match(accept, /application\/atom\+xml/);
  } finally {
    await s.fechar();
  }
});

test('FU-03 em 200 resolve com o corpo como string', async () => {
  const s = await servidor(corpo('<rss version="2.0"/>'));
  try {
    assert.equal(await fetchUrl(s.url), '<rss version="2.0"/>');
  } finally {
    await s.fechar();
  }
});

test('FU-04 junta os chunks antes de decodificar, sem cortar UTF-8', async () => {
  // "não" tem o ã em dois bytes; o servidor envia o primeiro byte separado
  // do segundo. Decodificar chunk por chunk corromperia o caractere.
  const texto = Buffer.from('não', 'utf8');
  const s = await servidor((req, res) => {
    res.writeHead(200, { 'content-type': 'application/xml' });
    res.write(texto.subarray(0, 2));
    setTimeout(() => res.end(texto.subarray(2)), 10);
  });
  try {
    assert.equal(await fetchUrl(s.url), 'não');
  } finally {
    await s.fechar();
  }
});

test('FU-05 segue 301, 302, 303, 307 e 308 com location absoluto', async () => {
  // O location tem que ser absoluto: ver FU-10 (BUG-04).
  for (const status of [301, 302, 303, 307, 308]) {
    let s;
    s = await servidor((req, res) => {
      if (req.url === '/destino') {
        res.writeHead(200);
        return res.end(`chegou ${status}`);
      }
      res.writeHead(status, { location: `${s.url}/destino` });
      res.end();
    });
    try {
      assert.equal(await fetchUrl(`${s.url}/origem`), `chegou ${status}`);
    } finally {
      await s.fechar();
    }
  }
});

test('FU-06 acima de 5 redirecionamentos rejeita com Too many redirects', async () => {
  let s;
  s = await servidor((req, res) => {
    res.writeHead(302, { location: `${s.url}/de-novo` });
    res.end();
  });
  try {
    await assert.rejects(() => fetchUrl(s.url), /Too many redirects/);
  } finally {
    await s.fechar();
  }
});

test('FU-07 status fora de 200 rejeita com HTTP <status>', async () => {
  for (const status of [403, 404, 410, 500]) {
    const s = await servidor((req, res) => {
      res.writeHead(status);
      res.end('erro');
    });
    try {
      await assert.rejects(() => fetchUrl(s.url), new RegExp(`HTTP ${status}`));
    } finally {
      await s.fechar();
    }
  }
});

test('FU-08 redirect sem header location nao e seguido, vira erro HTTP', async () => {
  const s = await servidor((req, res) => {
    res.writeHead(301);
    res.end();
  });
  try {
    await assert.rejects(() => fetchUrl(s.url), /HTTP 301/);
  } finally {
    await s.fechar();
  }
});

test('FU-09 conexao recusada rejeita com o erro do socket', async () => {
  const s = await servidor(corpo('<rss/>'));
  const url = s.url;
  await s.fechar();
  await assert.rejects(() => fetchUrl(url), /ECONNREFUSED/);
});

test('FU-10 location relativo e resolvido contra a URL de origem', async () => {
  // BUG-04 corrigido. Antes o location ia cru para o http.get, que exige URL
  // absoluta, e o blog desaparecia do feed em silencio. Redirect com caminho
  // relativo e permitido pela RFC 7231 e usado por servidor de verdade.
  const s = await servidor((req, res) => {
    if (req.url === '/feed') {
      res.writeHead(302, { location: '/feed.xml' });
      return res.end();
    }
    res.writeHead(200);
    res.end('<rss>destino</rss>');
  });
  try {
    assert.equal(await fetchUrl(`${s.url}/feed`), '<rss>destino</rss>');
  } finally {
    await s.fechar();
  }
});

test('FU-12 location relativo sem barra resolve a partir do diretorio', async () => {
  const s = await servidor((req, res) => {
    if (req.url === '/blog/feed') {
      res.writeHead(302, { location: 'feed.xml' });
      return res.end();
    }
    res.writeHead(200);
    res.end(`<rss>${req.url}</rss>`);
  });
  try {
    assert.equal(await fetchUrl(`${s.url}/blog/feed`), '<rss>/blog/feed.xml</rss>');
  } finally {
    await s.fechar();
  }
});

test(
  'FU-11 estourar o timeout rejeita com Timeout',
  { skip: process.env.TESTE_LENTO ? false : 'leva 20s (TIMEOUT_MS); rode com TESTE_LENTO=1' },
  async () => {
    const s = await servidor(() => {
      /* aceita a conexao e nunca responde */
    });
    try {
      await assert.rejects(() => fetchUrl(s.url), /Timeout/);
    } finally {
      await s.fechar();
    }
  },
);
