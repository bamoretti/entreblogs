import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import yaml from 'js-yaml';
import { parseStringPromise } from 'xml2js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --- CONFIGURAÇÕES ---
// Quantos posts recentes cada blog contribui para o feed global.
// Era 30. Baixado para 10 em 2026-11-28 por causa do tamanho: o teto padrão
// do Miniflux é 15 MiB e o feed estava em 11,8 MiB (79%), subindo sozinho
// conforme blogs entram ou voltam do ar. É a alavanca que domina o tamanho —
// com 119 blogs, cada post por blog custa cerca de 0,8 MiB no documento.
export const POSTS_POR_BLOG = 10;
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
// Entidades HTML que não existem em XML, mapeadas para o caractere que elas
// representam. A origem entrega `&eacute;` no título; sem decodificar, o
// xmlEscape escapa (certo, para o XML valer) e o leitor exibe "&eacute;".
//
// Três regras tornam isso seguro, e as três estão travadas por teste:
//  1. as cinco entidades do XML (amp, lt, gt, quot, apos) NÃO estão no mapa —
//     decodificá-las produziria markup de verdade a partir de texto escapado;
//  2. nenhum valor do mapa é `<`, `>`, `&`, `"` ou `'`, pelo mesmo motivo;
//  3. a substituição é de uma passada só, nunca recursiva, então o que sai do
//     decode não é reinterpretado como entidade.
const ENTIDADES_HTML = {
  nbsp: ' ', iexcl: '¡', cent: '¢', pound: '£', curren: '¤', yen: '¥',
  brvbar: '¦', sect: '§', uml: '¨', copy: '©', ordf: 'ª', laquo: '«',
  not: '¬', shy: '­', reg: '®', macr: '¯', deg: '°', plusmn: '±',
  sup2: '²', sup3: '³', acute: '´', micro: 'µ', para: '¶', middot: '·',
  cedil: '¸', sup1: '¹', ordm: 'º', raquo: '»', frac14: '¼', frac12: '½',
  frac34: '¾', iquest: '¿',
  Agrave: 'À', Aacute: 'Á', Acirc: 'Â', Atilde: 'Ã', Auml: 'Ä', Aring: 'Å',
  AElig: 'Æ', Ccedil: 'Ç', Egrave: 'È', Eacute: 'É', Ecirc: 'Ê', Euml: 'Ë',
  Igrave: 'Ì', Iacute: 'Í', Icirc: 'Î', Iuml: 'Ï', ETH: 'Ð', Ntilde: 'Ñ',
  Ograve: 'Ò', Oacute: 'Ó', Ocirc: 'Ô', Otilde: 'Õ', Ouml: 'Ö', times: '×',
  Oslash: 'Ø', Ugrave: 'Ù', Uacute: 'Ú', Ucirc: 'Û', Uuml: 'Ü', Yacute: 'Ý',
  THORN: 'Þ', szlig: 'ß',
  agrave: 'à', aacute: 'á', acirc: 'â', atilde: 'ã', auml: 'ä', aring: 'å',
  aelig: 'æ', ccedil: 'ç', egrave: 'è', eacute: 'é', ecirc: 'ê', euml: 'ë',
  igrave: 'ì', iacute: 'í', icirc: 'î', iuml: 'ï', eth: 'ð', ntilde: 'ñ',
  ograve: 'ò', oacute: 'ó', ocirc: 'ô', otilde: 'õ', ouml: 'ö', divide: '÷',
  oslash: 'ø', ugrave: 'ù', uacute: 'ú', ucirc: 'û', uuml: 'ü', yacute: 'ý',
  thorn: 'þ', yuml: 'ÿ',
  OElig: 'Œ', oelig: 'œ', Scaron: 'Š', scaron: 'š', Yuml: 'Ÿ', fnof: 'ƒ',
  circ: 'ˆ', tilde: '˜',
  ensp: ' ', emsp: ' ', thinsp: ' ',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', sbquo: '‚', ldquo: '“',
  rdquo: '”', bdquo: '„', dagger: '†', Dagger: '‡', bull: '•', hellip: '…',
  permil: '‰', prime: '′', Prime: '″', lsaquo: '‹', rsaquo: '›', oline: '‾',
  frasl: '⁄', euro: '€', trade: '™',
  larr: '←', uarr: '↑', rarr: '→', darr: '↓', harr: '↔',
  minus: '−', lowast: '∗', radic: '√', infin: '∞', ne: '≠', le: '≤', ge: '≥',
  loz: '◊', spades: '♠', clubs: '♣', hearts: '♥', diams: '♦',
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', pi: 'π', sigma: 'σ',
  omega: 'ω', Omega: 'Ω', mu: 'μ', lambda: 'λ', theta: 'θ', phi: 'φ',
};

export function decodificarEntidadesHtml(texto) {
  return String(texto ?? '').replace(
    /&([a-zA-Z][a-zA-Z\d]*);/g,
    (inteira, nome) => (Object.hasOwn(ENTIDADES_HTML, nome) ? ENTIDADES_HTML[nome] : inteira),
  );
}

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

// Remove atributo `style` inline das descriptions. São 39.872 deles no feed,
// de posts colados do Word e do editor do Blogger, e respondem por 2,00 MiB —
// 94% de tudo o que dá para cortar. A maioria dos leitores já descarta style
// inline por conta própria, então o assinante não perde quase nada.
//
// A remoção é feita TAG POR TAG, nunca com uma regex solta sobre o HTML todo.
// A diferença importa: um tutorial sobre CSS entrega o exemplo escapado, como
// texto (`&lt;p style=&quot;...&quot;&gt;`), e uma regex de atributo ingênua
// comeria esse trecho — o post perderia exatamente o que ensina. Como só
// olhamos dentro de `<...>` de verdade, texto escapado fica intocado.
export function removerStyleInline(html) {
  return String(html ?? '').replace(/<[a-zA-Z][^>]*>/g, (tag) =>
    tag.replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, ''));
}

export function montarItem(post) {
  return `
  <item>
    <title>${xmlEscape(post.blog)} — ${xmlEscape(decodificarEntidadesHtml(post.title))}</title>
    <link>${xmlEscape(post.link)}</link>
    <guid isPermaLink="true">${xmlEscape(post.link)}</guid>
    <pubDate>${post.date.toUTCString()}</pubDate>
    <description><![CDATA[${escaparCdata(removerStyleInline(post.description))}]]></description>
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
