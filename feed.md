
---
layout: default
title: Feed
description: Acompanhe as publicações mais recentes dos blogs da comunidade.
permalink: /feed/
---

<div id="entreblogs-feed">

  <!-- PESQUISA E FILTROS -->

  <div class="feed-controles">

    <input
      type="search"
      id="feed-pesquisa"
      placeholder="Pesquisar publicação ou blog..."
      aria-label="Pesquisar publicações"
    >

    <select id="feed-filtro-blog" aria-label="Filtrar por blog">
      <option value="">Todos os blogs</option>
    </select>

  </div>


  <!-- INFORMAÇÕES E ATUALIZAÇÃO -->

  <div class="feed-informacoes">

    <span id="feed-total">A carregar publicações...</span>

    <button id="feed-atualizar" type="button">
      ↻ Atualizar
    </button>

  </div>


  <!-- LISTA DE PUBLICAÇÕES -->

  <div id="feed-lista">

    <div class="feed-loading">
      A carregar publicações...
    </div>

  </div>


  <!-- PAGINAÇÃO -->

  <div class="feed-paginacao">

    <button id="feed-carregar-mais" type="button" hidden>
      Carregar mais publicações
    </button>

  </div>


  <div id="feed-estado" aria-live="polite"></div>

</div>


<style>

/* =====================================================
   ENTREBLOGS — IDENTIDADE VISUAL
===================================================== */

#entreblogs-feed {

  --eb-azul: var(--cor-azul, #B8DDFF);
  --eb-rosa: var(--cor-rosa, #FCD6E4);
  --eb-amarelo: var(--cor-amarelo, #FFD358);

  --eb-ativa: var(--eb-rosa);
  --eb-texto: #1e1e1e;
  --eb-borda: #222222;
  --eb-fundo: #ffffff;

  all: initial;

  display: block !important;

  width: 100% !important;
  max-width: 960px !important;

  margin: 0 auto !important;
  padding: 20px 16px 64px !important;

  font-family: system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", Roboto, sans-serif !important;

  color: var(--eb-texto) !important;
  line-height: 1.5 !important;
  text-align: left !important;

}

#entreblogs-feed * {
  box-sizing: border-box;
}


/* =====================================================
   PESQUISA E FILTROS
===================================================== */

#entreblogs-feed .feed-controles {

  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 12px;

  margin-bottom: 20px;

}

#entreblogs-feed .feed-controles input,
#entreblogs-feed .feed-controles select {

  width: 100%;
  min-width: 0;

  padding: 12px 14px;

  border: 1px solid var(--eb-borda);
  border-radius: 8px;

  background: var(--eb-fundo);
  color: var(--eb-texto);

  font-family: inherit;
  font-size: .9rem;

  transition: box-shadow .2s ease;

}

#entreblogs-feed .feed-controles input::placeholder {
  color: #777;
}

#entreblogs-feed .feed-controles input:focus,
#entreblogs-feed .feed-controles select:focus {

  outline: 2px solid var(--eb-azul);
  outline-offset: 2px;

}


/* =====================================================
   INFORMAÇÕES E ATUALIZAÇÃO
===================================================== */

#entreblogs-feed .feed-informacoes {

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  margin-bottom: 18px;
  padding-bottom: 12px;

  border-bottom: 2px solid var(--eb-borda);

  color: var(--eb-texto);
  font-size: .8rem;

}


/* =====================================================
   BOTÕES
===================================================== */

#entreblogs-feed #feed-atualizar,
#entreblogs-feed #feed-carregar-mais {

  padding: 9px 15px;

  border: 1px solid var(--eb-borda);
  border-radius: 7px;

  background: var(--eb-amarelo);
  color: var(--eb-texto);

  font-family: inherit;
  font-size: .85rem;
  font-weight: 650;

  cursor: pointer;

  transition:
    background .2s ease,
    transform .2s ease;

}

#entreblogs-feed #feed-atualizar:hover,
#entreblogs-feed #feed-carregar-mais:hover {

  background: var(--eb-azul);
  transform: translateY(-1px);

}

#entreblogs-feed button:disabled {

  opacity: .55;
  cursor: wait;
  transform: none;

}

#entreblogs-feed button:focus-visible {

  outline: 2px solid var(--eb-borda);
  outline-offset: 3px;

}


