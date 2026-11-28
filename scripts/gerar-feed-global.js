import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import yaml from 'js-yaml';
import { parseStringPromise } from 'xml2js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --- CONFIGURAÇÕES ---
export const POSTS_POR_BLOG = 30;
export const SITE_URL = 'https://entreblogs.com.br';
export const FEED_TITLE = 'Entreblogs';
export const FEED_DESCRIPTION = 'Todas as postagens dos blogs participantes do Entreblogs';
export const TIMEOUT_MS = 20000;
export const USER_AGENT = 'Mozilla/5.0 (compatible; Entreblogs/1.0; +https://entreblogs.com.br)';

export function fetchUrl(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) return reject(new Error('Too many redirects'));
    const lib = url.startsWith('https') ? https : http;
    const req = lib.get(url, {
      headers: {
        'User-Agent': USER_AGENT,
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
      },
      timeout: TIMEOUT_MS,
    }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        // O location pode ser relativo (RFC 7231), e o http.get exige URL
        // absoluta. Sem resolver contra a origem, o blog saía do feed calado.
        return resolve(fetchUrl(new URL(res.headers.location, url).href, redirects + 1));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      res.on('error', reject);
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    req.on('error', reject);
  });
}

export function getText(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) return getText(val[0]);
  if (typeof val === 'object') return val._ || val.$t || '';
  return String(val);
}

export function getLink(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) {
    const alt = val.find(l => l?.$ && l.$.rel === 'alternate');
    if (alt) return alt.$.href || '';
    const first = val[0];
    if (first?.$) return first.$.href || '';
    return getText(first);
  }
  if (val?.$?.href) return val.$.href;
  return getText(val);
}

// Data que a origem não entrega, ou entrega num formato que o Date não lê,
// cai para a época zero — o mesmo tratamento do campo ausente. Deixar passar
// uma data inválida fazia o toUTCString() escrever a string literal
// "Invalid Date" no XML, que nenhum leitor aceita como data.
export function lerData(valor) {
  if (!valor) return new Date(0);
  const d = new Date(getText(valor));
  return Number.isNaN(d.getTime()) ? new Date(0) : d;
}

export async function buscarFeed(url) {
  try {
    const xml = await fetchUrl(url);
    // Remove DOCTYPE e entidades externas que causam o entity expansion error
    const xmlLimpo = xml
      .replace(/<!DOCTYPE[^>]*>/gi, '')
      .replace(/<!ENTITY[^>]*>/gi, '');
    const data = await parseStringPromise(xmlLimpo, { explicitArray: true, mergeAttrs: false });

    // RSS
    if (data?.rss?.channel) {
      const items = data.rss.channel[0]?.item || [];
      return items.slice(0, POSTS_POR_BLOG).map((item) => ({
        title: getText(item.title),
        link: getText(item.link) || getText(item.guid),
        date: lerData(item.pubDate),
        description: getText(item['content:encoded']) || getText(item.description),
        blog: '',
      }));
    }

    // Atom
    if (data?.feed?.entry) {
      const entries = data.feed.entry || [];
      return entries.slice(0, POSTS_POR_BLOG).map((entry) => ({
        title: getText(entry.title),
        link: getLink(entry.link),
        date: lerData(entry.updated),
        description: getText(entry.content) || getText(entry.summary),
        blog: '',
      }));
    }

    console.warn(`  ✗ Formato não reconhecido: ${url}`);
    return [];
  } catch (err) {
    console.warn(`  ✗ Falhou: ${url} — ${err.message}`);
    return [];
  }
}

