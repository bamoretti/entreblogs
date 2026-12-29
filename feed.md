---
layout: default
title: Feed EntreBlogs
description: Acompanhe as publicações mais recentes dos blogs da comunidade.
permalink: /feed/
---

<div id="entreblogs-feed">

  <div class="feed-controles">
    <input
      type="search"
      id="feed-pesquisa"
      placeholder="Pesquisar publicações..."
      aria-label="Pesquisar publicações"
    >

    <select id="feed-filtro-blog" aria-label="Filtrar por blog">
      <option value="">Todos os blogs</option>
    </select>

    <button id="feed-atualizar" type="button">
      ↻ Atualizar
    </button>
  </div>

  <div class="feed-informacoes">
    <span id="feed-total">Carregando publicações...</span>
  </div>

  <div id="feed-lista"></div>

  <div class="feed-carregar">
    <button id="feed-carregar-mais" type="button" hidden>
      Carregar mais
    </button>
  </div>

  <div id="feed-estado" role="status" aria-live="polite"></div>

</div>


<style>

/* =========================================
1. CONFIGURAÇÕES GERAIS
========================================= */

#entreblogs-feed {
  --eb-azul: var(--cor-azul, #B8DDFF);
  --eb-rosa: var(--cor-rosa, #FCD6E4);
  --eb-amarelo: var(--cor-amarelo, #FFD358);
  --eb-ativa: var(--eb-rosa);

  --eb-texto: #1e1e1e;
  --eb-borda: #222222;
  --eb-fundo: #ffffff;
  --eb-raio: 14px;
  --eb-raio-sm: 10px;

  all: initial;
  display: block !important;
  box-sizing: border-box !important;
  width: 100% !important;
  max-width: 960px !important;
  margin: 0 auto !important;
  padding: 20px 16px 64px !important;
  overflow-x: clip;

  font-family: system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", Roboto, sans-serif !important;

  color: var(--eb-texto) !important;
  line-height: 1.5 !important;
  text-align: left !important;
}

#entreblogs-feed *,
#entreblogs-feed *::before,
#entreblogs-feed *::after {
  box-sizing: border-box !important;
}


/* =========================================
2. HEADER: PESQUISA, FILTRO E ATUALIZAR
========================================= */

#entreblogs-feed .feed-controles {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 210px auto;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin-bottom: 12px;
}

#entreblogs-feed input,
#entreblogs-feed select {
  display: block;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  height: 44px;
  padding: 0 14px;

  border: 1px solid var(--eb-borda);
  border-radius: var(--eb-raio-sm);

  background: var(--eb-fundo);
  color: var(--eb-texto);

  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;

  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

#entreblogs-feed input:hover,
#entreblogs-feed select:hover {
  box-shadow: 0 0 0 3px rgba(184, 221, 255, 0.45);
}

#entreblogs-feed input:focus,
#entreblogs-feed select:focus {
  outline: none;
  border-color: var(--eb-borda);
  box-shadow: 0 0 0 3px var(--eb-azul);
}


/* =========================================
3. INFORMAÇÕES E BOTÕES
========================================= */

#entreblogs-feed .feed-informacoes {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 16px;
  padding-left: 2px;
  font-size: 13px;
}

#entreblogs-feed #feed-total {
  color: #555555;
  font-weight: 500;
}

#entreblogs-feed button {
  cursor: pointer;
  font-family: inherit;
}

#entreblogs-feed #feed-atualizar,
#entreblogs-feed #feed-carregar-mais {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  height: 44px;
  padding: 0 18px;
  white-space: nowrap;

  border: 1px solid var(--eb-borda);
  border-radius: var(--eb-raio-sm);

  background: var(--eb-amarelo);
  color: var(--eb-texto);

  font-size: 13px;
  font-weight: 700;

  transition:
    background-color 0.2s ease,
    transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

#entreblogs-feed #feed-atualizar:hover,
#entreblogs-feed #feed-carregar-mais:hover {
  background: var(--eb-azul);
  transform: translate(-2px, -2px);
  box-shadow: 3px 3px 0 var(--eb-borda);
}

