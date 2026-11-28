import http from 'http';

// Sobe um servidor HTTP local e devolve { url, pedidos, fechar }.
// `responder(req, res, pedidos)` decide o que cada rota responde.
export async function servidor(responder) {
  const pedidos = [];
  const s = http.createServer((req, res) => {
    pedidos.push({ url: req.url, headers: req.headers });
    responder(req, res, pedidos);
  });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  return {
    url: `http://127.0.0.1:${s.address().port}`,
    pedidos,
    fechar: () => new Promise((ok) => s.close(ok)),
  };
}

// Atalho: responde sempre o mesmo corpo com status 200.
export function corpo(texto, tipo = 'application/xml') {
  return (req, res) => {
    res.writeHead(200, { 'content-type': tipo });
    res.end(texto);
  };
}
