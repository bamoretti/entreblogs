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

    #entreblogs-clube .eb-badge-atual {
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

    /* Rodapé / nota */
    #entreblogs-clube .eb-nota-rodape {
      margin-top: 28px !important;
      padding: 12px 16px !important;
      border: 1.5px dashed #bbbbbb !important;
      border-radius: 10px !important;
      font-size: 14px !important;
      color: #333333 !important;
      text-align: center !important;
      background: #fafafa !important;
    }
  </style>

  <div class="eb-intro-box">
    <p class="eb-intro-texto">
      O clube de leitura é um projeto paralelo onde escolhemos um livro por mês para lermos, debatermos juntos e virar um post no seu blog contando como foi a experiência.
    </p>
    <div class="eb-intro-meta">
      <span>&#10038; As resenhas podem ser postadas a qualquer momento.</span>
      <span id="ebClubeContador" class="eb-contador-livros"></span>
    </div>
  </div>

  <div id="ebLivrosGrid" class="eb-livros-grid"></div>

  <div class="eb-nota-rodape">
    &#10038; Leu algum dos livros do clube? Publique no seu blog e compartilhe com a rede!
  </div>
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
    {
      mes: '12/2026',
      titulo: 'Vidas Secas',
      autor: 'Graciliano Ramos',
      capa: '',
      atual: true
    },
    {
      mes: '11/2026',
      titulo: 'As vacas não me olham mais na cara',
      autor: 'Dora Freind',
      capa: ''
    },
    {
      mes: '09/2026',
      titulo: 'O ato criativo',
      autor: 'Rick Rubin',
      capa: ''
    },
    {
      mes: '07/2026',
      titulo: 'O Perfume',
      autor: 'Patrick Suskind',
      capa: ''
    },
    {
      mes: '06/2026',
      titulo: 'Com amor, Felicia Gilbert',
      autor: 'Luly Lage',
      capa: ''
    },
    {
      mes: '05/2026',
      titulo: 'Memórias do Subsolo',
      autor: 'Fiódor Dostoiévski',
      capa: ''
    },
    {
      mes: '04/2026',
      titulo: 'A Vegetariana',
      autor: 'Han Kang',
      capa: ''
    },
    {
      mes: '03/2026',
      titulo: 'Três',
      autor: 'Valérie Perrin',
      capa: ''
    },
    {
      mes: '02/2026',
      titulo: 'A Cabeça do Santo',
      autor: 'Socorro Acioli',
      capa: ''
    }
  ];

  var grid = document.getElementById('ebLivrosGrid');
  var contador = document.getElementById('ebClubeContador');

  contador.textContent = LIVROS.length + ' livros em 2026';

  LIVROS.forEach(function (livro, index) {
    var corCard = CORES[index % CORES.length];

    var card = document.createElement('article');
    card.className = 'eb-livro-card';
    card.style.setProperty('--card-cor', corCard);

    var capaHtml = livro.capa
      ? '<img class="eb-capa-img" src="' + livro.capa + '" alt="Capa de ' + livro.titulo + '" loading="lazy" />'
      : '<span class="eb-capa-placeholder">&#10038;</span>';

    var badgeAtualHtml = livro.atual
      ? '<span class="eb-badge-atual">Atual</span>'
      : '';

    card.innerHTML =
      '<div class="eb-capa-wrap">' +
        capaHtml +
      '</div>' +
      '<div class="eb-livro-info">' +
        '<div>' +
          '<div class="eb-livro-topo">' +
            '<span class="eb-livro-mes">' + livro.mes + '</span>' +
            badgeAtualHtml +
          '</div>' +
          '<h3 class="eb-livro-titulo">' + livro.titulo + '</h3>' +
        '</div>' +
        '<p class="eb-livro-autor">' + livro.autor + '</p>' +
      '</div>';

    grid.appendChild(card);
  });
})();
//]]>
</script>
