
---
layout: default
title: Feed EntreBlogs
description: Acompanhe as publicações mais recentes dos blogs da comunidade.
permalink: /feed/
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
   CABEÇALHO
===================================================== */

#entreblogs-feed .feed-cabecalho {
  margin-bottom: 30px;
}

#entreblogs-feed .feed-cabecalho h1 {
  margin: 0 0 8px;
  color: var(--eb-texto);
  font-size: 2rem;
  font-weight: 750;
  line-height: 1.2;
}

#entreblogs-feed .feed-cabecalho p {
  margin: 0;
  color: var(--eb-texto);
  opacity: .7;
  font-size: .95rem;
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

  transition:
    background .2s ease,
    box-shadow .2s ease;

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

  padding: 18px 20px;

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

  #entreblogs-feed .feed-cabecalho h1 {
    font-size: 1.7rem;
  }

  #entreblogs-feed .feed-controles {
    grid-template-columns: 1fr;
  }

  #entreblogs-feed .feed-cartao {
    padding: 15px;
  }

  #entreblogs-feed .feed-informacoes {
    align-items: flex-start;
  }

}

</style>
