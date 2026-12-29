---
layout: default
title: Timeline
permalink: /feed/
---


---
layout: default
title: Feed EntreBlogs
description: Acompanhe as publicações mais recentes dos blogs da comunidade.
---

<div id="entreblogs-feed">

  <header class="feed-cabecalho">
    <h1>Feed EntreBlogs</h1>
    <p>
      As últimas publicações da nossa comunidade, reunidas num só lugar.
    </p>
  </header>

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

  <div class="feed-informacoes">
    <span id="feed-total">A carregar publicações...</span>

    <button id="feed-atualizar" type="button">
      ↻ Atualizar
    </button>
  </div>

  <div id="feed-lista">

    <div class="feed-loading">
      A carregar publicações...
    </div>

  </div>

  <div class="feed-paginacao">
    <button id="feed-carregar-mais" type="button" hidden>
      Carregar mais publicações
    </button>
  </div>

  <div id="feed-estado" aria-live="polite"></div>

</div>


<style>

/* =====================================================
   CONFIGURAÇÕES GERAIS
===================================================== */

#entreblogs-feed {
  width: 100%;
  color: inherit;
}

#entreblogs-feed * {
  box-sizing: border-box;
}


/* =====================================================
   CABEÇALHO
===================================================== */

.feed-cabecalho {
  margin-bottom: 30px;
}

.feed-cabecalho h1 {
  margin-bottom: 8px;
}

.feed-cabecalho p {
  margin: 0;
  opacity: .7;
  font-size: .95rem;
}


/* =====================================================
   PESQUISA E FILTROS
===================================================== */

.feed-controles {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 12px;
  margin-bottom: 18px;
}

.feed-controles input,
.feed-controles select {
  width: 100%;
  min-width: 0;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  color: #332018;
  font: inherit;
  font-size: .9rem;
}

.feed-controles input:focus,
.feed-controles select:focus {
  outline: none;
  border-color: var(--cor-moldura, #b99b6b);
  box-shadow: 0 0 0 3px rgba(185,155,107,.15);
}


/* =====================================================
   INFORMAÇÕES E ATUALIZAÇÃO
===================================================== */

.feed-informacoes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--cor-moldura, #b99b6b);
  font-size: .8rem;
  opacity: .75;
}

#feed-atualizar {
  padding: 6px 11px;
  border: 1px solid var(--cor-moldura, #b99b6b);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: background .2s ease;
}

#feed-atualizar:hover {
  background: rgba(185,155,107,.12);
}


/* =====================================================
   LISTA DE PUBLICAÇÕES
===================================================== */

#feed-lista {
  display: flex;
  flex-direction: column;
  gap: 12px;
}


/* =====================================================
   CARTÕES
===================================================== */

.feed-cartao {
  padding: 17px 19px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background: #fff;
  color: #332018;
  transition:
    transform .2s ease,
    border-color .2s ease,
    box-shadow .2s ease;
}

.feed-cartao:hover {
  transform: translateY(-2px);
  border-color: var(--cor-moldura, #b99b6b);
  box-shadow: 0 5px 16px rgba(0,0,0,.08);
}


/* =====================================================
   BLOG E DATA
===================================================== */

.feed-cartao-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
  font-size: .76rem;
}

.feed-blog {
  font-weight: 700;
  color: #8d7047;
  text-decoration: none;
}

.feed-blog:hover {
  text-decoration: underline;
}

.feed-data {
  opacity: .6;
}

.feed-separador {
  opacity: .4;
}


/* =====================================================
   TÍTULO DA PUBLICAÇÃO
===================================================== */

.feed-titulo {
  display: block;
  margin: 0;
  color: #332018;
  font-size: 1.05rem;
  font-weight: 650;
  line-height: 1.45;
  text-decoration: none;
}

.feed-titulo:hover {
  color: #947447;
}


/* =====================================================
   RESUMO
===================================================== */

.feed-resumo {
  margin: 9px 0 0;
  color: #5f5148;
  font-size: .87rem;
  line-height: 1.6;
  opacity: .85;
}


/* =====================================================
   CARREGAMENTO E MENSAGENS
===================================================== */

.feed-loading,
.feed-vazio,
.feed-erro {
  padding: 25px 15px;
  border: 1px dashed var(--cor-moldura, #b99b6b);
  border-radius: 10px;
  text-align: center;
  font-size: .9rem;
  opacity: .7;
}

.feed-erro {
  color: #a33;
  border-color: #c88;
}


/* =====================================================
   PAGINAÇÃO
===================================================== */

.feed-paginacao {
  display: flex;
  justify-content: center;
  margin: 25px 0;
}

#feed-carregar-mais {
  padding: 11px 20px;
  border: 1px solid var(--cor-moldura, #b99b6b);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: background .2s ease;
}

#feed-carregar-mais:hover {
  background: rgba(185,155,107,.12);
}


/* =====================================================
   RESPONSIVO
===================================================== */

@media (max-width: 600px) {

  .feed-controles {
    grid-template-columns: 1fr;
  }

  .feed-cartao {
    padding: 15px;
  }

  .feed-informacoes {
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
   6. LIMPAR DESCRIÇÃO HTML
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
   7. NORMALIZAR URL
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
   8. IDENTIFICAR BLOG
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
   9. CONVERTER DATA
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
   10. INTERPRETAR RSS E ATOM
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


    return {

      titulo: titulo || "Publicação sem título",

      link: link,

      blog: blog,

      autor: autor,

      resumo: resumo,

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
   11. CRIAR FILTRO DE BLOGS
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
   12. FILTRAR PUBLICAÇÕES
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
   13. CRIAR CARTÃO
===================================================== */

function feedCriarCartao(post) {

  const artigo = document.createElement("article");

  artigo.className = "feed-cartao";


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


  artigo.append(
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

    artigo.appendChild(resumo);

  }


  return artigo;

}


/* =====================================================
   14. RENDERIZAR PUBLICAÇÕES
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
   15. CARREGAR MAIS
===================================================== */

feedBotaoMais.addEventListener("click", () => {

  FEED_PAGINA++;

  feedRenderizar();

});


/* =====================================================
   16. PESQUISA E FILTRO
===================================================== */

feedPesquisa.addEventListener("input", () => {

  feedFiltrar();

});


feedFiltro.addEventListener("change", () => {

  feedFiltrar();

});


/* =====================================================
   17. ATUALIZAR PUBLICAÇÕES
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
   18. BOTÃO DE ATUALIZAÇÃO MANUAL
===================================================== */

feedBotaoAtualizar.addEventListener("click", () => {

  feedAtualizar(true);

});


/* =====================================================
   19. INICIALIZAÇÃO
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
   20. EXECUTAR
===================================================== */

iniciarFeed();

</script>