/* =====================================================
   LISTA DE PUBLICAÇÕES
===================================================== */

#entreblogs-feed #feed-lista {

  display: flex;
  flex-direction: column;
  gap: 13px;

}


/* =====================================================
   CARTÕES
===================================================== */

#entreblogs-feed .feed-cartao {

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;

  padding: 16px 18px;

  border: 1px solid var(--eb-borda);
  border-radius: 9px;

  background: var(--eb-fundo);
  color: var(--eb-texto);

  transition:
    transform .2s ease,
    background .2s ease,
    box-shadow .2s ease;

}

#entreblogs-feed .feed-cartao:hover {

  transform: translateY(-2px);

  background: #fffafd;

  box-shadow: 4px 4px 0 var(--eb-rosa);

}


/* =====================================================
   CONTEÚDO DO CARTÃO
===================================================== */

#entreblogs-feed .feed-cartao-conteudo {

  flex: 1;
  min-width: 0;

}


/* =====================================================
   IMAGEM DA PUBLICAÇÃO
===================================================== */

#entreblogs-feed .feed-cartao-imagem {

  flex: 0 0 104px;

  width: 104px;
  height: 104px;

  overflow: hidden;

  border: 1px solid var(--eb-borda);
  border-radius: 7px;

  background: var(--eb-azul);

}

#entreblogs-feed .feed-cartao-imagem img {

  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;

}


/* =====================================================
   BLOG E DATA
===================================================== */

#entreblogs-feed .feed-cartao-meta {

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;

  margin-bottom: 9px;

  font-size: .76rem;

}

#entreblogs-feed .feed-blog {

  color: var(--eb-texto);

  font-weight: 750;

  text-decoration: underline;
  text-decoration-color: var(--eb-azul);
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;

}

#entreblogs-feed .feed-data {

  color: var(--eb-texto);
  opacity: .6;

}

#entreblogs-feed .feed-separador {
  opacity: .45;
}


/* =====================================================
   TÍTULO DA PUBLICAÇÃO
===================================================== */

#entreblogs-feed .feed-titulo {

  display: inline-block;

  margin: 0;

  color: var(--eb-texto);

  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.45;

  text-decoration: none;

}

#entreblogs-feed .feed-titulo:hover {

  text-decoration: underline;
  text-decoration-color: var(--eb-rosa);
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;

}


/* =====================================================
   RESUMO
===================================================== */

#entreblogs-feed .feed-resumo {

  margin: 10px 0 0;

  color: var(--eb-texto);

  font-size: .87rem;
  line-height: 1.65;

  opacity: .75;

}


/* =====================================================
   CARREGAMENTO E MENSAGENS
===================================================== */

#entreblogs-feed .feed-loading,
#entreblogs-feed .feed-vazio,
#entreblogs-feed .feed-erro {

  padding: 25px 15px;

  border: 1px dashed var(--eb-borda);
  border-radius: 9px;

  background: var(--eb-fundo);

  text-align: center;
  font-size: .9rem;

  color: var(--eb-texto);
  opacity: .75;

}

#entreblogs-feed .feed-erro {

  border-color: #b44;
  color: #a33;

}


/* =====================================================
   PAGINAÇÃO
===================================================== */

#entreblogs-feed .feed-paginacao {

  display: flex;
  justify-content: center;

  margin: 26px 0;

}

#entreblogs-feed #feed-carregar-mais {
  padding: 12px 22px;
}


/* =====================================================
   ESTADO
===================================================== */

#entreblogs-feed #feed-estado {

  margin-top: 12px;

  color: var(--eb-texto);
  font-size: .8rem;
  text-align: center;

  opacity: .65;

}


/* =====================================================
   RESPONSIVO
===================================================== */

@media (max-width: 600px) {

  #entreblogs-feed {

    padding: 18px 12px 48px !important;

  }

  #entreblogs-feed .feed-controles {

    grid-template-columns: 1fr;

  }

  #entreblogs-feed .feed-cartao {

    gap: 12px;
    padding: 13px;

  }

  #entreblogs-feed .feed-cartao-imagem {

    flex-basis: 78px;

    width: 78px;
    height: 78px;

  }

  #entreblogs-feed .feed-titulo {

    font-size: .98rem;

  }

  #entreblogs-feed .feed-resumo {

    font-size: .82rem;

  }

  #entreblogs-feed .feed-informacoes {

    align-items: flex-start;

  }

}

