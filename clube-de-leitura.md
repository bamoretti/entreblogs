---
layout: default
title: Clube de leitura
description: lista com todos os livros lidos em grupo.
---

<div id="entreblogs-clube">
  <style>
    /* Isolamento contra estilos do tema hospedeiro */
    #entreblogs-clube {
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

    #entreblogs-clube *,
    #entreblogs-clube *::before,
    #entreblogs-clube *::after {
      box-sizing: border-box !important;
    }

    /* Bloco de introdução */
    #entreblogs-clube .eb-intro-box {
      background: #fafafa !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 10px !important;
      padding: 18px 20px !important;
      margin-bottom: 28px !important;
      box-shadow: 4px 4px 0px var(--eb-ativa) !important;
    }

    #entreblogs-clube .eb-intro-texto {
      font-size: 15.5px !important;
      line-height: 1.6 !important;
      color: var(--eb-texto) !important;
      margin: 0 0 12px 0 !important;
      padding: 0 !important;
    }

    #entreblogs-clube .eb-intro-meta {
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 10px !important;
      font-size: 13px !important;
      color: #444444 !important;
    }

    #entreblogs-clube .eb-contador-livros {
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 12.5px !important;
      background: var(--eb-ativa) !important;
      border: 1px solid var(--eb-borda) !important;
      border-radius: 999px !important;
      padding: 2px 10px !important;
      font-weight: 700 !important;
      color: var(--eb-texto) !important;
    }

    /* Cabeçalho de cada ano */
    #entreblogs-clube .eb-ano-secao {
      margin-bottom: 36px !important;
    }

    #entreblogs-clube .eb-ano-header {
      display: flex !important;
      align-items: center !important;
      gap: 12px !important;
      margin-bottom: 18px !important;
    }

    #entreblogs-clube .eb-ano-badge {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 4px 12px !important;
      border-radius: 8px !important;
      border: 1.5px solid var(--eb-borda) !important;
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 16px !important;
      font-weight: 700 !important;
      color: var(--eb-texto) !important;
      box-shadow: 3px 3px 0px var(--eb-borda) !important;
      margin: 0 !important;
    }

    #entreblogs-clube .eb-ano-linha {
      flex: 1 !important;
      height: 1.5px !important;
      background: #e5e5e5 !important;
    }

    #entreblogs-clube .eb-ano-qtd {
      font-size: 12px !important;
      color: #666666 !important;
      font-family: 'Fira Code', ui-monospace, monospace !important;
    }

    /* Grid de livros */
    #entreblogs-clube .eb-livros-grid {
      display: grid !important;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) !important;
      gap: 20px !important;
    }

    #entreblogs-clube .eb-livro-card {
      --card-cor: var(--eb-azul);
      display: flex !important;
      gap: 14px !important;
      align-items: stretch !important;
      background: var(--eb-fundo) !important;
      border: 1.5px solid var(--eb-borda) !important;
      border-radius: 10px !important;
      padding: 14px !important;
      color: var(--eb-texto) !important;
      box-shadow: 4px 4px 0px var(--card-cor) !important;
      transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease !important;
    }

    #entreblogs-clube .eb-livro-card:nth-child(odd) {
      transform: rotate(-0.35deg) !important;
    }

    #entreblogs-clube .eb-livro-card:nth-child(even) {
      transform: rotate(0.35deg) !important;
    }

    #entreblogs-clube .eb-livro-card:hover {
      transform: translate(-2px, -3px) rotate(0deg) !important;
      box-shadow: 6px 6px 0px var(--card-cor) !important;
      background: color-mix(in srgb, var(--card-cor) 20%, #ffffff) !important;
    }

    /* Capa do livro (proporção 2:3) */
    #entreblogs-clube .eb-capa-wrap {
      flex: 0 0 84px !important;
      width: 84px !important;
      height: 126px !important;
      border-radius: 6px !important;
      border: 1.5px solid var(--eb-borda) !important;
      overflow: hidden !important;
      background: var(--card-cor) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      position: relative !important;
    }

    #entreblogs-clube .eb-capa-img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      display: block !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
    }

    #entreblogs-clube .eb-capa-placeholder {
      font-size: 26px !important;
      color: var(--eb-texto) !important;
      opacity: 0.75 !important;
      line-height: 1 !important;
    }

    /* Informações do livro */
    #entreblogs-clube .eb-livro-info {
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      flex: 1 !important;
      min-width: 0 !important;
    }

    #entreblogs-clube .eb-livro-topo {
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      gap: 6px !important;
      margin-bottom: 8px !important;
    }

    #entreblogs-clube .eb-livro-mes {
      display: inline-block !important;
      font-family: 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      font-size: 11.5px !important;
      font-weight: 700 !important;
      padding: 2px 8px !important;
      border-radius: 999px !important;
      background: var(--card-cor) !important;
      border: 1px solid rgba(0, 0, 0, 0.25) !important;
      color: var(--eb-texto) !important;
      line-height: 1.3 !important;
    }

    #entreblogs-clube .eb-badge-status {
      display: inline-block !important;
      font-size: 10.5px !important;
      font-weight: 700 !important;
      padding: 2px 7px !important;
      border-radius: 999px !important;
      background: var(--eb-borda) !important;
      color: #ffffff !important;
      line-height: 1.3 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.04em !important;
    }

    #entreblogs-clube .eb-livro-titulo {
          display: block !important;
          width: 100% !important;
          text-align: left !important;
          font-family: inherit !important;
          font-size: 16.5px !important;
          font-weight: 700 !important;
          line-height: 1.3 !important;
          color: var(--eb-texto) !important;
          margin: 0 0 6px 0 !important;
          padding: 0 !important;
          border: none !important;
          background: none !important;
        }

    #entreblogs-clube .eb-livro-autor {
      font-size: 13.5px !important;
      color: #444444 !important;
      margin: 0 !important;
      padding: 0 !important;
    }
  </style>

  <div class="eb-intro-box">
    <p class="eb-intro-texto">
      O clube de leitura é um projeto paralelo com o intuito de lermos em conjunto um livro por mês e debatermos a respeito no grupo, em encontros online e/ou compartilhando nossa experiência de leitura em nossos blogs.
    </p>
    <div class="eb-intro-meta">
      <span>&#10038; As resenhas podem ser postadas a qualquer momento.</span>
      <span id="ebClubeContador" class="eb-contador-livros"></span>
    </div>
  </div>

  <div id="ebLivrosContainer"></div>
