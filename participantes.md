---
layout: default
title: Participantes
description: Listagem dos blogs participantes da comunidade.
---



<div id="entreblogs-participantes">
  <style>
    /* Isolamento contra estilos do tema hospedeiro */
    #entreblogs-participantes {
      --eb-azul: var(--cor-azul, #B8DDFF);
      --eb-rosa: var(--cor-rosa, #FCD6E4);
      --eb-amarelo: var(--cor-amarelo, #FFD358);
      --eb-ativa: var(--eb-rosa);
      --eb-texto: #1e1e1e;
      --eb-borda: #222222;
      --eb-fundo: #ffffff;

      all: initial;
      display: block !important;
      max-width: 960px !important;
      margin: 0 auto !important;
      padding: 20px 16px 64px !important;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      color: var(--eb-texto) !important;
      line-height: 1.5 !important;
      text-align: left !important;
    }

    #entreblogs-participantes *,
    #entreblogs-participantes *::before,
    #entreblogs-participantes *::after {
      box-sizing: border-box !important;
    }

    /* Barra de busca e botão aleatório */
    #entreblogs-participantes .eb-controles {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 12px !important;
      align-items: center !important;
      justify-content: space-between !important;
      margin-bottom: 18px !important;
    }

    #entreblogs-participantes .eb-busca {
      flex: 1 1 240px !important;
      height: 42px !important;
      padding: 0 14px !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 8px !important;
      background: var(--eb-fundo) !important;
      color: var(--eb-texto) !important;
      font-family: inherit !important;
      font-size: 15px !important;
      outline: none !important;
      box-shadow: none !important;
      margin: 0 !important;
      transition: box-shadow 0.2s ease !important;
    }

    #entreblogs-participantes .eb-busca:focus {
      box-shadow: 3px 3px 0px var(--eb-ativa) !important;
    }

    #entreblogs-participantes .eb-btn-aleatorio {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      height: 42px !important;
      padding: 0 18px !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 8px !important;
      background: var(--eb-ativa) !important;
      color: var(--eb-texto) !important;
      font-family: inherit !important;
      font-size: 14px !important;
      font-weight: 700 !important;
      text-transform: none !important;
      letter-spacing: normal !important;
      cursor: pointer !important;
      box-shadow: 3px 3px 0px var(--eb-borda) !important;
      margin: 0 !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    }

    #entreblogs-participantes .eb-btn-aleatorio:hover {
      transform: translate(-2px, -2px) !important;
      box-shadow: 5px 5px 0px var(--eb-borda) !important;
    }

    /* Barra de status (contador + filtro ativo) */
    #entreblogs-participantes .eb-status-bar {
      width: 100% !important;
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      gap: 10px !important;
      margin-top: -2px !important;
    }

    #entreblogs-participantes .eb-contador {
      font-size: 13px !important;
      color: #555555 !important;
    }

    #entreblogs-participantes .eb-filtro-ativo {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      padding: 3px 10px !important;
      border-radius: 999px !important;
      border: 1.5px solid var(--eb-borda) !important;
      background: var(--eb-ativa) !important;
      color: var(--eb-texto) !important;
      font-family: inherit !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      cursor: pointer !important;
      box-shadow: 2px 2px 0px var(--eb-borda) !important;
      transition: transform 0.15s ease !important;
    }

    #entreblogs-participantes .eb-filtro-ativo:hover {
      transform: translate(-1px, -1px) !important;
    }

    /* Índice Alfabético no Topo */
    #entreblogs-participantes .eb-alfabeto {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
      padding: 14px !important;
      margin-bottom: 32px !important;
      background: #fafafa !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 10px !important;
      box-shadow: 4px 4px 0px var(--eb-ativa) !important;
    }

    #entreblogs-participantes .eb-letra-link {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 32px !important;
      height: 32px !important;
      border-radius: 6px !important;
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 14px !important;
      font-weight: 700 !important;
      text-decoration: none !important;
      border: 1.5px solid var(--eb-borda) !important;
      background: var(--eb-fundo) !important;
      color: var(--eb-texto) !important;
      cursor: pointer !important;
      transition: transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease !important;
    }

    #entreblogs-participantes .eb-letra-link:hover {
      background: var(--eb-ativa) !important;
      transform: translate(-1px, -2px) !important;
      box-shadow: 2px 2px 0px var(--eb-borda) !important;
    }

    #entreblogs-participantes .eb-letra-link.is-vazia {
      border: 1px dashed #bbbbbb !important;
      background: transparent !important;
      color: #aaaaaa !important;
      font-weight: 400 !important;
      cursor: default !important;
      pointer-events: none !important;
      box-shadow: none !important;
      transform: none !important;
    }

    /* Blocos de cada letra */
    #entreblogs-participantes .eb-grupo-letra {
      margin-bottom: 38px !important;
      scroll-margin-top: 24px !important;
    }

    #entreblogs-participantes .eb-grupo-header {
      display: flex !important;
      align-items: center !important;
      gap: 12px !important;
      margin-bottom: 16px !important;
    }

    #entreblogs-participantes .eb-grupo-badge {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 38px !important;
      height: 38px !important;
      border-radius: 8px !important;
      border: 1.5px solid var(--eb-borda) !important;
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 18px !important;
      font-weight: 700 !important;
      color: var(--eb-texto) !important;
      box-shadow: 3px 3px 0px var(--eb-borda) !important;
      margin: 0 !important;
      padding: 0 !important;
    }

    #entreblogs-participantes .eb-grupo-linha {
      flex: 1 !important;
      height: 1.5px !important;
      background: #e5e5e5 !important;
    }

    #entreblogs-participantes .eb-grupo-qtd {
      font-size: 12px !important;
      color: #666666 !important;
      font-family: 'Fira Code', ui-monospace, monospace !important;
    }

    /* Grid de cards dentro da letra */
    #entreblogs-participantes .eb-grid {
      display: grid !important;
      grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)) !important;
      gap: 18px !important;
    }

    #entreblogs-participantes .eb-card {
      --card-cor: var(--eb-azul);
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      background: var(--eb-fundo) !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 10px !important;
      padding: 16px !important;
      text-decoration: none !important;
      color: var(--eb-texto) !important;
      box-shadow: 4px 4px 0px var(--card-cor) !important;
      transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease !important;
    }

    #entreblogs-participantes .eb-card:nth-child(odd) {
      transform: rotate(-0.35deg) !important;
    }

    #entreblogs-participantes .eb-card:nth-child(even) {
      transform: rotate(0.35deg) !important;
    }

    #entreblogs-participantes .eb-card:hover {
      transform: translate(-2px, -3px) rotate(0deg) !important;
      box-shadow: 6px 6px 0px var(--card-cor) !important;
      background: color-mix(in srgb, var(--card-cor) 22%, #ffffff) !important;
      text-decoration: none !important;
    }

    #entreblogs-participantes .eb-card-topo {
      display: flex !important;
      align-items: flex-start !important;
      justify-content: space-between !important;
      gap: 8px !important;
      margin-bottom: 6px !important;
    }

    #entreblogs-participantes .eb-card-nome {
      font-family: inherit !important;
      font-size: 17px !important;
      font-weight: 700 !important;
      line-height: 1.3 !important;
      color: var(--eb-texto) !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      background: none !important;
    }

    #entreblogs-participantes .eb-card-seta {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-width: 24px !important;
      height: 24px !important;
      border-radius: 50% !important;
      background: var(--card-cor) !important;
      border: 1px solid var(--eb-borda) !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      color: var(--eb-texto) !important;
      line-height: 1 !important;
    }

    #entreblogs-participantes .eb-card-url {
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 12px !important;
      color: #555555 !important;
      margin: 0 0 10px 0 !important;
      word-break: break-all !important;
    }

    #entreblogs-participantes .eb-card-desc {
      font-size: 14px !important;
      line-height: 1.45 !important;
      color: #2b2b2b !important;
      margin: 0 0 12px 0 !important;
      padding: 0 !important;
    }

    #entreblogs-participantes .eb-card-tags {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
      margin-top: auto !important;
    }

    /* Botões de categoria dentro do card */
    #entreblogs-participantes .eb-card-tag {
      appearance: none !important;
      font-family: inherit !important;
      font-size: 11.5px !important;
      padding: 3px 10px !important;
      border-radius: 999px !important;
      background: var(--card-cor) !important;
      border: 1px solid rgba(0, 0, 0, 0.25) !important;
      color: var(--eb-texto) !important;
      font-weight: 600 !important;
      line-height: 1.3 !important;
      cursor: pointer !important;
      margin: 0 !important;
      transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease !important;
    }

    #entreblogs-participantes .eb-card-tag:hover {
      transform: translateY(-1px) !important;
      border-color: var(--eb-borda) !important;
      box-shadow: 2px 2px 0px var(--eb-borda) !important;
    }

    #entreblogs-participantes .eb-card-tag.is-selecionada {
      background: var(--eb-borda) !important;
      color: #ffffff !important;
      border-color: var(--eb-borda) !important;
    }

    #entreblogs-participantes .eb-vazio-msg {
      padding: 24px !important;
      border: 1.5px dashed #bbbbbb !important;
      border-radius: 10px !important;
      text-align: center !important;
      font-size: 15px !important;
      color: #555555 !important;
    }
  </style>

  <div class="eb-controles">
    <input type="search" id="ebBusca" class="eb-busca" placeholder="Filtrar por nome, assunto ou endereço..." aria-label="Filtrar blogs" />
    <button type="button" id="ebAleatorio" class="eb-btn-aleatorio">&#10038; Visitar blog aleatório</button>
    <div class="eb-status-bar">
      <div id="ebContador" class="eb-contador">Carregando participantes...</div>
      <div id="ebFiltroContainer"></div>
    </div>
  </div>

  <nav id="ebAlfabeto" class="eb-alfabeto" aria-label="Índice alfabético"></nav>

  <div id="ebLista"></div>