</style>


<script>

/* =====================================================
   ENTREBLOGS — FEED
===================================================== */


/* =====================================================
   1. CONFIGURAÇÕES
===================================================== */

const FEED_URL =
  "https://participantes.coletivoentreblogs.workers.dev/feed.xml";

const FEED_CACHE_KEY =
  "entreblogs_feed_cache";

const FEED_CACHE_TIME =
  1000 * 60 * 30;

const FEED_POR_PAGINA = 20;

let FEED_PUBLICACOES = [];

let FEED_FILTRADAS = [];

let FEED_PAGINA = 1;

let FEED_ATUALIZANDO = false;


/* =====================================================
   2. ELEMENTOS
===================================================== */

const feedLista = document.getElementById(
  "feed-lista"
);

const feedPesquisa = document.getElementById(
  "feed-pesquisa"
);

const feedFiltro = document.getElementById(
  "feed-filtro-blog"
);

const feedTotal = document.getElementById(
  "feed-total"
);

const feedEstado = document.getElementById(
  "feed-estado"
);

const feedBotaoMais = document.getElementById(
  "feed-carregar-mais"
);

const feedBotaoAtualizar = document.getElementById(
  "feed-atualizar"
);


/* =====================================================
   3. CACHE
===================================================== */

function feedObterCache() {

  try {

    const valor = localStorage.getItem(
      FEED_CACHE_KEY
    );

    if (!valor) return null;

    return JSON.parse(valor);

  } catch {

    return null;

  }

}


function feedGuardarCache(xml) {

  try {

    localStorage.setItem(
      FEED_CACHE_KEY,
      JSON.stringify({
        time: Date.now(),
        xml: xml
      })
    );

  } catch (erro) {

    console.warn(
      "Feed: erro ao guardar cache.",
      erro
    );

  }

}


function feedCacheValido(cache) {

  if (!cache || !cache.time || !cache.xml) {
    return false;
  }

  return (
    Date.now() - cache.time < FEED_CACHE_TIME
  );

}


/* =====================================================
   4. BUSCAR XML
===================================================== */

async function feedBuscarXML() {

  const resposta = await fetch(FEED_URL, {
    method: "GET",
    cache: "no-store"
  });

  if (!resposta.ok) {

    throw new Error(
      "Erro HTTP " + resposta.status
    );

  }

  const xml = await resposta.text();

  if (
    !xml.trim().startsWith("<") ||
    xml.includes("<html")
  ) {

    throw new Error(
      "A resposta recebida não parece ser um XML válido."
    );

  }

  const documento = new DOMParser().parseFromString(
    xml,
    "application/xml"
  );

  if (
    documento.querySelector("parsererror")
  ) {

    throw new Error(
      "Não foi possível interpretar o XML."
    );

  }

  feedGuardarCache(xml);

  return xml;

}


/* =====================================================
   5. LER ELEMENTOS DO XML
===================================================== */

function feedTexto(elemento, nome) {

  if (!elemento) return "";

  const encontrado = elemento.getElementsByTagNameNS(
    "*",
    nome
  )[0];

  return encontrado
    ? encontrado.textContent.trim()
    : "";

}


function feedPrimeiroTexto(elemento, nomes) {

  for (const nome of nomes) {

    const valor = feedTexto(elemento, nome);

    if (valor) return valor;

  }

  return "";

}


function feedLink(elemento) {

  if (!elemento) return "";

  // RSS: <link>https://...</link>

  const linkRSS = feedTexto(elemento, "link");

  if (linkRSS) return linkRSS;


  // Atom: <link href="..."/>

  const links = elemento.getElementsByTagNameNS(
    "*",
    "link"
  );

  for (const link of links) {

    const rel = link.getAttribute("rel");

    const href = link.getAttribute("href");

    if (
      href &&
      (!rel || rel === "alternate")
    ) {

      return href;

    }

  }

  return "";

}


/* =====================================================
   6. IDENTIFICAR IMAGEM DA PUBLICAÇÃO
===================================================== */

