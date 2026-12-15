/* ==========================================================================
   PAINEL LEGIT XIT - scripts da pagina
   Sem jQuery, sem Swiper, sem nenhuma dependencia externa.
   ========================================================================== */
(function () {
  'use strict';

  /* =======================================================================
     1) CONFIGURACAO  ->  TROQUE AQUI PELOS SEUS LINKS DE CHECKOUT

     IMPORTANTE: os links abaixo tambem estao escritos como href estatico
     direto no HTML (src/legit/page.html, elementos [data-cta]) para o botao
     funcionar mesmo antes do JS carregar e para ficar rastreavel por
     buscadores (SEO). Se trocar um link aqui, troque tambem no HTML.

     Este arquivo e compartilhado pela home, /proxy, /prefect e /combo — cada
     uma com seus proprios links e valores. As chaves de "/proxy" levam o
     sufixo "-proxy" e as de "/prefect" o sufixo "-prefect";
     mensal/permanente/upsell (sem sufixo) sao so da home. A "/combo" usa o
     sufixo "-combo". Nao dao pisar um no outro porque cada pagina usa o nome
     de chave certo no seu data-cta.
     ======================================================================= */
  var CHECKOUT = {
    mensal:     'https://app.zuptos.com.br/checkout/ce6f2993b993210b', // R$ 5,99 — home
    permanente: 'https://app.zuptos.com.br/checkout/349af9a6d6dc7ddf', // R$ 29,90 — home
    upsell:     'https://app.zuptos.com.br/checkout/ac2de765d53f8c54', // R$ 14,99 — home

    'mensal-proxy':     'https://app.zuptos.com.br/checkout/ce6f2993b993210b', // R$ 4,99 — /proxy
    'permanente-proxy': 'https://app.zuptos.com.br/checkout/349af9a6d6dc7ddf', // oferta permanente — /proxy
    'upsell-proxy':     'https://app.zuptos.com.br/checkout/ac2de765d53f8c54', // upsell permanente — /proxy

    'mensal-prefect':   'https://app.zuptos.com.br/checkout/c2d3085c0e96a218', // R$ 10,00 — /prefect

    'mensal-combo':     'https://app.zuptos.com.br/checkout/c2d3085c0e96a218', // R$ 7,99 (7 dias) — /combo (link do popup)
    'permanente-combo': 'https://app.zuptos.com.br/checkout/349af9a6d6dc7ddf', // R$ 29,90 — /combo (card permanente; mesmo checkout da home)
    'upsell-combo':     'https://app.zuptos.com.br/checkout/ac2de765d53f8c54'  // R$ 14,99 — /combo (botão do popup; mesmo checkout da home)
  };

  document.querySelectorAll('[data-cta]').forEach(function (el) {
    var url = CHECKOUT[el.getAttribute('data-cta')];
    if (url) { el.href = url; }
  });

  /* =======================================================================
     2) MARQUEE  "HS PROXY * HS PROXY * ..."

     O texto já vem pronto no HTML (não é mais montado aqui via JS) —
     antes, a caixa nascia vazia e só ganhava o conteúdo neste ponto,
     bem depois da animação CSS já ter começado a rodar sobre uma caixa
     de largura 0. Quando o texto chegava, a caixa mudava de tamanho no
     meio do percurso da animação (que usa translateX(-50%), calculado em
     cima da largura ATUAL da caixa a cada quadro) e isso causava o
     pulo/pisca que os usuários reportavam.

     Mesmo com o texto estático, a largura da caixa ainda pode mudar uma
     vez quando a fonte da esteira (--f-sport) termina de carregar e troca
     da fonte de reserva pra fonte definitiva (letras com larguras
     diferentes = reflow). Por isso a animação começa PAUSADA no CSS
     (.marquee__track{animation-play-state:paused}) e só é ligada aqui,
     depois que 'document.fonts.ready' confirma que a fonte certa já está
     ativa — assim a caixa nunca muda de tamanho enquanto anda.
     ======================================================================= */
  (function marquee() {
    var track = document.getElementById('marquee');
    if (!track) { return; }

    function startMarquee() { track.classList.add('is-ready'); }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startMarquee, startMarquee);
    } else {
      startMarquee(); // navegador sem Font Loading API: comeca direto
    }
  })();

  /* =======================================================================
     3) CARROSSEL DE PRINTS (depoimentos do WhatsApp)
     ======================================================================= */
  (function prints() {
    var root = document.getElementById('prints');
    if (!root) { return; }

    var track  = root.querySelector('[data-pr-track]');
    var dots   = root.querySelector('[data-pr-dots]');
    var slides = track.children;
    var total  = slides.length;
    var index  = 0;
    var timer  = null;

    function perView() {
      var w = window.innerWidth;
      if (w >= 1024) { return 3; }
      if (w >= 768)  { return 2; }
      return 1;
    }

    function pages() { return Math.max(1, total - perView() + 1); }

    var lastDotsCount = -1;
    function buildDots() {
      var p = pages();
      if (p === lastDotsCount) { return; } // evita recriar os botoes a toa
      lastDotsCount = p;
      dots.innerHTML = '';
      for (var i = 0; i < p; i++) {
        (function (i) {
          var d = document.createElement('button');
          d.type = 'button';
          d.setAttribute('aria-label', 'Ir para o depoimento ' + (i + 1));
          d.addEventListener('click', function () { go(i); restart(); });
          dots.appendChild(d);
        })(i);
      }
    }

    function render() {
      track.style.transform = 'translateX(' + (-index * (100 / perView())) + '%)';
      dots.querySelectorAll('button').forEach(function (d, i) {
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    }

    function go(i) {
      var p = pages();
      index = ((i % p) + p) % p;
      render();
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { go(index + 1); }, 4500);
    }

    root.querySelector('[data-pr-prev]').addEventListener('click', function () { go(index - 1); restart(); });
    root.querySelector('[data-pr-next]').addEventListener('click', function () { go(index + 1); restart(); });

    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', restart);

    addSwipe(track, function () { go(index + 1); restart(); },
                    function () { go(index - 1); restart(); });

    // debounced: evita reconstruir/recalcular tudo a cada pixel de resize
    // (barra do navegador mobile aparecendo/sumindo, etc.)
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (index >= pages()) { index = pages() - 1; }
        buildDots();
        render();
      }, 150);
    });

    buildDots();
    render();
    restart();
  })();

  /* =======================================================================
     4) ACORDEAO DAS DUVIDAS FREQUENTES
     ======================================================================= */
  (function accordion() {
    var faq = document.getElementById('faq');
    if (!faq) { return; }

    faq.querySelectorAll('.acc-head').forEach(function (head) {
      head.addEventListener('click', function () {
        var open  = head.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(head.getAttribute('aria-controls'));

        // fecha os outros (comportamento do acordeao original)
        faq.querySelectorAll('.acc-head').forEach(function (h) {
          h.setAttribute('aria-expanded', 'false');
          document.getElementById(h.getAttribute('aria-controls'))
                  .setAttribute('data-open', 'false');
        });

        head.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.setAttribute('data-open', open ? 'false' : 'true');
      });
    });
  })();

  /* =======================================================================
     5) POPUP DE UPSELL
     ======================================================================= */
  (function modal() {
    var box = document.getElementById('modal-upsell');
    if (!box) { return; }

    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      box.hidden = false;
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      var first = box.querySelector('[data-close-modal]');
      if (first) { first.focus(); }
    }

    function close() {
      box.classList.remove('is-open');
      box.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) { lastFocus.focus(); }
    }

    document.querySelectorAll('[data-open-modal]').forEach(function (b) {
      b.addEventListener('click', open);
    });
    box.querySelectorAll('[data-close-modal]').forEach(function (b) {
      b.addEventListener('click', close);
    });
    box.addEventListener('click', function (ev) {
      if (ev.target === box) { close(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && box.classList.contains('is-open')) { close(); }
    });
  })();

  /* =======================================================================
     6) LIGHTBOX DAS IMAGENS
     ======================================================================= */
  var lb    = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');

  function openLightbox(src) {
    if (!lb) { return; }
    lbImg.src = src;
    lb.hidden = false;
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) { return; }
    lb.classList.remove('is-open');
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  if (lb) {
    lb.querySelector('[data-close-lightbox]').addEventListener('click', closeLightbox);
    lb.addEventListener('click', function (ev) {
      if (ev.target === lb) { closeLightbox(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && lb.classList.contains('is-open')) { closeLightbox(); }
    });
  }

  /* =======================================================================
     7) HELPER: arrastar com o dedo / mouse nos carrosseis
     ======================================================================= */
  function addSwipe(el, onLeft, onRight) {
    var x0 = null;

    el.addEventListener('touchstart', function (e) {
      x0 = e.changedTouches[0].clientX;
    }, { passive: true });

    el.addEventListener('touchend', function (e) {
      if (x0 === null) { return; }
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) { (dx < 0 ? onLeft : onRight)(); }
      x0 = null;
    }, { passive: true });
  }
})();