</div>

<script>
//<![CDATA[
(function () {
  var root = document.getElementById('entreblogs-clube');
  if (!root) return;

  var CORES = ['var(--eb-azul)', 'var(--eb-rosa)', 'var(--eb-amarelo)'];

  // Sorteia a cor principal no carregamento (F5)
  var corSorteada = CORES[Math.floor(Math.random() * CORES.length)];
  root.style.setProperty('--eb-ativa', corSorteada);

  // Cole a URL da capa dentro de `capa: '...'` quando tiver as imagens
  var LIVROS = [
    // 2027
    {
      ano: '2027',
      mes: '03/2027',
      titulo: 'Meridiana',
      autor: 'Eliana Alves Cruz',
      capa: '',
      status: 'Em breve'
    },
    {
      ano: '2027',
      mes: '02/2027',
      titulo: 'Os Imortais',
      autor: 'Paulliny Tort',
      capa: '',
      status: 'Em breve'
    },
    {
      ano: '2027',
      mes: '01/2027',
      titulo: 'Eu que Nunca Conheci os Homens',
      autor: 'Jacqueline Harpman',
      capa: '',
      status: 'Próximo'
    },

    // 2026
    {
      ano: '2026',
      mes: '12/2026',
      titulo: 'Vidas Secas',
      autor: 'Graciliano Ramos',
      capa: '',
      status: 'Atual'
    },
    {
      ano: '2026',
      mes: '11/2026',
      titulo: 'As vacas não me olham mais na cara',
      autor: 'Dora Freind',
      capa: ''
    },
    {
      ano: '2026',
      mes: '09/2026',
      titulo: 'O ato criativo',
      autor: 'Rick Rubin',
      capa: ''
    },
    {
      ano: '2026',
      mes: '07/2026',
      titulo: 'O Perfume',
      autor: 'Patrick Suskind',
      capa: ''
    },
    {
      ano: '2026',
      mes: '06/2026',
      titulo: 'Com amor, Felicia Gilbert',
      autor: 'Luly Lage',
      capa: ''
    },
    {
      ano: '2026',
      mes: '05/2026',
      titulo: 'Memórias do Subsolo',
      autor: 'Fiódor Dostoiévski',
      capa: ''
    },
    {
      ano: '2026',
      mes: '04/2026',
      titulo: 'A Vegetariana',
      autor: 'Han Kang',
      capa: ''
    },
    {
      ano: '2026',
      mes: '03/2026',
      titulo: 'Três',
      autor: 'Valérie Perrin',
      capa: ''
    },
    {
      ano: '2026',
      mes: '02/2026',
      titulo: 'A Cabeça do Santo',
      autor: 'Socorro Acioli',
      capa: ''
    }
  ];

  var container = document.getElementById('ebLivrosContainer');
  var contador = document.getElementById('ebClubeContador');

  contador.textContent = LIVROS.length + ' livros no clube';

  // Agrupa os livros por ano mantendo a ordem decrescente
  var grupos = {};
  var anosOrdem = [];
  LIVROS.forEach(function (livro) {
    if (!grupos[livro.ano]) {
      grupos[livro.ano] = [];
      anosOrdem.push(livro.ano);
    }
    grupos[livro.ano].push(livro);
  });

  var corGlobalIndex = 0;

  anosOrdem.forEach(function (ano) {
    var itens = grupos[ano];
    var corBadge = CORES[corGlobalIndex % CORES.length];

    var secao = document.createElement('section');
    secao.className = 'eb-ano-secao';

    var headerHtml =
      '<div class="eb-ano-header">' +
        '<h2 class="eb-ano-badge" style="background:' + corBadge + ' !important;">' + ano + '</h2>' +
        '<div class="eb-ano-linha"></div>' +
        '<span class="eb-ano-qtd">' + itens.length + (itens.length === 1 ? ' livro' : ' livros') + '</span>' +
      '</div>';

    var grid = document.createElement('div');
    grid.className = 'eb-livros-grid';

    itens.forEach(function (livro) {
      var corCard = CORES[corGlobalIndex % CORES.length];
      corGlobalIndex++;

      var card = document.createElement('article');
      card.className = 'eb-livro-card';
      card.style.setProperty('--card-cor', corCard);

      var capaHtml = livro.capa
        ? '<img class="eb-capa-img" src="' + livro.capa + '" alt="Capa de ' + livro.titulo + '" loading="lazy" />'
        : '<span class="eb-capa-placeholder">&#10038;</span>';

      var statusHtml = livro.status
        ? '<span class="eb-badge-status">' + livro.status + '</span>'
        : '';

      card.innerHTML =
        '<div class="eb-capa-wrap">' +
          capaHtml +
        '</div>' +
        '<div class="eb-livro-info">' +
          '<div>' +
            '<div class="eb-livro-topo">' +
              '<span class="eb-livro-mes">' + livro.mes + '</span>' +
              statusHtml +
            '</div>' +
            '<h3 class="eb-livro-titulo">' + livro.titulo + '</h3>' +
          '</div>' +
          '<p class="eb-livro-autor">' + livro.autor + '</p>' +
        '</div>';

      grid.appendChild(card);
    });

    secao.innerHTML = headerHtml;
    secao.appendChild(grid);
    container.appendChild(secao);
  });
})();
//]]>
</script>