function feedImagem(item) {

  if (!item) return "";


  // 1. media:thumbnail

  const thumbnails = item.getElementsByTagNameNS(
    "*",
    "thumbnail"
  );

  for (const thumbnail of thumbnails) {

    const url = feedURLValida(
      thumbnail.getAttribute("url")
    );

    if (url) return url;

  }


  // 2. media:content

  const mediaContents = item.getElementsByTagNameNS(
    "*",
    "content"
  );

  for (const media of mediaContents) {

    const tipo = media.getAttribute("type") || "";

    const medium = media.getAttribute("medium") || "";

    if (
      tipo.startsWith("image/") ||
      medium === "image"
    ) {

      const url = feedURLValida(
        media.getAttribute("url")
      );

      if (url) return url;

    }

  }


  // 3. enclosure

  const enclosures = item.getElementsByTagNameNS(
    "*",
    "enclosure"
  );

  for (const enclosure of enclosures) {

    const tipo = enclosure.getAttribute("type") || "";

    if (tipo.startsWith("image/")) {

      const url = feedURLValida(
        enclosure.getAttribute("url")
      );

      if (url) return url;

    }

  }


  // 4. Imagem dentro da descrição ou conteúdo HTML

  const conteudo = feedPrimeiroTexto(item, [
    "encoded",
    "content",
    "description",
    "summary"
  ]);

  if (conteudo) {

    const documento = new DOMParser().parseFromString(
      conteudo,
      "text/html"
    );

    const imagem = documento.querySelector("img");

    if (imagem) {

      const url = feedURLValida(
        imagem.getAttribute("src")
      );

      if (url) return url;

    }

  }


  return "";

}


/* =====================================================
   7. LIMPAR DESCRIÇÃO HTML
===================================================== */

function feedLimparDescricao(html) {

  if (!html) return "";

  const documento = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  return (
    documento.body.textContent || ""
  )
    .replace(/\s+/g, " ")
    .trim();

}


/* =====================================================
   8. NORMALIZAR URL
===================================================== */

function feedURLValida(valor) {

  try {

    const url = new URL(valor);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {

      return "";

    }

    return url.href;

  } catch {

    return "";

  }

}


/* =====================================================
   9. IDENTIFICAR BLOG
===================================================== */

function feedNomeBlog(item, link) {

  const nome = feedPrimeiroTexto(item, [
    "blog",
    "site",
    "source",
    "creator"
  ]);

  if (nome) return nome;

  if (link) {

    try {

      return new URL(link).hostname
        .replace(/^www\./, "");

    } catch {}

  }

  return "Blog participante";

}


/* =====================================================
   10. CONVERTER DATA
===================================================== */

function feedData(valor) {

  if (!valor) return 0;

  const timestamp = Date.parse(valor);

  return Number.isNaN(timestamp)
    ? 0
    : timestamp;

}


function feedFormatarData(timestamp) {

  if (!timestamp) return "Data desconhecida";

  return new Intl.DateTimeFormat(
    "pt-PT",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  ).format(new Date(timestamp));

}


/* =====================================================
   11. INTERPRETAR RSS E ATOM
===================================================== */

function feedInterpretar(xml) {

  const documento = new DOMParser().parseFromString(
    xml,
    "application/xml"
  );


  if (documento.querySelector("parsererror")) {

    throw new Error(
      "O XML recebido é inválido."
    );

  }


  // RSS 2.0: <item>
  // Atom: <entry>

  const itens = [
    ...documento.getElementsByTagNameNS("*", "item"),
    ...documento.getElementsByTagNameNS("*", "entry")
  ];


  const publicacoes = itens.map(item => {

    const titulo = feedPrimeiroTexto(item, [
      "title"
    ]);


    const link = feedURLValida(
      feedLink(item)
    );


    const dataOriginal = feedPrimeiroTexto(item, [
      "pubDate",
      "published",
      "updated",
      "date"
    ]);


    const autor = feedPrimeiroTexto(item, [
      "author",
      "creator"
    ]);


    const descricaoHTML = feedPrimeiroTexto(item, [
      "encoded",
      "content",
      "description",
      "summary"
    ]);


    const resumo = feedLimparDescricao(
      descricaoHTML
    );


    const blog = feedNomeBlog(
      item,
      link
    );


    const timestamp = feedData(
      dataOriginal
    );


    const imagem = feedImagem(item);


    return {

      titulo: titulo || "Publicação sem título",

      link: link,

      blog: blog,

      autor: autor,

      resumo: resumo,

      imagem: imagem,

      timestamp: timestamp,

      data: feedFormatarData(timestamp)

    };

  });


  // Remover publicações sem link.

  const validas = publicacoes.filter(post => {

    return post.link;

  });


  // Remover duplicados pelo endereço.

  const unicas = new Map();

  validas.forEach(post => {

    if (!unicas.has(post.link)) {

      unicas.set(post.link, post);

    }

  });


  // Mais recentes primeiro.

  return Array.from(unicas.values()).sort(
    (a, b) => b.timestamp - a.timestamp
  );

}