#entreblogs-feed #feed-atualizar:active,
#entreblogs-feed #feed-carregar-mais:active {
  transform: translate(0, 0);
  box-shadow: 0 0 0 var(--eb-borda);
}

#entreblogs-feed button:disabled {
  cursor: wait;
  opacity: 0.65;
  transform: none !important;
  box-shadow: none !important;
}


/* =========================================
4. LISTA DE PUBLICAÇÕES
========================================= */

#entreblogs-feed #feed-lista {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  min-width: 0;
}


/* =========================================
5. CARTÕES
========================================= */

#entreblogs-feed .feed-cartao {
  display: flex;
  align-items: flex-start;
  gap: 18px;

  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 18px;

  border: 1px solid var(--eb-borda);
  border-radius: var(--eb-raio);

  background: var(--eb-fundo);
  color: var(--eb-texto);

  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.22s ease;
}

#entreblogs-feed .feed-cartao:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--eb-rosa);
}

#entreblogs-feed .feed-cartao-conteudo {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  max-width: 100%;
}


/* =========================================
6. METADADOS
========================================= */

#entreblogs-feed .feed-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;

  margin-bottom: 8px;

  font-size: 12px;
  line-height: 1.4;
}


/* =========================================
7. LINK DO BLOG
========================================= */

#entreblogs-feed .feed-blog,
#entreblogs-feed .feed-blog:link,
#entreblogs-feed .feed-blog:visited {
  display: inline;
  padding: 0;
  margin: 0;

  border: none;
  background: transparent !important;

  color: var(--eb-texto) !important;

  font-family: inherit;
  font-size: inherit;
  font-weight: 750;

  text-decoration: underline;
  text-decoration-color: var(--eb-azul);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;

  transition: text-decoration-color 0.18s ease, background-color 0.18s ease;
}

#entreblogs-feed .feed-blog:hover {
  color: var(--eb-texto) !important;
  text-decoration-color: var(--eb-rosa);
}

#entreblogs-feed .feed-separador {
  opacity: 0.45;
}

#entreblogs-feed .feed-data {
  color: #666666;
}


/* =========================================
8. TÍTULOS
========================================= */

#entreblogs-feed .feed-titulo,
#entreblogs-feed .feed-titulo:link,
#entreblogs-feed .feed-titulo:visited,
#entreblogs-feed .feed-titulo:hover,
#entreblogs-feed .feed-titulo:active {
  display: inline;
  width: auto;
  padding: 0 !important;
  margin: 0;

  border: none !important;
  border-radius: 0;

  background: transparent !important;
  background-color: transparent !important;

  box-shadow: none !important;
  text-shadow: none !important;

  color: var(--eb-texto) !important;

  font-family: inherit;
  font-size: 17px;
  font-weight: 750;
  line-height: 1.4;

  text-decoration: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
  word-break: break-word;

  transition: text-decoration-color 0.2s ease;
}

#entreblogs-feed .feed-titulo:hover {
  text-decoration-color: var(--eb-rosa);
}


/* =========================================
9. DESCRIÇÃO
========================================= */

#entreblogs-feed .feed-descricao {
  margin-top: 8px;

  color: #4f4f4f;

  font-size: 13.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  word-break: break-word;
}


/* =========================================
10. IMAGENS (À ESQUERDA)
========================================= */

#entreblogs-feed .feed-cartao-imagem {
  flex: 0 0 124px;
  width: 124px;
  height: 124px;
  overflow: hidden;
  align-self: flex-start;

  border: 1px solid var(--eb-borda);
  border-radius: var(--eb-raio-sm);
  background: #f5f5f5;
}

#entreblogs-feed .feed-cartao-imagem img {
  display: block;
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center;

  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

#entreblogs-feed .feed-cartao:hover .feed-cartao-imagem img {
  transform: scale(1.045);
}


/* =========================================
11. ESTADO DE LEITURA
========================================= */

#entreblogs-feed .feed-estado-leitura {
  display: inline-flex;
  align-items: center;
  gap: 4px;

  margin-left: 2px;
  padding: 2px 8px;

  border: 1px solid var(--eb-borda);
  border-radius: 999px;

  font-size: 10px;
  font-weight: 750;
  line-height: 1.3;

  white-space: nowrap;
  vertical-align: middle;
}

