---
layout: default
title: Temas & Tags
description: Temas que já passaram pela blogagem.
---

<div id="entreblogs-lista">
  <div class="entreblogs-loading">
    A carregar temas...
  </div>
</div>

<!-- POPUP -->
<div id="entreblogs-popup" class="entreblogs-popup" aria-hidden="true">

  <div class="entreblogs-popup-fundo"></div>

  <div
    class="entreblogs-popup-conteudo"
    role="dialog"
    aria-modal="true"
    aria-labelledby="entreblogs-popup-titulo"
  >

    <button
      class="entreblogs-popup-fechar"
      type="button"
      aria-label="Fechar"
    >
      ×
    </button>

    <div
      id="entreblogs-popup-codigo"
      class="entreblogs-popup-codigo"
    ></div>

    <h2 id="entreblogs-popup-titulo"></h2>

    <div
      id="entreblogs-popup-descricao"
      class="entreblogs-popup-descricao"
    ></div>

    <div class="entreblogs-popup-separador"></div>

    <h3>Publicações da comunidade</h3>

    <ul
      id="entreblogs-popup-posts"
      class="entreblogs-popup-posts"
    ></ul>

  </div>
</div>


<style>
/* =====================================================
   ESTRUTURA GERAL
===================================================== */

#entreblogs-lista {
  width: 100%;
}

.entreblogs-secao {
  width: 100%;
  margin-bottom: 30px;
}


/* =====================================================
   TÍTULOS DAS SECÇÕES
===================================================== */

.entreblogs-secao-titulo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 25px 0 15px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--cor-moldura, #b99b6b);
  text-align: left;
  font-size: 1.3rem;
}

.entreblogs-secao-subtitulo {
  display: block;
  margin-top: 4px;
  font-size: .75rem;
  font-weight: normal;
  opacity: .6;
}


/* =====================================================
   DIVISOR ENTRE TEMAS E TAGS
===================================================== */