/* =====================================================
   12. CRIAR FILTRO DE BLOGS
===================================================== */

function feedCriarFiltro() {

  const selecionado = feedFiltro.value;

  const blogs = [
    ...new Set(
      FEED_PUBLICACOES.map(post => post.blog)
    )
  ].sort((a, b) => a.localeCompare(
    b,
    "pt-PT",
    { sensitivity: "base" }
  ));


  feedFiltro.innerHTML = "";

  const todos = document.createElement("option");

  todos.value = "";

  todos.textContent = "Todos os blogs";

  feedFiltro.appendChild(todos);


  blogs.forEach(blog => {

    const opcao = document.createElement("option");

    opcao.value = blog;

    opcao.textContent = blog;

    feedFiltro.appendChild(opcao);

  });


  if (blogs.includes(selecionado)) {

    feedFiltro.value = selecionado;

  }

}


/* =====================================================
   13. FILTRAR PUBLICAÇÕES
===================================================== */

function feedFiltrar() {

  const pesquisa = feedPesquisa.value
    .trim()
    .toLocaleLowerCase("pt-PT");

  const blogSelecionado = feedFiltro.value;


  FEED_FILTRADAS = FEED_PUBLICACOES.filter(post => {

    const correspondePesquisa =
      !pesquisa ||
      post.titulo.toLocaleLowerCase("pt-PT").includes(pesquisa) ||
      post.blog.toLocaleLowerCase("pt-PT").includes(pesquisa) ||
      post.resumo.toLocaleLowerCase("pt-PT").includes(pesquisa);

    const correspondeBlog =
      !blogSelecionado ||
      post.blog === blogSelecionado;

    return (
      correspondePesquisa &&
      correspondeBlog
    );

  });


  FEED_PAGINA = 1;

  feedRenderizar();

}


/* =====================================================
   14. CRIAR CARTÃO
===================================================== */

function feedCriarCartao(post) {

  const artigo = document.createElement("article");

  artigo.className = "feed-cartao";


  // CONTEÚDO DO CARTÃO

  const conteudo = document.createElement("div");

  conteudo.className = "feed-cartao-conteudo";


  // METADADOS

  const meta = document.createElement("div");

  meta.className = "feed-cartao-meta";


  const blog = document.createElement("span");

  blog.className = "feed-blog";

  blog.textContent = post.blog;


  const separador = document.createElement("span");

  separador.className = "feed-separador";

  separador.textContent = "•";


  const data = document.createElement("span");

  data.className = "feed-data";

  data.textContent = post.data;


  meta.append(
    blog,
    separador,
    data
  );


  // TÍTULO

  const titulo = document.createElement("a");

  titulo.className = "feed-titulo";

  titulo.href = post.link;

  titulo.target = "_blank";

  titulo.rel = "noopener noreferrer";

  titulo.textContent = post.titulo;


  conteudo.append(
    meta,
    titulo
  );


  // RESUMO

  if (post.resumo) {

    const resumo = document.createElement("p");

    resumo.className = "feed-resumo";

    resumo.textContent =
      post.resumo.length > 240
        ? post.resumo.slice(0, 240).trim() + "…"
        : post.resumo;

    conteudo.appendChild(resumo);

  }


  artigo.appendChild(conteudo);


  // IMAGEM — APENAS SE EXISTIR

  if (post.imagem) {

    const caixaImagem = document.createElement("div");

    caixaImagem.className = "feed-cartao-imagem";


    const imagem = document.createElement("img");

    imagem.src = post.imagem;

    imagem.alt = "";

    imagem.loading = "lazy";

    imagem.decoding = "async";


    // Se a imagem falhar, remover o quadrado.

    imagem.addEventListener("error", () => {

      caixaImagem.remove();

    });


    caixaImagem.appendChild(imagem);

    artigo.appendChild(caixaImagem);

  }


  return artigo;

}