#entreblogs-feed .feed-estado-leitura.novo {
  background: var(--eb-amarelo);
  color: var(--eb-texto);
}

#entreblogs-feed .feed-estado-leitura.visto {
  background: var(--eb-azul);
  color: var(--eb-texto);
}


/* =========================================
12. CARREGAR MAIS
========================================= */

#entreblogs-feed .feed-carregar {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

#entreblogs-feed #feed-carregar-mais[hidden] {
  display: none !important;
}


/* =========================================
13. MENSAGENS
========================================= */

#entreblogs-feed #feed-estado {
  margin-top: 18px;
  color: #666666;
  font-size: 13px;
  text-align: center;
}

#entreblogs-feed .feed-vazio {
  padding: 36px 16px;

  border: 1px dashed var(--eb-borda);
  border-radius: var(--eb-raio);

  color: #666666;
  font-size: 14px;
  text-align: center;
}


/* =========================================
14. RESPONSIVIDADE
========================================= */

@media (max-width: 640px) {

  #entreblogs-feed {
    padding: 12px 0 48px !important;
  }

  #entreblogs-feed .feed-controles {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
  }

  #entreblogs-feed #feed-pesquisa {
    grid-column: 1 / -1;
  }

  #entreblogs-feed #feed-atualizar {
    padding: 0 14px;
  }

  #entreblogs-feed .feed-cartao {
    gap: 12px;
    padding: 14px;
  }

  #entreblogs-feed .feed-cartao:hover,
  #entreblogs-feed #feed-atualizar:hover,
  #entreblogs-feed #feed-carregar-mais:hover {
    transform: none;
    box-shadow: 0 3px 0 var(--eb-rosa);
  }

  #entreblogs-feed #feed-atualizar:hover,
  #entreblogs-feed #feed-carregar-mais:hover {
    box-shadow: 0 2px 0 var(--eb-borda);
  }

  #entreblogs-feed .feed-cartao-imagem {
    flex-basis: 88px;
    width: 88px;
    height: 88px;
  }

  #entreblogs-feed .feed-titulo,
  #entreblogs-feed .feed-titulo:link,
  #entreblogs-feed .feed-titulo:visited,
  #entreblogs-feed .feed-titulo:hover,
  #entreblogs-feed .feed-titulo:active {
    font-size: 15px;
  }

  #entreblogs-feed .feed-meta {
    font-size: 11px;
  }

  #entreblogs-feed .feed-descricao {
    font-size: 12.5px;
  }

}

@media (max-width: 380px) {

  #entreblogs-feed .feed-cartao-imagem {
    flex-basis: 72px;
    width: 72px;
    height: 72px;
  }

  #entreblogs-feed .feed-cartao {
    gap: 10px;
    padding: 12px;
  }

}

</style>


