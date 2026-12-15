/* =========================================================================
   Feedbacks (prints): carrossel que passa sozinho, bem suave, e PARA quando
   a pessoa segura com o dedo (ou passa o mouse) pra ler. Dá pra arrastar.

   Carregado pelas rotas /proxy e /proxy-tk. Procura o elemento com
   [data-auto-carousel]; o #prints / data-pr-* do legit/main.js continua
   cuidando da home e do /bio-link.

   Como funciona: o movimento é um translate3d no .cf__track (sub-pixel, sem
   tremer) dirigido por requestAnimationFrame. Os slides são clonados pra o
   loop não ter emenda. Sem JS, o CSS deixa a faixa rolável com o dedo.
   ========================================================================= */
(function () {
  'use strict';

  var root = document.querySelector('[data-auto-carousel]');
  if (!root || root.getAttribute('data-ready')) { return; }

  var vp    = root.querySelector('[data-cf-viewport]');
  var track = root.querySelector('[data-cf-track]');
  if (!vp || !track || !track.children.length) { return; }

  var SPEED        = 34;    // px por segundo — bem devagar
  var RESUME_DELAY = 250;   // ms parado depois de soltar o dedo
  var reduce = !!(window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var auto = reduce ? 0 : SPEED; // quem pediu menos movimento só arrasta

  var originals = Array.prototype.slice.call(track.children);
  var loopW = 0;            // largura de UM conjunto de slides
  var pos = 0;              // deslocamento atual (px)
  var vel = 0;              // velocidade do arrasto (px/s), vira inércia
  var dragging = false;
  var moved = false;
  var hovering = false;
  var visible = true;
  var resumeAt = 0;
  var last = 0;
  var startX = 0, startPos = 0, lastX = 0, lastT = 0, pid = null;

  function measure() {
    var w = 0;
    for (var i = 0; i < originals.length; i++) {
      w += originals[i].getBoundingClientRect().width;
    }
    loopW = w;
    // garante conteúdo suficiente à direita: precisa de loopW + largura visível
    var need = Math.max(1, Math.ceil(vp.clientWidth / Math.max(loopW, 1)));
    var have = track.children.length / originals.length - 1;
    for (; have < need; have++) {
      originals.forEach(function (s) {
        var c = s.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      });
    }
  }

  function render() {
    if (loopW > 0) { pos = ((pos % loopW) + loopW) % loopW; }
    track.style.transform = 'translate3d(' + (-pos).toFixed(2) + 'px,0,0)';
  }

  function tick(t) {
    window.requestAnimationFrame(tick);
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    if (!visible || !loopW) { return; }
    if (!dragging) {
      if (Math.abs(vel) > 1) {
        pos += vel * dt;                  // inércia depois de soltar
        vel *= Math.pow(0.04, dt);        // some em ~1s
      } else {
        vel = 0;
        if (!hovering && t >= resumeAt) { pos += auto * dt; }
      }
    }
    render();
  }

  /* ---- dedo / mouse ---------------------------------------------------- */
  vp.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) { return; }
    dragging = true;           // segurar já PARA o carrossel, mesmo sem mexer
    moved = false;
    pid = e.pointerId;
    startX = lastX = e.clientX;
    startPos = pos;
    lastT = performance.now();
    vel = 0;
  });

  vp.addEventListener('pointermove', function (e) {
    if (!dragging || e.pointerId !== pid) { return; }
    var dx = e.clientX - startX;
    if (!moved) {
      if (Math.abs(dx) < 4) { return; }
      moved = true;
      try { vp.setPointerCapture(pid); } catch (err) { /* ok */ }
      vp.classList.add('is-grabbing');
    }
    var now = performance.now();
    var dt = (now - lastT) / 1000;
    if (dt > 0) { vel = vel * 0.7 + (-(e.clientX - lastX) / dt) * 0.3; }
    lastX = e.clientX;
    lastT = now;
    pos = startPos - dx;
  });

  function end(e) {
    if (!dragging || (e && e.pointerId !== pid)) { return; }
    dragging = false;
    vp.classList.remove('is-grabbing');
    try { vp.releasePointerCapture(pid); } catch (err) { /* ok */ }
    var now = performance.now();
    if (!moved || now - lastT > 80) { vel = 0; } // parou antes de soltar: sem inércia
    resumeAt = now + RESUME_DELAY;
  }
  vp.addEventListener('pointerup', end);
  vp.addEventListener('pointercancel', end);

  // mouse: passar por cima pausa pra ler (no celular não existe "hover")
  vp.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse') { hovering = true; }
  });
  vp.addEventListener('pointerleave', function (e) {
    if (e.pointerType === 'mouse') {
      hovering = false;
      resumeAt = performance.now() + 400;
    }
  });

  /* ---- economia: só anima quando está na tela -------------------------- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }, { rootMargin: '120px' }).observe(root);
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measure, 150);
  });

  measure();
  root.setAttribute('data-ready', '1');
  root.classList.add('is-ready');   // CSS troca "faixa rolável" por "esfumado + loop"
  window.requestAnimationFrame(tick);
})();