.entreblogs-divisor {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 40px 0;
  color: var(--cor-moldura, #b99b6b);
  font-size: 1.3rem;
}

.entreblogs-divisor::before,
.entreblogs-divisor::after {
  content: "";
  flex: 1;
  border-top: 1px solid var(--cor-moldura, #b99b6b);
  opacity: .6;
}


/* =====================================================
   CARTÕES
===================================================== */

.entreblogs-tema {
  position: relative;
  width: 100%;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  transition:
    transform .2s ease,
    border-color .2s ease,
    box-shadow .2s ease;
}

.entreblogs-tema:hover {
  transform: translateY(-3px);
  border-color: var(--cor-moldura, #b99b6b);
  box-shadow: 0 5px 16px rgba(0,0,0,.10);
}

.entreblogs-tema-botao {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.entreblogs-tema-data {
  font-size: .85rem;
  white-space: nowrap;
  opacity: .65;
}

.entreblogs-tema-nome {
  font-size: 1rem;
  font-weight: 600;
}

.entreblogs-tema-codigo {
  font-size: .85rem;
  opacity: .55;
  white-space: nowrap;
}


/* =====================================================
   TEMAS DO MÊS ATUAL
===================================================== */

.entreblogs-tema-atual {
  border: 2px solid var(--cor-moldura, #b99b6b);
  background: color-mix(
    in srgb,
    var(--cor-moldura, #b99b6b) 10%,
    white
  );
}

.entreblogs-tema-atual .entreblogs-tema-nome::after {
  content: "TEMA ATUAL";
  display: inline-block;
  margin-left: 10px;
  padding: 3px 7px;
  border-radius: 5px;
  background: var(--cor-moldura, #b99b6b);
  color: white;
  font-size: .6rem;
  vertical-align: middle;
  letter-spacing: .04em;
}


/* =====================================================
   SECÇÃO DE TAGS
===================================================== */

.entreblogs-tags {
  padding: 20px;
  border: 1px dashed var(--cor-moldura, #b99b6b);
  border-radius: 12px;
  background: rgba(0,0,0,.025);
}

.entreblogs-tags .entreblogs-secao-titulo {
  margin-top: 5px;
}

.entreblogs-tag {
  border-style: dashed;
  background: rgba(255,255,255,.8);
}

.entreblogs-tag .entreblogs-tema-nome::before {
  content: "TAG";
  display: inline-block;
  margin-right: 8px;
  padding: 3px 7px;
  border-radius: 4px;
  background: rgba(0,0,0,.08);
  font-size: .65rem;
  letter-spacing: .05em;
}


/* =====================================================
   DESTAQUE DE ÂNCORA
===================================================== */

.entreblogs-tema-destaque {
  animation: entreblogs-destaque 1.5s ease;
}

@keyframes entreblogs-destaque {
  0%, 100% {
    box-shadow: 0 0 0 rgba(0,0,0,0);
  }

  30% {
    box-shadow: 0 0 0 5px color-mix(
      in srgb,
      var(--cor-moldura, #b99b6b) 35%,
      transparent
    );
  }
}


/* =====================================================
   POPUP
===================================================== */

.entreblogs-popup {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.entreblogs-popup.aberto {
  display: flex;
}

.entreblogs-popup-fundo {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,.65);
  backdrop-filter: blur(3px);
}

.entreblogs-popup-conteudo {
  position: relative;
  z-index: 1;
  width: min(650px, 100%);
  max-height: 85vh;
  overflow-y: auto;
  padding: 30px;
  border: 2px solid var(--cor-moldura, #b99b6b);
  border-radius: 14px;
  background: #fff;
  color: #332018;
  text-align: left;
  box-shadow: 0 20px 60px rgba(0,0,0,.3);
  animation: entreblogs-entrada .25s ease;
}

@keyframes entreblogs-entrada {
  from {
    opacity: 0;
    transform: translateY(15px) scale(.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.entreblogs-popup-fechar {
  position: absolute;
  top: 10px;
  right: 15px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 2rem;
  cursor: pointer;
  opacity: .6;
}

.entreblogs-popup-fechar:hover {
  opacity: 1;
  transform: scale(1.15);
}

.entreblogs-popup-codigo {
  margin-bottom: 5px;
  font-size: .85rem;
  opacity: .6;
}

.entreblogs-popup-conteudo h2 {
  margin: 0 35px 18px 0;
  font-size: 1.5rem;
}

.entreblogs-popup-descricao {
  padding: 18px;
  border-radius: 8px;
  background: rgba(0,0,0,.04);
  font-size: .9rem;
  line-height: 1.7;
  font-style: italic;
  white-space: pre-line;
}

.entreblogs-popup-separador {
  margin: 25px 0 15px;
  border-top: 1px solid #ddd;
}

.entreblogs-popup-conteudo h3 {
  margin-bottom: 12px;
  font-size: 1rem;
}

.entreblogs-popup-posts {
  margin: 0;
  padding-left: 20px;
}

.entreblogs-popup-posts li {
  margin: 10px 0;
  line-height: 1.5;
}

.entreblogs-popup-posts a {
  color: inherit;
  text-decoration: none;
  border-bottom: 1px dotted var(--cor-moldura, #b99b6b);
}

.entreblogs-popup-posts a:hover {
  border-bottom-style: solid;
}

.entreblogs-popup-vazio {
  opacity: .6;
  font-style: italic;
  list-style: none;
}


/* =====================================================
   CARREGAMENTO
===================================================== */

.entreblogs-loading {
  padding: 15px;
  opacity: .7;
  font-style: italic;
}


/* =====================================================
   RESPONSIVO
===================================================== */

@media (max-width: 500px) {

  .entreblogs-tema-botao {
    grid-template-columns: 1fr auto;
    gap: 5px 10px;
  }

  .entreblogs-tema-data {
    grid-column: 1;
    grid-row: 1;
  }

  .entreblogs-tema-nome {
    grid-column: 1;
    grid-row: 2;
  }

  .entreblogs-tema-codigo {
    grid-column: 2;
    grid-row: 1 / 3;
  }

  .entreblogs-popup-conteudo {
    padding: 24px 18px;
  }

  .entreblogs-tags {
    padding: 12px;
  }

}
</style>
<script>

/* =====================================================
   ENTREBLOGS — TEMAS E TAGS
   Cache local com atualização em segundo plano
===================================================== */


/* =====================================================
   1. CONFIGURAÇÕES
===================================================== */

const URL_DADOS =
  "https://temas.coletivoentreblogs.workers.dev/dados.json";

const URL_DESCRICOES =
  "https://temas.coletivoentreblogs.workers.dev/descricoes.json";

// Tempo de validade do cache: 30 minutos
const CACHE_TIME = 1000 * 60 * 30;

let TEMAS = [];
let TAGS = [];

let GRUPOS = new Map();


/* =====================================================
   2. CACHE
===================================================== */

function getCache(url) {

  try {

    const cache = localStorage.getItem(url);

    if (!cache) return null;

    return JSON.parse(cache);

  } catch {

    return null;

  }

}


function cacheValido(cache) {

  if (!cache || !cache.time || cache.data === undefined) {
    return false;
  }

  return Date.now() - cache.time < CACHE_TIME;

}


function setCache(url, data) {

  try {

    localStorage.setItem(
      url,
      JSON.stringify({
        time: Date.now(),
        data: data
      })
    );

  } catch (erro) {

    console.warn("Erro ao guardar cache:", erro);

  }

}


/* =====================================================
   3. BUSCAR JSON
===================================================== */

async function buscarJSON(url) {

  const resposta = await fetch(url, {
    method: "GET",
    cache: "no-store"
  });

  if (!resposta.ok) {

    throw new Error(
      "Erro HTTP " + resposta.status + ": " + url
    );

  }

  const texto = await resposta.text();

  let dados;

  try {

    dados = JSON.parse(texto);

  } catch {

    throw new Error(
      "O ficheiro não devolveu JSON válido: " + url
    );

  }

  return dados;

}


/* =====================================================
   4. EXTRAIR LISTAS
===================================================== */

function obterLista(json) {

  if (Array.isArray(json)) {
    return json;
  }

  if (Array.isArray(json.dados)) {
    return json.dados;
  }

  if (Array.isArray(json.posts)) {
    return json.posts;
  }

  if (Array.isArray(json.temas)) {
    return json.temas;
  }

  // Também aceita um único registo como objeto.
  if (
    json &&
    typeof json === "object" &&
    (
      json.codigo ||
      json.CÓDIGO ||
      json["CÓDIGO"] ||
      json.tema ||
      json["TEMA PRINCIPAL"]
    )
  ) {
    return [json];
  }

  return [];

}


/* =====================================================
   5. NORMALIZAÇÃO
===================================================== */

function normalizarCodigo(codigo) {

  let valor = String(codigo || "").trim();

  if (!valor) return "";

  valor = valor.replace(/^#?/, "#");

  return valor.toUpperCase();

}


function normalizarTexto(texto) {

  return String(texto || "").trim();

}


/* =====================================================
   6. CONVERSÃO DE DATAS
===================================================== */

function converterData(valor) {

  if (!valor) return 0;

  const texto = String(valor).trim();

  const partes = texto.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/
  );

  if (partes) {

    const dia = Number(partes[1]);
    const mes = Number(partes[2]) - 1;
    const ano = Number(partes[3]);

    const hora = Number(partes[4] || 0);
    const minuto = Number(partes[5] || 0);
    const segundo = Number(partes[6] || 0);

    return new Date(
      ano,
      mes,
      dia,
      hora,
      minuto,
      segundo
    ).getTime();

  }

  const data = Date.parse(texto);

  return Number.isNaN(data) ? 0 : data;

}


/* =====================================================
   7. FORMATO MÊS/ANO
===================================================== */

function formatarMesAno(valor) {

  const timestamp = converterData(valor);

  if (!timestamp) return "Atemporal";

  const data = new Date(timestamp);

  const mes = String(
    data.getMonth() + 1
  ).padStart(2, "0");

  const ano = String(
    data.getFullYear()
  ).slice(-2);

  return `${mes}/${ano}`;

}


/* =====================================================
   8. IDENTIFICAR MÊS ATUAL
===================================================== */

function ehMesAtual(valor) {

  const timestamp = converterData(valor);

  if (!timestamp) return false;

  const dataTema = new Date(timestamp);
  const hoje = new Date();

  return (
    dataTema.getMonth() === hoje.getMonth() &&
    dataTema.getFullYear() === hoje.getFullYear()
  );

}


/* =====================================================
   9. REMOVER CÓDIGO DO TÍTULO
===================================================== */

function extrairTitulo(texto, codigo) {

  let titulo = normalizarTexto(texto);

  if (codigo) {

    const codigoEscapado = codigo.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    titulo = titulo.replace(
      new RegExp(
        "^" + codigoEscapado + "\\s*[–—-]?\\s*",
        "i"
      ),
      ""
    );

  }

  titulo = titulo.replace(
    /^\d{1,2}[./-]\d{4}\s*[–—-]\s*/,
    ""
  );

  return titulo.trim() || normalizarTexto(texto);

}


/* =====================================================
   10. IDENTIFICAR TAGS
===================================================== */

function ehTag(texto) {

  const valor = normalizarTexto(texto);

  if (!valor) return false;

  return /\bTAG\b/i.test(valor);

}


/* =====================================================
   11. CRUZAR OS DOIS JSONS
===================================================== */

function prepararDados(jsonDados, jsonDescricoes) {

  const publicacoes = obterLista(jsonDados);
  const descricoes = obterLista(jsonDescricoes);

  GRUPOS = new Map();


  /* -------------------------------------------------
     PRIMEIRO: CRIAR OS GRUPOS PELAS DESCRIÇÕES
  ------------------------------------------------- */

  descricoes.forEach(item => {

    const codigo = normalizarCodigo(
      item["CÓDIGO"] || item.codigo
    );

    if (!codigo || codigo === "#") return;

    const tituloOriginal = normalizarTexto(
      item["TEMA PRINCIPAL"] ||
      item.tema ||
      ""
    );

    const grupo = {

      codigo: codigo,

      tituloOriginal: tituloOriginal,

      titulo: extrairTitulo(
        tituloOriginal,
        codigo
      ),

      data: item.DATA || item.data || "",

      timestamp: converterData(
        item.DATA || item.data
      ),

      descricao: normalizarTexto(
        item["DESCRIÇÃO"] ||
        item.descricao ||
        ""
      ),

      medalhas: normalizarTexto(
        item.MEDALHAS ||
        item.medalhas ||
        ""
      ),

      posts: [],

      tag: ehTag(tituloOriginal)

    };

    GRUPOS.set(codigo, grupo);

  });


  /* -------------------------------------------------
     SEGUNDO: ASSOCIAR AS PUBLICAÇÕES PELO CÓDIGO
  ------------------------------------------------- */

  publicacoes.forEach(post => {

    const codigo = normalizarCodigo(post.codigo);

    if (!codigo || codigo === "#") return;

    const temaPost = normalizarTexto(post.tema);

    let grupo = GRUPOS.get(codigo);


    // Criar grupo caso o código não exista
    // em descricoes.json.

    if (!grupo) {

      grupo = {

        codigo: codigo,

        tituloOriginal: temaPost,

        titulo: extrairTitulo(
          temaPost,
          codigo
        ),

        data: post.data || "",

        timestamp: converterData(post.data),

        descricao: "",

        medalhas: "",

        posts: [],

        tag: false

      };

      GRUPOS.set(codigo, grupo);

    }


    // Se qualquer uma das fontes identificar
    // o código como TAG, todo o grupo será TAG.

    if (ehTag(temaPost)) {

      grupo.tag = true;

    }


    // Guardar a publicação.

    grupo.posts.push({

      titulo: normalizarTexto(
        post.titulo?.trim() ||
        post.TITULO?.trim() ||
        post.title?.trim() ||
        post.blog?.trim() ||
        "Publicação sem título"
      ),

      blog: normalizarTexto(post.blog),

      url: normalizarTexto(post.url),

      data: post.data || "",

      timestamp: converterData(post.data)

    });


    // Se o grupo não tiver data,
    // utilizar a data da publicação.

    if (!grupo.timestamp) {

      grupo.timestamp = converterData(post.data);

      grupo.data = post.data || "";

    }

  });


  /* -------------------------------------------------
     TERCEIRO: ORGANIZAR PUBLICAÇÕES
  ------------------------------------------------- */

  const lista = Array.from(GRUPOS.values());

  lista.forEach(grupo => {

    grupo.posts.sort((a, b) => {

      return b.timestamp - a.timestamp;

    });

  });


  /* -------------------------------------------------
     QUARTO: ORGANIZAR TEMAS POR DATA
  ------------------------------------------------- */

  lista.sort((a, b) => {

    if (b.timestamp !== a.timestamp) {

      return b.timestamp - a.timestamp;

    }

    return b.codigo.localeCompare(
      a.codigo,
      undefined,
      { numeric: true }
    );

  });


  /* -------------------------------------------------
     QUINTO: SEPARAR TEMAS E TAGS
  ------------------------------------------------- */

  TEMAS = lista.filter(grupo => {

    return grupo.tag === false;

  });

  TAGS = lista.filter(grupo => {

    return grupo.tag === true;

  });


  console.log("Total de grupos:", lista.length);
  console.log("Temas:", TEMAS.length);
  console.log("Tags:", TAGS.length);

}


/* =====================================================
   12. CRIAR CARTÃO
===================================================== */

function criarCartao(grupo) {

  const artigo = document.createElement("article");

  artigo.className = "entreblogs-tema";

  artigo.id = grupo.codigo.replace(/^#/, "");


  // Verificar se é tema do mês atual.
  // Tags não recebem a etiqueta de tema atual.

  const atual = !grupo.tag && ehMesAtual(grupo.data);

  if (atual) {

    artigo.classList.add("entreblogs-tema-atual");

  }


  // Identificação visual de TAG.

  if (grupo.tag) {

    artigo.classList.add("entreblogs-tag");

  }


  const botao = document.createElement("button");

  botao.type = "button";

  botao.className = "entreblogs-tema-botao";


  // DATA

  const data = document.createElement("span");

  data.className = "entreblogs-tema-data";

  data.textContent = formatarMesAno(grupo.data);


  // TÍTULO

  const titulo = document.createElement("span");

  titulo.className = "entreblogs-tema-nome";

  titulo.textContent = grupo.titulo;


  // CÓDIGO

  const codigo = document.createElement("span");

  codigo.className = "entreblogs-tema-codigo";

  codigo.textContent = grupo.codigo;


  botao.append(
    data,
    titulo,
    codigo
  );


  botao.addEventListener("click", () => {

    abrirPopup(grupo, true);

  });


  artigo.appendChild(botao);

  return artigo;

}


/* =====================================================
   13. RENDERIZAR SECÇÕES
===================================================== */

function renderizar() {

  const container = document.getElementById(
    "entreblogs-lista"
  );

  container.innerHTML = "";


  /* -------------------------------------------------
     SECÇÃO DE TEMAS
  ------------------------------------------------- */

  if (TEMAS.length > 0) {

    const secaoTemas = document.createElement("section");

    secaoTemas.className = "entreblogs-secao";


    const tituloTemas = document.createElement("h2");

    tituloTemas.className = "entreblogs-secao-titulo";

    tituloTemas.textContent = "Temas";


    secaoTemas.appendChild(tituloTemas);


    TEMAS.forEach(grupo => {

      secaoTemas.appendChild(
        criarCartao(grupo)
      );

    });


    container.appendChild(secaoTemas);

  }


  /* -------------------------------------------------
     DIVISOR
  ------------------------------------------------- */

  if (TEMAS.length > 0 && TAGS.length > 0) {

    const divisor = document.createElement("div");

    divisor.className = "entreblogs-divisor";

    divisor.innerHTML = "<span>✦</span>";

    container.appendChild(divisor);

  }


  /* -------------------------------------------------
     SECÇÃO DE TAGS
  ------------------------------------------------- */

  if (TAGS.length > 0) {

    const secaoTags = document.createElement("section");

    secaoTags.className =
      "entreblogs-secao entreblogs-tags";


    const tituloTags = document.createElement("h2");

    tituloTags.className = "entreblogs-secao-titulo";

    tituloTags.textContent = "Tags";


    const subtitulo = document.createElement("span");

    subtitulo.className = "entreblogs-secao-subtitulo";

    subtitulo.textContent =
      "Está sem ideias? Desbloqueie a criatividade com alguma das nossas tags.";


    tituloTags.appendChild(subtitulo);

    secaoTags.appendChild(tituloTags);


    TAGS.forEach(grupo => {

      secaoTags.appendChild(
        criarCartao(grupo)
      );

    });


    container.appendChild(secaoTags);

  }


  /* -------------------------------------------------
     CASO NÃO EXISTAM REGISTOS
  ------------------------------------------------- */

  if (TEMAS.length === 0 && TAGS.length === 0) {

    container.innerHTML = `
      <div class="entreblogs-loading">
        Ainda não existem temas ou tags disponíveis.
      </div>
    `;

  }


  verificarHash();

}


/* =====================================================
   14. ABRIR POPUP
===================================================== */

function abrirPopup(grupo, atualizarURL = false) {

  const popup = document.getElementById(
    "entreblogs-popup"
  );


  // CÓDIGO

  document.getElementById(
    "entreblogs-popup-codigo"
  ).textContent = grupo.codigo;


  // TÍTULO

  document.getElementById(
    "entreblogs-popup-titulo"
  ).textContent = grupo.titulo;


  // DESCRIÇÃO

  const descricao = document.getElementById(
    "entreblogs-popup-descricao"
  );

  descricao.textContent =
    grupo.descricao ||
    "Não existe uma descrição disponível para este tema.";


  // MEDALHAS

  if (grupo.medalhas) {

    descricao.textContent +=
      "\n\nMedalhas: " + grupo.medalhas;

  }


  // PUBLICAÇÕES

  const lista = document.getElementById(
    "entreblogs-popup-posts"
  );

  lista.innerHTML = "";


  if (grupo.posts.length === 0) {

    const vazio = document.createElement("li");

    vazio.className = "entreblogs-popup-vazio";

    vazio.textContent =
      "Ainda não existem publicações relacionadas.";

    lista.appendChild(vazio);

  } else {

    grupo.posts.forEach(post => {

      const li = document.createElement("li");

      const link = document.createElement("a");


      // O título do link vem da coluna "titulo".

      link.textContent =
        post.titulo || post.blog || "Publicação sem título";


      // O destino vem da coluna "url".

      try {

        const url = new URL(post.url);

        if (
          url.protocol === "https:" ||
          url.protocol === "http:"
        ) {

          link.href = url.href;

          link.target = "_blank";

          link.rel = "noopener noreferrer";

          li.appendChild(link);

        } else {

          li.textContent = post.titulo || post.blog;

        }

      } catch {

        li.textContent = post.titulo || post.blog;

      }


      lista.appendChild(li);

    });

  }


  // ABRIR POPUP

  popup.classList.add("aberto");

  popup.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";


  // ATUALIZAR URL

  if (atualizarURL) {

    history.replaceState(
      null,
      "",
      "#" + grupo.codigo.replace(/^#/, "")
    );

  }

}


/* =====================================================
   15. FECHAR POPUP
===================================================== */

function fecharPopup() {

  const popup = document.getElementById(
    "entreblogs-popup"
  );

  popup.classList.remove("aberto");

  popup.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}


// Botão fechar

document.querySelector(
  ".entreblogs-popup-fechar"
).addEventListener("click", fecharPopup);


// Clique no fundo

document.querySelector(
  ".entreblogs-popup-fundo"
).addEventListener("click", fecharPopup);


// Tecla ESC

document.addEventListener("keydown", evento => {

  if (evento.key === "Escape") {

    fecharPopup();

  }

});


/* =====================================================
   16. ACESSO DIRETO POR CÓDIGO
===================================================== */

function verificarHash() {

  const hash = decodeURIComponent(
    window.location.hash.replace(/^#/, "")
  ).trim();

  if (!hash) return;


  const codigo = normalizarCodigo(hash);


  const grupo = [...TEMAS, ...TAGS].find(item => {

    return item.codigo === codigo;

  });


  if (!grupo) return;


  const elemento = document.getElementById(
    codigo.replace(/^#/, "")
  );

  if (!elemento) return;


  elemento.scrollIntoView({

    behavior: "smooth",

    block: "center"

  });


  elemento.classList.add(
    "entreblogs-tema-destaque"
  );


  setTimeout(() => {

    elemento.classList.remove(
      "entreblogs-tema-destaque"
    );

  }, 1800);


  abrirPopup(grupo, false);

}


/* =====================================================
   17. ATUALIZAÇÃO DA URL AO NAVEGAR
===================================================== */

window.addEventListener("hashchange", () => {

  verificarHash();

});


/* =====================================================
   18. ATUALIZAR CACHE EM SEGUNDO PLANO
===================================================== */

async function atualizarCache() {

  try {

    console.log(
      "EntreBlogs: a atualizar dados em segundo plano..."
    );

    // Buscar os dois ficheiros em simultâneo.

    const [novosDados, novasDescricoes] = await Promise.all([

      buscarJSON(URL_DADOS),

      buscarJSON(URL_DESCRICOES)

    ]);


    // Guardar apenas depois de ambos carregarem corretamente.

    setCache(URL_DADOS, novosDados);

    setCache(URL_DESCRICOES, novasDescricoes);


    console.log(
      "EntreBlogs: cache atualizado com sucesso."
    );


    return {

      dados: novosDados,

      descricoes: novasDescricoes

    };

  } catch (erro) {

    console.warn(
      "EntreBlogs: falha na atualização do cache.",
      erro
    );

    return null;

  }

}


/* =====================================================
   19. INICIALIZAÇÃO
===================================================== */

async function iniciarTemas() {

  const container = document.getElementById(
    "entreblogs-lista"
  );


  // Recuperar cache, mesmo que esteja expirado.

  const cacheDados = getCache(URL_DADOS);

  const cacheDescricoes = getCache(URL_DESCRICOES);


  const possuiCache =
    cacheDados !== null &&
    cacheDescricoes !== null &&
    cacheDados.data !== undefined &&
    cacheDescricoes.data !== undefined;


  /* -------------------------------------------------
     PRIMEIRA VISITA: SEM CACHE
  ------------------------------------------------- */

  if (!possuiCache) {

    container.innerHTML = `
      <div class="entreblogs-loading">
        A carregar temas...
      </div>
    `;


    const resultado = await atualizarCache();


    if (!resultado) {

      container.innerHTML = `
        <div class="entreblogs-loading">
          Não foi possível carregar os temas.
          <br>
          Tenta novamente mais tarde.
        </div>
      `;

      return;

    }


    prepararDados(
      resultado.dados,
      resultado.descricoes
    );

    renderizar();

    return;

  }


  /* -------------------------------------------------
     MOSTRAR CACHE IMEDIATAMENTE
  ------------------------------------------------- */

  prepararDados(
    cacheDados.data,
    cacheDescricoes.data
  );

  renderizar();


  /* -------------------------------------------------
     VERIFICAR VALIDADE DO CACHE
  ------------------------------------------------- */

  const cacheAtualizadoEm = Math.min(
    cacheDados.time,
    cacheDescricoes.time
  );

  const cacheExpirado =
    Date.now() - cacheAtualizadoEm >= CACHE_TIME;


  /* -------------------------------------------------
     CACHE VÁLIDO: NÃO FAZER NOVAS CONSULTAS
  ------------------------------------------------- */

  if (!cacheExpirado) {

    console.log(
      "EntreBlogs: cache válido. Nenhuma atualização necessária."
    );

    return;

  }


  /* -------------------------------------------------
     CACHE EXPIRADO: ATUALIZAR EM BACKGROUND
  ------------------------------------------------- */

  atualizarCache().then(resultado => {

    if (!resultado) return;


    // Atualizar os dados internos.

    prepararDados(
      resultado.dados,
      resultado.descricoes
    );


    // Atualizar a página com os novos dados.

    renderizar();


    console.log(
      "EntreBlogs: página atualizada com os novos dados."
    );

  });

}


/* =====================================================
   20. EXECUTAR
===================================================== */

iniciarTemas();

</script>