<script>
(function () {

  "use strict";


  /* =========================================
1. CONFIGURAÇÕES
  ========================================= */

  const FEED_URL =
    "https://participantes.coletivoentreblogs.workers.dev/feed.xml";

  const FEED_CACHE_KEY = "entreblogs_feed_cache";
  const FEED_CACHE_TEMPO = 30 * 60 * 1000;

  const FEED_VISUALIZADOS_KEY =
    "entreblogs_posts_visualizados";

  const FEED_POR_PAGINA = 20;
  const FEED_RESUMO_MAX = 360;

  let FEED_PUBLICACOES = [];
  let FEED_FILTRADAS = [];

  let FEED_PAGINA = 1;
  let FEED_ATUALIZANDO = false;

  let FEED_VISUALIZADOS = new Set();


  /* =========================================
2. ELEMENTOS
  ========================================= */

  const elementoPesquisa =
    document.getElementById("feed-pesquisa");

  const elementoFiltro =
    document.getElementById("feed-filtro-blog");

  const elementoTotal =
    document.getElementById("feed-total");

  const elementoLista =
    document.getElementById("feed-lista");

  const elementoAtualizar =
    document.getElementById("feed-atualizar");

  const elementoCarregarMais =
    document.getElementById("feed-carregar-mais");

  const elementoEstado =
    document.getElementById("feed-estado");


  /* =========================================
3. UTILITÁRIOS
  ========================================= */

  function feedTexto(valor) {
    return String(valor || "").trim();
  }


  function feedPrimeiroTexto(elemento, seletores) {

    for (const seletor of seletores) {

      const encontrado = elemento.querySelector(seletor);

      if (encontrado && encontrado.textContent.trim()) {
        return encontrado.textContent.trim();
      }

    }

    return "";
  }


  function feedLink(elemento) {

    const links = elemento.getElementsByTagName("link");

    for (const link of links) {

      const href = link.getAttribute("href");

      if (href && link.getAttribute("rel") !== "self") {
        return href.trim();
      }

      const texto = link.textContent.trim();

      if (texto) {
        return texto;
      }

    }

    return "";
  }


  function feedURLValida(url) {

    if (!url) return false;

    try {

      const endereco = new URL(url);

      return (
        endereco.protocol === "http:" ||
        endereco.protocol === "https:"
      );

    } catch (erro) {
      return false;
    }

  }


  function feedNormalizarURL(url, base) {

    if (!url) return "";

    const limpa = String(url).trim();

    if (!limpa || limpa.startsWith("data:")) {
      return "";
    }

    try {

      const resolvida = base
        ? new URL(limpa, base)
        : new URL(limpa);

      if (
        resolvida.protocol === "http:" ||
        resolvida.protocol === "https:"
      ) {
        return resolvida.href;
      }

    } catch (erro) {
      return "";
    }

    return "";

  }


  /* =========================================
4. IMAGENS
  ========================================= */

  function feedImagem(elemento, linkPublicacao) {

    if (!elemento) return "";

    const seletores = [
      "thumbnail",
      "content",
      "enclosure"
    ];

    for (const nome of seletores) {

      const elementos = Array.from(
        elemento.getElementsByTagName("*")
      ).filter(function (item) {

        return (
          item.localName &&
          item.localName.toLowerCase() === nome
        );

      });

      for (const item of elementos) {

        const urlBruta = item.getAttribute("url");
        const tipo = item.getAttribute("type") || "";
        const medio = item.getAttribute("medium") || "";

        const pareceImagem =
          nome === "thumbnail" ||
          (
            nome === "enclosure" &&
            (
              tipo.startsWith("image/") ||
              /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(urlBruta || "")
            )
          ) ||
          (
            nome === "content" &&
            (
              tipo.startsWith("image/") ||
              medio.toLowerCase() === "image" ||
              /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(urlBruta || "")
            )
          );

        const url = feedNormalizarURL(urlBruta, linkPublicacao);

        if (url && pareceImagem) {
          return url;
        }

      }

    }


    /* Procura imagens dentro do conteúdo HTML */

    const blocosConteudo = Array.from(
      elemento.getElementsByTagName("*")
    ).filter(function (item) {

      const nome = item.localName ? item.localName.toLowerCase() : "";

      return (
        nome === "encoded" ||
        nome === "content" ||
        nome === "description" ||
        nome === "summary"
      );

    });

    for (const bloco of blocosConteudo) {

      const html = bloco.textContent || "";

      if (!html || !html.includes("<img")) {
        continue;
      }

      const documento = new DOMParser().parseFromString(
        html,
        "text/html"
      );

      const imagens = documento.querySelectorAll("img");

      for (const imagem of imagens) {

        const w = parseInt(imagem.getAttribute("width"), 10);
        const h = parseInt(imagem.getAttribute("height"), 10);

        if ((w && w <= 2) || (h && h <= 2)) {
          continue;
        }

        let candidata =
          imagem.getAttribute("src") ||
          imagem.getAttribute("data-src") ||
          imagem.getAttribute("data-lazy-src") ||
          imagem.getAttribute("data-original") ||
          "";

        if (!candidata) {

          const srcset = imagem.getAttribute("srcset") || "";

          if (srcset) {
            candidata = srcset.split(",")[0].trim().split(/\s+/)[0];
          }

        }

        const url = feedNormalizarURL(candidata, linkPublicacao);

        if (url) {
          return url;
        }

      }

    }

    return "";

  }


  /* =========================================
5. LIMPEZA DAS DESCRIÇÕES
  ========================================= */

  function feedLimparDescricao(texto) {

    if (!texto) return "";

    const documento = new DOMParser().parseFromString(
      texto,
      "text/html"
    );

    documento.querySelectorAll(
      "script, style, iframe, noscript"
    ).forEach(function (item) {
      item.remove();
    });

    let resultado = documento.body.textContent || "";

    resultado = resultado
      .replace(/\s+/g, " ")
      .trim();

    if (resultado.length > FEED_RESUMO_MAX) {
      resultado = resultado.substring(0, FEED_RESUMO_MAX - 3) + "...";
    }

    return resultado;

  }


  /* =========================================
6. NOME E LINK DO BLOG
  ========================================= */

  function feedNomeBlog(item, linkPublicacao) {

    let nome = "";
    let linkBlog = "";

    const origem = item.querySelector("source");

    if (origem) {

      nome = origem.textContent.trim();

      linkBlog =
        origem.getAttribute("url") ||
        "";

    }

    if (!feedURLValida(linkBlog) && linkPublicacao) {

      try {
        linkBlog = new URL(linkPublicacao).origin;
      } catch (erro) {
        linkBlog = "";
      }

    }

    if (!nome && linkBlog) {

      try {
        nome = new URL(linkBlog).hostname
          .replace(/^www\./, "");
      } catch (erro) {
        nome = "";
      }

    }

    if (!nome && linkPublicacao) {

      try {
        nome = new URL(linkPublicacao).hostname
          .replace(/^www\./, "");
      } catch (erro) {
        nome = "Blog";
      }

    }

    return {
      nome: nome || "Blog",
      link: feedURLValida(linkBlog) ? linkBlog : ""
    };

  }


  /* =========================================
7. DATA
  ========================================= */

  function feedData(item) {

    const data = feedPrimeiroTexto(item, [
      "pubDate",
      "published",
      "updated",
      "date",
      "dc\\:date"
    ]);

    if (!data) return null;

    const resultado = new Date(data);

    if (isNaN(resultado.getTime())) {
      return null;
    }

    return resultado;

  }


  function feedFormatarData(data) {

    if (!data) return "";

    return new Intl.DateTimeFormat("pt-PT", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(data);

  }


  /* =========================================
8. INTERPRETAÇÃO DO RSS / ATOM
  ========================================= */

  function feedInterpretar(xml) {

    const documento = new DOMParser().parseFromString(
      xml,
      "text/xml"
    );

    const erro = documento.querySelector("parsererror");

    if (erro) {
      throw new Error(
        "Não foi possível interpretar o XML do feed."
      );
    }

    const itens = Array.from(
      documento.getElementsByTagName("*")
    ).filter(function (elemento) {

      const nome = elemento.localName.toLowerCase();

      return nome === "item" || nome === "entry";

    });

    const publicacoes = itens.map(function (item) {

      const titulo = feedPrimeiroTexto(item, [
        "title"
      ]);

      const link = feedLink(item);

      const descricaoOriginal = feedPrimeiroTexto(item, [
        "content\\:encoded",
        "encoded",
        "content",
        "description",
        "summary"
      ]);

      const descricao = feedLimparDescricao(
        descricaoOriginal
      );

      const data = feedData(item);

      const origemBlog = feedNomeBlog(item, link);

      const imagem = feedImagem(item, link);

      return {
        titulo: titulo || "Publicação sem título",
        link: link,
        descricao: descricao,
        data: data,
        blog: origemBlog.nome,
        blogLink: origemBlog.link,
        imagem: imagem
      };

    }).filter(function (post) {

      return (
        post.link &&
        feedURLValida(post.link)
      );

    });

    publicacoes.sort(function (a, b) {

      const dataA = a.data ? a.data.getTime() : 0;
      const dataB = b.data ? b.data.getTime() : 0;

      return dataB - dataA;

    });

    const links = new Set();

    return publicacoes.filter(function (post) {

      if (links.has(post.link)) {
        return false;
      }

      links.add(post.link);

      return true;

    });

  }


  /* =========================================
9. PUBLICAÇÕES VISUALIZADAS
  ========================================= */

  function feedCarregarVisualizados() {

    try {

      const dados = JSON.parse(
        localStorage.getItem(FEED_VISUALIZADOS_KEY) || "[]"
      );

      FEED_VISUALIZADOS = new Set(dados);

    } catch (erro) {

      console.warn(
        "Feed: não foi possível carregar as publicações visualizadas.",
        erro
      );

      FEED_VISUALIZADOS = new Set();

    }

  }


  function feedGuardarVisualizados() {

    try {

      localStorage.setItem(
        FEED_VISUALIZADOS_KEY,
        JSON.stringify([...FEED_VISUALIZADOS])
      );

    } catch (erro) {

      console.warn(
        "Feed: não foi possível guardar as publicações visualizadas.",
        erro
      );

    }

  }


  function feedMarcarComoVisto(link) {

    if (!link || FEED_VISUALIZADOS.has(link)) {
      return;
    }

    FEED_VISUALIZADOS.add(link);

    feedGuardarVisualizados();

  }


  /* =========================================
10. FILTRO DE BLOGS
  ========================================= */

  function feedCriarFiltro() {

    const blogs = [...new Set(
      FEED_PUBLICACOES.map(function (post) {
        return post.blog;
      })
    )].sort(function (a, b) {

      return a.localeCompare(b, "pt");

    });

    const valorAtual = elementoFiltro.value;

    elementoFiltro.innerHTML = "";

    const opcaoTodos = document.createElement("option");

    opcaoTodos.value = "";
    opcaoTodos.textContent = "Todos os blogs";

    elementoFiltro.appendChild(opcaoTodos);

    blogs.forEach(function (blog) {

      const opcao = document.createElement("option");

      opcao.value = blog;
      opcao.textContent = blog;

      elementoFiltro.appendChild(opcao);

    });

    if (blogs.includes(valorAtual)) {
      elementoFiltro.value = valorAtual;
    }

  }


  /* =========================================
11. FILTRAR PUBLICAÇÕES
  ========================================= */

  function feedFiltrar() {

    const pesquisa = feedTexto(
      elementoPesquisa.value
    ).toLowerCase();

    const blogSelecionado = elementoFiltro.value;

    FEED_FILTRADAS = FEED_PUBLICACOES.filter(
      function (post) {

        const correspondePesquisa =
          !pesquisa ||
          post.titulo.toLowerCase().includes(pesquisa) ||
          post.blog.toLowerCase().includes(pesquisa) ||
          post.descricao.toLowerCase().includes(pesquisa);

        const correspondeBlog =
          !blogSelecionado ||
          post.blog === blogSelecionado;

        return (
          correspondePesquisa &&
          correspondeBlog
        );

      }
    );

    FEED_PAGINA = 1;

    feedRenderizar();

  }


  /* =========================================
12. CRIAR CARTÃO (IMAGEM À ESQUERDA)
  ========================================= */

  function feedCriarCartao(post) {

    const cartao = document.createElement("article");

    cartao.className = "feed-cartao";


    /* Imagem à esquerda (apenas se existir) */

    if (post.imagem) {

      const imagemContainer = document.createElement("div");

      imagemContainer.className = "feed-cartao-imagem";

      const imagem = document.createElement("img");

      imagem.src = post.imagem;
      imagem.alt = "";
      imagem.loading = "lazy";
      imagem.decoding = "async";
      imagem.referrerPolicy = "no-referrer";

      imagem.addEventListener("error", function () {
        imagemContainer.remove();
      });

      imagemContainer.appendChild(imagem);

      cartao.appendChild(imagemContainer);

    }


    /* Conteúdo */

    const conteudo = document.createElement("div");

    conteudo.className = "feed-cartao-conteudo";


    /* Metadados */

    const meta = document.createElement("div");

    meta.className = "feed-meta";


    /* Link para o blog */

    const nomeBlog = document.createElement("a");

    nomeBlog.className = "feed-blog";
    nomeBlog.textContent = post.blog;

    if (post.blogLink) {
      nomeBlog.href = post.blogLink;
      nomeBlog.target = "_blank";
      nomeBlog.rel = "noopener noreferrer";
    } else {
      nomeBlog.removeAttribute("href");
    }

    const separador = document.createElement("span");

    separador.className = "feed-separador";
    separador.textContent = "·";

    const data = document.createElement("span");

    data.className = "feed-data";
    data.textContent = feedFormatarData(post.data);


    /* Estado de leitura */

    const estadoLeitura = document.createElement("span");

    estadoLeitura.className = "feed-estado-leitura";

    function atualizarEstado() {

      if (FEED_VISUALIZADOS.has(post.link)) {

        estadoLeitura.className =
          "feed-estado-leitura visto";

        estadoLeitura.textContent = "✓ VISTO";

        estadoLeitura.setAttribute(
          "aria-label",
          "Publicação já visualizada"
        );

      } else {

        estadoLeitura.className =
          "feed-estado-leitura novo";

        estadoLeitura.textContent = "✦ NOVO";

        estadoLeitura.setAttribute(
          "aria-label",
          "Publicação ainda não visualizada"
        );

      }

    }

    atualizarEstado();

    meta.appendChild(nomeBlog);

    if (post.data) {
      meta.appendChild(separador);
      meta.appendChild(data);
    }

    meta.appendChild(estadoLeitura);


    /* Título */

    const titulo = document.createElement("a");

    titulo.className = "feed-titulo";
    titulo.href = post.link;
    titulo.target = "_blank";
    titulo.rel = "noopener noreferrer";
    titulo.textContent = post.titulo;

    titulo.addEventListener("click", function () {
      feedMarcarComoVisto(post.link);
      atualizarEstado();
    });

    conteudo.appendChild(meta);
    conteudo.appendChild(titulo);


    /* Descrição */

    if (post.descricao) {

      const descricao = document.createElement("div");

      descricao.className = "feed-descricao";
      descricao.textContent = post.descricao;

      conteudo.appendChild(descricao);

    }

    cartao.appendChild(conteudo);

    return cartao;

  }


  /* =========================================
13. RENDERIZAR PUBLICAÇÕES
  ========================================= */

  function feedRenderizar() {

    elementoLista.innerHTML = "";

    const quantidadeTotal = FEED_FILTRADAS.length;

    const limite = FEED_PAGINA * FEED_POR_PAGINA;

    const publicacoesVisiveis = FEED_FILTRADAS.slice(
      0,
      limite
    );

    elementoTotal.textContent =
      quantidadeTotal +
      (
        quantidadeTotal === 1
          ? " publicação"
          : " publicações"
      );

    if (quantidadeTotal === 0) {

      const vazio = document.createElement("div");

      vazio.className = "feed-vazio";
      vazio.textContent = "Nenhuma publicação encontrada.";

      elementoLista.appendChild(vazio);

      elementoCarregarMais.hidden = true;

      return;

    }

    publicacoesVisiveis.forEach(function (post) {

      elementoLista.appendChild(
        feedCriarCartao(post)
      );

    });

    elementoCarregarMais.hidden =
      limite >= quantidadeTotal;

  }


  /* =========================================
14. CACHE
  ========================================= */

  function feedLerCache() {

    try {

      const dados = localStorage.getItem(FEED_CACHE_KEY);

      if (!dados) return null;

      const cache = JSON.parse(dados);

      if (
        !cache ||
        !Array.isArray(cache.publicacoes) ||
        !cache.data
      ) {
        return null;
      }

      return cache;

    } catch (erro) {

      console.warn("Feed: erro ao ler o cache.", erro);

      return null;

    }

  }


  function feedGuardarCache(publicacoes) {

    try {

      const cache = {
        data: Date.now(),

        publicacoes: publicacoes.map(function (post) {

          return {
            titulo: post.titulo,
            link: post.link,
            descricao: post.descricao,
            data: post.data
              ? post.data.toISOString()
              : null,
            blog: post.blog,
            blogLink: post.blogLink || "",
            imagem: post.imagem
          };

        })

      };

      localStorage.setItem(
        FEED_CACHE_KEY,
        JSON.stringify(cache)
      );

    } catch (erro) {

      console.warn("Feed: erro ao guardar o cache.", erro);

    }

  }


  function feedRestaurarCache(cache) {

    FEED_PUBLICACOES = cache.publicacoes.map(
      function (post) {

        return {
          titulo: post.titulo,
          link: post.link,
          descricao: post.descricao,
          data: post.data
            ? new Date(post.data)
            : null,
          blog: post.blog,
          blogLink: post.blogLink || "",
          imagem: post.imagem || ""
        };

      }
    );

    feedCriarFiltro();
    feedFiltrar();

  }


  /* =========================================
15. BUSCAR FEED
  ========================================= */

  async function feedBuscar() {

    const resposta = await fetch(FEED_URL, {
      method: "GET",
      cache: "no-store"
    });

    if (!resposta.ok) {

      throw new Error(
        "Não foi possível carregar o feed. Código: " +
        resposta.status
      );

    }

    const xml = await resposta.text();

    if (!xml || !xml.trim()) {
      throw new Error("O feed recebido está vazio.");
    }

    return feedInterpretar(xml);

  }


  /* =========================================
16. ATUALIZAR FEED
  ========================================= */

  async function feedAtualizar(forcar) {

    if (FEED_ATUALIZANDO) {
      return;
    }

    FEED_ATUALIZANDO = true;

    elementoAtualizar.disabled = true;
    elementoAtualizar.textContent = "↻ Atualizando...";

    try {

      const publicacoes = await feedBuscar();

      FEED_PUBLICACOES = publicacoes;

      feedGuardarCache(publicacoes);
      feedCriarFiltro();
      feedFiltrar();

      elementoEstado.textContent =
        "Feed atualizado com sucesso.";

    } catch (erro) {

      console.error("Erro ao atualizar o feed:", erro);

      if (FEED_PUBLICACOES.length === 0) {

        elementoLista.innerHTML = "";

        const mensagem = document.createElement("div");

        mensagem.className = "feed-vazio";

        mensagem.textContent =
          "Não foi possível carregar as publicações. " +
          "Tente novamente mais tarde.";

        elementoLista.appendChild(mensagem);

        elementoTotal.textContent =
          "Erro ao carregar o feed";

      }

      elementoEstado.textContent =
        "Não foi possível atualizar o feed. " +
        "A tentar utilizar as publicações guardadas.";

    } finally {

      FEED_ATUALIZANDO = false;

      elementoAtualizar.disabled = false;
      elementoAtualizar.textContent = "↻ Atualizar";

    }

  }


  /* =========================================
17. INICIALIZAÇÃO
  ========================================= */

  async function iniciarFeed() {

    elementoEstado.textContent =
      "A carregar publicações...";

    const cache = feedLerCache();

    if (cache) {

      feedRestaurarCache(cache);

      const cacheExpirado =
        Date.now() - cache.data > FEED_CACHE_TEMPO;

      if (cacheExpirado) {

        elementoEstado.textContent =
          "A atualizar publicações...";

        feedAtualizar(true);

      } else {

        elementoEstado.textContent =
          "Publicações carregadas.";

      }

    } else {

      await feedAtualizar(true);

    }

  }


  /* =========================================
18. EVENTOS
  ========================================= */

  elementoPesquisa.addEventListener(
    "input",
    feedFiltrar
  );

  elementoFiltro.addEventListener(
    "change",
    feedFiltrar
  );

  elementoAtualizar.addEventListener(
    "click",
    function () {
      feedAtualizar(true);
    }
  );

  elementoCarregarMais.addEventListener(
    "click",
    function () {
      FEED_PAGINA++;
      feedRenderizar();
    }
  );


  /* =========================================
19. INICIAR
  ========================================= */

  feedCarregarVisualizados();
  iniciarFeed();

})();
</script>


Se você quiser acompanhar todos os blogs de uma vez disponibilizamos o feed global do ENTREBLOGS onde você pode adicionar todos os blogs no seu leitor de RSS.  

Divirta-se!

<div class="rss-box">
  <p></p>
    <b>https://participantes.coletivoentreblogs.workers.dev/feed.xml</b>
  <small><p>Importe no seu leitor de RSS favorito.</p>
  <p>Não sabe o que é um feed? <a href="https://aboutfeeds-com.translate.goog/?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt-BR&_x_tr_pto=wapp%20Traduzido%20para%20o%20portugu%C3%AAs">Descubra aqui.</a></p></small>
</div>