// Escapa os cinco caracteres que o XML reserva, sem escapar de novo o que já
// vinha escapado da origem — senão `&amp;` sai `&amp;amp;` e o leitor mostra
// "&amp;" no lugar do "&".
//
// Só o `&` precisa de cuidado: escapar `<` ou `"` duas vezes é impossível,
// porque depois da primeira passada o caractere já não está mais ali. Então
// a regra é uma só: troca `&` por `&amp;` apenas quando ele NÃO abre uma
// entidade que o XML aceita. Nada é decodificado em momento algum, e é isso
// que evita o erro clássico de transformar `&amp;lt;script&amp;gt;` em markup.
//
// A lista de aceitas é curta de propósito: o XML predefine exatamente cinco
// entidades nomeadas, mais as referências numéricas. Qualquer outra — `&nbsp;`,
// `&mdash;`, `&naoexiste;` — é entidade indefinida e invalidaria o documento,
// então leva `&amp;` e aparece literal para o leitor.
export function xmlEscape(str) {
  return String(str)
    .replace(/&(?!#\d+;|#x[\da-fA-F]+;|amp;|lt;|gt;|quot;|apos;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Junta as listas de cada blog numa só, descarta post sem link, ordena do mais
// recente para o mais antigo e deixa um item por link.
//
// A deduplicação vem depois da ordenação de propósito: assim o que sobra de um
// link repetido é sempre a ocorrência mais recente. Descartar aqui é melhor que
// gerar guid sintético — guid sintético faria o leitor exibir N entradas
// idênticas, pior do que exibir uma.
export function ordenarPosts(listas) {
  const vistos = new Set();

  return listas
    .flat()
    .filter((p) => p.link)
    .sort((a, b) => b.date - a.date)
    .filter((p) => {
      if (vistos.has(p.link)) return false;
      vistos.add(p.link);
      return true;
    });
}

// Dentro de CDATA, a sequência ]]> encerra o bloco — um único ]]> no corpo de
// um post invalidaria o documento inteiro. A saída padrão é fechar o bloco
// antes do >, emitir o > num bloco novo e seguir: o leitor junta os blocos e
// recebe o texto original de volta, sem perder nada.
export function escaparCdata(texto) {
  return String(texto ?? '').replaceAll(']]>', ']]]]><![CDATA[>');
}

export function montarItem(post) {
  return `
  <item>
    <title>${xmlEscape(post.blog)} — ${xmlEscape(post.title)}</title>
    <link>${xmlEscape(post.link)}</link>
    <guid isPermaLink="true">${xmlEscape(post.link)}</guid>
    <pubDate>${post.date.toUTCString()}</pubDate>
    <description><![CDATA[${escaparCdata(post.description)}]]></description>
  </item>`;
}

export function montarFeed(posts, agora) {
  const itens = posts.map((post) => montarItem(post)).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${FEED_TITLE}</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/feed-entreblogs.xml" rel="self" type="application/rss+xml"/>
    <description>${FEED_DESCRIPTION}</description>
    <language>pt-br</language>
    <lastBuildDate>${agora}</lastBuildDate>
${itens}
  </channel>
</rss>`;
}

export async function main() {
  const ymlPath = path.join(__dirname, '..', '_data', 'participantes.yml');
  const participantes = yaml.load(fs.readFileSync(ymlPath, 'utf8'));

  const comFeed = participantes.filter((p) => p.feed && p.feed.trim() !== '');
  console.log(`Buscando feeds de ${comFeed.length} blogs...`);

  const resultados = await Promise.all(
    comFeed.map(async (p) => {
      console.log(`  → ${p.blog}`);
      const posts = await buscarFeed(p.feed);
      return posts.map((post) => ({ ...post, blog: p.blog }));
    })
  );

  const todos = ordenarPosts(resultados);
  console.log(`Total de posts coletados: ${todos.length}`);

  const xml = montarFeed(todos, new Date().toUTCString());

  const outputPath = path.join(__dirname, '..', 'feed-entreblogs.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');
  console.log(`Feed global gerado em: ${outputPath}`);
}

// Só executa ao ser chamado direto (`node scripts/gerar-feed-global.js`).
// Ao ser importado por um teste, o módulo apenas expõe as funções.
// Compara pelo caminho real: o import.meta.url já vem com symlink resolvido,
// então comparar com o argv[1] cru falharia se o checkout estivesse sob symlink.
function executadoDiretamente() {
  const alvo = process.argv[1];
  if (!alvo) return false;
  const esteArquivo = fileURLToPath(import.meta.url);
  try {
    return fs.realpathSync(path.resolve(alvo)) === fs.realpathSync(esteArquivo);
  } catch {
    return path.resolve(alvo) === esteArquivo;
  }
}

if (executadoDiretamente()) main();