</div>

<script>
//<![CDATA[
(function () {
  var root = document.getElementById('entreblogs-participantes');
  if (!root) return;

  var CORES = ['var(--eb-azul)', 'var(--eb-rosa)', 'var(--eb-amarelo)'];
  var JSON_URL = 'https://participantes.coletivoentreblogs.workers.dev/participantes.json';
  var LETRAS_BASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Sorteia uma das 3 cores da paleta no carregamento (F5)
  var corSorteada = CORES[Math.floor(Math.random() * CORES.length)];
  root.style.setProperty('--eb-ativa', corSorteada);

  var alfabetoNav = document.getElementById('ebAlfabeto');
  var listaContainer = document.getElementById('ebLista');
  var buscaInput = document.getElementById('ebBusca');
  var btnAleatorio = document.getElementById('ebAleatorio');
  var contador = document.getElementById('ebContador');
  var filtroContainer = document.getElementById('ebFiltroContainer');

  var participantes = [];
  var categoriaAtiva = '';

  function normalizarTexto(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function obterNome(item) {
    return (item.nome || item.title || item.blog || 'Sem título').trim();
  }

  function obterUrl(item) {
    return (item.url || item.link || item.site || '#').trim();
  }

  function limparUrl(url) {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  // Extrai e separa categorias por vírgula (,) ou ponto e vírgula (;)
  function obterTags(item) {
    var bruto = item.tags || item.categorias || item.categoria || [];
    var lista = [];

    if (Array.isArray(bruto)) {
      bruto.forEach(function (entry) {
        if (typeof entry === 'string') {
          lista = lista.concat(entry.split(/[,;]/));
        }
      });
    } else if (typeof bruto === 'string') {
      lista = bruto.split(/[,;]/);
    }

    var unicas = [];
    var vistas = {};

    lista.forEach(function (tag) {
      var limpa = tag.trim();
      var chave = normalizarTexto(limpa);
      if (limpa && !vistas[chave]) {
        vistas[chave] = true;
        unicas.push(limpa);
      }
    });

    return unicas;
  }

  function obterInicial(nome) {
    var limpa = nome
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/^[^a-zA-Z0-9]+/, '');
    var primeira = limpa.charAt(0).toUpperCase();
    return /^[A-Z]$/.test(primeira) ? primeira : '#';
  }

  function alternarCategoria(tag) {
    if (normalizarTexto(categoriaAtiva) === normalizarTexto(tag)) {
      categoriaAtiva = '';
    } else {
      categoriaAtiva = tag;
    }
    aplicarFiltros();
  }

  function aplicarFiltros() {
    var termoBusca = normalizarTexto(buscaInput.value);
    var catNormalizada = normalizarTexto(categoriaAtiva);

    // Atualiza pílula de filtro ativo no topo
    filtroContainer.innerHTML = '';
    if (categoriaAtiva) {
      var badgeFiltro = document.createElement('button');
      badgeFiltro.type = 'button';
      badgeFiltro.className = 'eb-filtro-ativo';
      badgeFiltro.innerHTML = '&#10005; Categoria: ' + categoriaAtiva;
      badgeFiltro.title = 'Clique para remover o filtro de categoria';
      badgeFiltro.addEventListener('click', function () {
        categoriaAtiva = '';
        aplicarFiltros();
      });
      filtroContainer.appendChild(badgeFiltro);
    }

    var filtrados = participantes.filter(function (item) {
      var passaCategoria = true;
      if (catNormalizada) {
        var tagsItem = obterTags(item).map(normalizarTexto);
        passaCategoria = tagsItem.indexOf(catNormalizada) !== -1;
      }

      var passaBusca = true;
      if (termoBusca) {
        var textoCompleto = normalizarTexto(JSON.stringify(item));
        passaBusca = textoCompleto.indexOf(termoBusca) !== -1;
      }

      return passaCategoria && passaBusca;
    });

    renderizar(filtrados);
  }

  function renderizar(listaFiltrada) {
    var ordenados = listaFiltrada.slice().sort(function (a, b) {
      return obterNome(a).localeCompare(obterNome(b), 'pt-BR', { sensitivity: 'base' });
    });

    contador.textContent = ordenados.length + (ordenados.length === 1 ? ' blog encontrado' : ' blogs na rede');

    // Agrupa por inicial
    var grupos = {};
    ordenados.forEach(function (item) {
      var letra = obterInicial(obterNome(item));
      if (!grupos[letra]) grupos[letra] = [];
      grupos[letra].push(item);
    });

    // Monta barra A-Z
    var letrasNav = grupos['#'] ? ['#'].concat(LETRAS_BASE) : LETRAS_BASE.slice();
    alfabetoNav.innerHTML = '';

    letrasNav.forEach(function (letra) {
      var temBlogs = Boolean(grupos[letra] && grupos[letra].length > 0);
      var link = document.createElement('a');
      link.className = 'eb-letra-link' + (temBlogs ? '' : ' is-vazia');
      link.textContent = letra;

      if (temBlogs) {
        link.href = '#eb-letra-' + (letra === '#' ? 'num' : letra);
        link.title = grupos[letra].length + (grupos[letra].length === 1 ? ' blog com a letra ' : ' blogs com a letra ') + letra;
        link.addEventListener('click', function (e) {
          e.preventDefault();
          var alvo = document.getElementById('eb-letra-' + (letra === '#' ? 'num' : letra));
          if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else {
        link.setAttribute('aria-disabled', 'true');
        link.title = 'Nenhum blog com a letra ' + letra;
      }

      alfabetoNav.appendChild(link);
    });

    // Renderiza seções por letra
    listaContainer.innerHTML = '';

    if (ordenados.length === 0) {
      listaContainer.innerHTML = '<div class="eb-vazio-msg">Nenhum blog encontrado com esses critérios.</div>';
      return;
    }

    var corGlobalIndex = 0;
    var catAtivaNorm = normalizarTexto(categoriaAtiva);

    letrasNav.forEach(function (letra) {
      var itensDaLetra = grupos[letra];
      if (!itensDaLetra || itensDaLetra.length === 0) return;

      var corBadge = CORES[corGlobalIndex % CORES.length];
      var section = document.createElement('section');
      section.className = 'eb-grupo-letra';
      section.id = 'eb-letra-' + (letra === '#' ? 'num' : letra);

      var headerHtml =
        '<div class="eb-grupo-header">' +
          '<h2 class="eb-grupo-badge" style="background:' + corBadge + ' !important;">' + letra + '</h2>' +
          '<div class="eb-grupo-linha"></div>' +
          '<span class="eb-grupo-qtd">' + itensDaLetra.length + '</span>' +
        '</div>';

      var grid = document.createElement('div');
      grid.className = 'eb-grid';

      itensDaLetra.forEach(function (item) {
        var nome = obterNome(item);
        var url = obterUrl(item);
        var desc = item.descricao || item.description || item.bio || '';
        var tags = obterTags(item);
        var corCard = CORES[corGlobalIndex % CORES.length];
        corGlobalIndex++;

        var card = document.createElement('a');
        card.className = 'eb-card';
        card.href = url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.style.setProperty('--card-cor', corCard);

        var topoDiv = document.createElement('div');
        topoDiv.innerHTML =
          '<div class="eb-card-topo">' +
            '<h3 class="eb-card-nome">' + nome + '</h3>' +
            '<span class="eb-card-seta">&#8599;</span>' +
          '</div>' +
          '<div class="eb-card-url">' + limparUrl(url) + '</div>' +
          (desc ? '<p class="eb-card-desc">' + desc + '</p>' : '');

        card.appendChild(topoDiv);

        if (tags.length > 0) {
          var tagsDiv = document.createElement('div');
          tagsDiv.className = 'eb-card-tags';

          tags.forEach(function (tag) {
            var btnTag = document.createElement('button');
            btnTag.type = 'button';
            btnTag.className = 'eb-card-tag' + (normalizarTexto(tag) === catAtivaNorm ? ' is-selecionada' : '');
            btnTag.textContent = tag;
            btnTag.title = 'Filtrar blogs na categoria: ' + tag;

            // Impede que o clique na categoria abra o link do blog
            btnTag.addEventListener('click', function (e) {
              e.preventDefault();
              e.stopPropagation();
              alternarCategoria(tag);
            });

            tagsDiv.appendChild(btnTag);
          });

          card.appendChild(tagsDiv);
        }

        grid.appendChild(card);
      });

      section.innerHTML = headerHtml;
      section.appendChild(grid);
      listaContainer.appendChild(section);
    });
  }

  fetch(JSON_URL)
    .then(function (res) { return res.json(); })
    .then(function (data) {
      participantes = Array.isArray(data) ? data : (data.participantes || data.blogs || []);
      aplicarFiltros();
    })
    .catch(function () {
      contador.textContent = 'Não foi possível carregar a lista agora. Tente atualizar a página.';
    });

  buscaInput.addEventListener('input', aplicarFiltros);

  btnAleatorio.addEventListener('click', function () {
    if (!participantes.length) return;
    var sorteado = participantes[Math.floor(Math.random() * participantes.length)];
    var url = obterUrl(sorteado);
    if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
//]]>
</script>


Se você quiser acompanhar todos os blogs de uma vez disponibilizamos o feed global do ENTREBLOGS onde você pode adicionar todos os blogs no seu leitor de RSS.  

Divirta-se!

<div class="rss-box">
  <p></p>
    <b>https://entreblogs.com.br/feed-entreblogs.xml</b>
  <small><p>Importe no seu leitor de RSS favorito.</p>
  <p>Não sabe o que é um feed? <a href="https://aboutfeeds-com.translate.goog/?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt-BR&_x_tr_pto=wapp%20Traduzido%20para%20o%20portugu%C3%AAs">Descubra aqui.</a></p></small>
</div>