/* =====================================================
   15. RENDERIZAR PUBLICAÇÕES
===================================================== */

function feedRenderizar() {

  feedLista.innerHTML = "";


  const total = FEED_FILTRADAS.length;

  const limite = FEED_PAGINA * FEED_POR_PAGINA;

  const publicacoes = FEED_FILTRADAS.slice(
    0,
    limite
  );


  feedTotal.textContent =
    total + (
      total === 1
        ? " publicação"
        : " publicações"
    );


  if (total === 0) {

    const vazio = document.createElement("div");

    vazio.className = "feed-vazio";

    vazio.textContent =
      "Não foram encontradas publicações.";

    feedLista.appendChild(vazio);

    feedBotaoMais.hidden = true;

    return;

  }


  publicacoes.forEach(post => {

    feedLista.appendChild(
      feedCriarCartao(post)
    );

  });


  feedBotaoMais.hidden =
    limite >= total;

}


/* =====================================================
   16. CARREGAR MAIS
===================================================== */

feedBotaoMais.addEventListener("click", () => {

  FEED_PAGINA++;

  feedRenderizar();

});


/* =====================================================
   17. PESQUISA E FILTRO
===================================================== */

feedPesquisa.addEventListener("input", () => {

  feedFiltrar();

});


feedFiltro.addEventListener("change", () => {

  feedFiltrar();

});


/* =====================================================
   18. ATUALIZAR PUBLICAÇÕES
===================================================== */

async function feedAtualizar(forcar = false) {

  if (FEED_ATUALIZANDO) return;

  FEED_ATUALIZANDO = true;

  feedBotaoAtualizar.disabled = true;

  feedBotaoAtualizar.textContent = "A atualizar...";


  try {

    const xml = await feedBuscarXML();

    FEED_PUBLICACOES = feedInterpretar(xml);


    feedCriarFiltro();

    feedFiltrar();


    feedEstado.textContent =
      "Feed atualizado com sucesso.";


  } catch (erro) {

    console.error(
      "Erro ao atualizar feed:",
      erro
    );


    if (FEED_PUBLICACOES.length === 0) {

      feedLista.innerHTML = `
        <div class="feed-erro">
          Não foi possível carregar as publicações.
          <br><br>
          Verifica a ligação ao feed RSS e as permissões CORS.
        </div>
      `;

      feedTotal.textContent =
        "Não foi possível carregar o feed.";

    } else {

      feedEstado.textContent =
        "Não foi possível atualizar. A mostrar os dados guardados.";

    }

  } finally {

    FEED_ATUALIZANDO = false;

    feedBotaoAtualizar.disabled = false;

    feedBotaoAtualizar.textContent = "↻ Atualizar";

  }

}


/* =====================================================
   19. BOTÃO DE ATUALIZAÇÃO MANUAL
===================================================== */

feedBotaoAtualizar.addEventListener("click", () => {

  feedAtualizar(true);

});


/* =====================================================
   20. INICIALIZAÇÃO
===================================================== */

async function iniciarFeed() {

  const cache = feedObterCache();


  // SEM CACHE: buscar os dados antes de apresentar a lista.

  if (!cache || !cache.xml) {

    feedLista.innerHTML = `
      <div class="feed-loading">
        A carregar publicações...
      </div>
    `;

    await feedAtualizar();

    return;

  }


  // COM CACHE: mostrar imediatamente.

  FEED_PUBLICACOES = feedInterpretar(
    cache.xml
  );

  feedCriarFiltro();

  feedFiltrar();


  // CACHE VÁLIDO: não fazer nova consulta.

  if (feedCacheValido(cache)) {

    console.log(
      "EntreBlogs: feed carregado a partir do cache."
    );

    return;

  }


  // CACHE EXPIRADO: atualizar em segundo plano.

  console.log(
    "EntreBlogs: cache expirado. A atualizar em segundo plano."
  );

  feedAtualizar();

}


/* =====================================================
   21. EXECUTAR
===================================================== */

iniciarFeed();

</script>
