import{t as e}from"./index-C5_ymOtQ.js";var t=`<!-- Ajustes só das páginas /proxy e /proxy-tk (as duas usam este HTML). A home
     (/) usa src/legit/page.html e NÃO é afetada. Fica aqui, e não em
     legit/style.css, justamente porque esse CSS é compartilhado com a home.
     Tamanhos medidos no Playwright de 320 a 430px: o título do hero fica em
     3 linhas e o h2 "EM APENAS UM XIT…" em 2 (10,8vw / 12vw passam disso e
     quebram em mais uma linha). -->
<style>
/* feedbacks: carrossel automático (JS em src/legit/feedbacks.js).
   --cf-w = largura de cada print; --cf-fade = tamanho do esfumado nas pontas. */
main #COMBO .cf{--cf-w:clamp(150px,46vw,200px);--cf-fade:10px;position:relative;width:100%}
main #COMBO .cf__viewport{overflow-x:auto;scrollbar-width:none;touch-action:pan-y}
main #COMBO .cf__viewport::-webkit-scrollbar{display:none}
main #COMBO .cf.is-ready .cf__viewport{overflow:hidden;cursor:grab;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 var(--cf-fade),#000 calc(100% - var(--cf-fade)),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 var(--cf-fade),#000 calc(100% - var(--cf-fade)),transparent 100%)}
main #COMBO .cf.is-ready .cf__viewport.is-grabbing{cursor:grabbing}
main #COMBO .cf__track{display:flex;width:max-content;will-change:transform}
main #COMBO .cf__slide{flex:0 0 auto;padding:0 7px}
main #COMBO .cf__slide img{display:block;width:var(--cf-w);height:auto;border-radius:10px;border:1px solid #ffffff12;box-shadow:0 12px 28px -22px #000;user-select:none;-webkit-user-drag:none;pointer-events:none}
@media (min-width:768px){main #COMBO .cf{--cf-fade:28px}}
.px-dep{width:100%;display:flex;justify-content:center;margin:4px 0 8px}
.px-dep__frame{width:min(340px,100%);border-radius:24px;overflow:hidden;background:#000;border:2px solid #A413FF;box-shadow:0 0 34px -8px #A413FF80,0 18px 50px -24px #000;transform:translateZ(0)}
@media (max-width:640px){.px-dep__frame{width:min(300px,100%)}}
.px-logo{display:block;width:min(46vw,250px);height:auto;margin:0 auto 4px}
@media (max-width:640px){
  main .hero__title{font-size:max(34px,10.8vw);line-height:1.02;margin:0 -8px}
  main #COMBO .px-combo-title{font-size:max(40px,12vw)}
}
/* ordem: Permanente em cima (destaque) e 7 dias embaixo, apagado (cinza) */
main #COMBO ~ section .pb-banner,.pb-banner{margin:6px auto 30px;width:min(500px,100%);display:flex;align-items:center;justify-content:space-between;gap:6px;background:#0b0b12;border:2px solid #A413FF;border-radius:16px;padding:14px 8px;box-shadow:0 0 26px -8px #A413FF99}
.pb-chev{width:26px;height:26px;flex:0 0 26px;fill:none;stroke:#C77DFF;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.pb-banner__txt{flex:1;min-width:0;text-align:center}
.pb-banner__txt strong{display:block;font:900 15px/1.2 Poppins,Inter,sans-serif;color:#C77DFF}
.pb-banner__txt p{margin-top:6px;color:#fff;font-weight:700;font-size:14.5px;line-height:1.35;text-wrap:balance}
.pb-banner__txt em{font-style:normal;color:#34d399}
.plan--basic{box-shadow:none}
.plan .btn.btn--basic{background:#4a4a4a;color:#eee;box-shadow:none;border-color:#5a5a5a;animation:none}
/* sem os rótulos "OPÇÃO 01/02": cards mais juntos; #premium agora é o slot do Permanente */
.plan-slot--first{margin-top:22px;margin-bottom:0}
.plan-slot--perm{scroll-margin-top:34px;margin-top:0;margin-bottom:46px}
main #COMBO ~ section .pb-banner,.pb-banner{margin:22px auto 34px}
/* selo de garantia menor (o legit/style.css é compartilhado com a home) */
.guarantee img{width:min(210px,50vw)}
</style>

<!-- ============================================================ 1. TOPO === -->
<div class="topbar">
  <h2>DESCONTO <span class="hl-gold">SÓ HOJE</span> NESSA PAGINA</h2>
</div>

<!-- ============================================================ 2. HERO === -->
<header class="hero">
  <div class="wrap hero__inner">

    <img class="px-logo" src="/assets/img/hs-proxy-logo.webp" width="640" height="305" alt="HS PROXY" fetchpriority="high" decoding="async">

    <h1 class="hero__title">
      esse <span class="hl">novo xit do ff</span> hs proxy transformou
      <span class="hl">+45.000 players</span> em uma <span class="hl">máquina de capa</span>
    </h1>

    <!-- ------------------------------------------------------------------
         SLOT DO VÍDEO (VSL)
         Para colocar o seu player, apague o bloco <div class="vsl__ph"> ...
         </div> e cole aqui dentro o embed (iframe / script do player).
         ------------------------------------------------------------------ -->
    <div class="plan-glow-wrap vsl-glow">
    <div class="vsl" id="vsl">
      <vturb-smartplayer id="vid-6aa0731a4c5bbc74809e6982" style="display: block; margin: 0 auto; width: 100%;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 75% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>
    </div>
    </div>

    <a class="btn btn--block" href="#premium">QUERO O HS PROXY!</a>
  </div>
</header>

<!-- ========================================================= 3. MARQUEE === -->
<div class="marquee" aria-hidden="true">
  <div class="marquee__track" id="marquee"><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span><span>HS <b>PROXY</b> ✦ </span></div>
</div>

<!-- ================================================ 4. É PRA VOCÊ QUE... === -->
<section class="section section--dark" id="COMBO">
  <div class="wrap pitch">

    <h2 class="title title--xl px-combo-title">
      EM APENAS <u class="hl">UM XIT</u> VOCÊ PODE USAR ESSAS OPÇÕES
    </h2>

    <div class="steps steps--hs">
      <div class="step step--hs">
        <span class="step__label">HS Alto</span>
        <div class="step__media">
          <img class="step__demo" src="/assets/img/hs-alto-novo.webp" alt="Demonstração HS Alto" width="854" height="640" loading="lazy">
        </div>
        <p class="step__desc">hs acima da cabeça do inimigo</p>
      </div>
      <div class="step step--hs">
        <span class="step__label">HS Pescoço</span>
        <div class="step__media">
          <img class="step__demo" src="/assets/img/hs-pescoco-novo.webp" alt="Demonstração HS Pescoço" width="854" height="640" loading="lazy">
        </div>
        <p class="step__desc">hs apenas no pescoço do inimigo</p>
      </div>
      <div class="step step--hs">
        <span class="step__label">HS Peito</span>
        <div class="step__media">
          <img class="step__demo" src="/assets/img/hs-peito-novo.webp" alt="Demonstração HS Peito" width="854" height="640" loading="lazy">
        </div>
        <p class="step__desc">hs no peito do inimigo</p>
      </div>
    </div>

    <h2 class="title title--md">
      ESCOLHA O TIPO DE HS E <span class="hl">DÊ CAPA</span> COMO NUNCA DEU
    </h2>

    <div class="arrow-down" aria-hidden="true">
      <svg viewBox="0 0 512 512"><path d="M504 256c0 137-111 248-248 248S8 393 8 256 119 8 256 8s248 111 248 248zm-143.6-28.9L288 302.6V120c0-13.3-10.7-24-24-24h-16c-13.3 0-24 10.7-24 24v182.6l-72.4-75.5c-9.3-9.7-24.8-9.9-34.3-.4l-10.9 11c-9.4 9.4-9.4 24.6 0 33.9L239 404.3c9.4 9.4 24.6 9.4 33.9 0l132.6-132.7c9.4-9.4 9.4-24.6 0-33.9l-10.9-11c-9.5-9.5-25-9.3-34.2.4z"/></svg>
    </div>

    <h2 class="title title--xl">
      os players <span class="hl">agradecem o hs proxy</span> todos os dias por...
    </h2>

    <!-- ------------------------------------------ vídeo de depoimentos (VTurb)
         Player vertical (9:16). O script do player e os preloads ficam no head()
         das rotas /proxy e /proxy-tk (as duas usam este HTML). -->
    <div class="px-dep"><div class="px-dep__frame">
      <vturb-smartplayer id="vid-6aed0113526a2ed90e953e84" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 177.77777777777777% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>
    </div></div>

    <!-- ------------------------------------------ feedbacks (prints do WhatsApp)
         Carrossel automático e suave, sem botões: o comportamento está em
         src/legit/feedbacks.js (carregado no head() de /proxy e /proxy-tk). Para
         quando a pessoa segura/passa o mouse e dá pra arrastar. Sem JS vira uma
         faixa rolável com o dedo. -->
    <div class="cf" data-auto-carousel role="region" aria-roledescription="carrossel" aria-label="Depoimentos de clientes">
      <div class="cf__viewport" data-cf-viewport>
        <div class="cf__track" data-cf-track>
          <div class="cf__slide"><img src="/assets/img/print1.webp" alt="Depoimento de cliente 1" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
          <div class="cf__slide"><img src="/assets/img/print2.webp" alt="Depoimento de cliente 2" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
          <div class="cf__slide"><img src="/assets/img/print3.webp" alt="Depoimento de cliente 3" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
          <div class="cf__slide"><img src="/assets/img/print4.webp" alt="Depoimento de cliente 4" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
          <div class="cf__slide"><img src="/assets/img/print5.webp" alt="Depoimento de cliente 5" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
          <div class="cf__slide"><img src="/assets/img/print6.webp" alt="Depoimento de cliente 6" width="295" height="640" loading="lazy" decoding="async" draggable="false"></div>
        </div>
      </div>
    </div>

    <h2 class="title title--xl">VOCÊ TEM <span class="hl">DUAS</span> OPÇÕES AGORA:</h2>
  </div>
</section>

<!-- ========================================================== 5. PLANOS === -->
<section class="section section--dark" style="padding-top:0">
  <div class="wrap">

    <!-- ---------------------------------------------------------- OPÇÃO 01 -->
    <div class="plan-slot plan-slot--first">
    <div class="plan plan--basic">
      <h3 class="plan__name plan__name--fit"><span class="plan__brand">HS PROXY</span><br><span class="hl">7 DIAS</span></h3>

      <div class="plan__price-box">
        <p class="plan__old">Valor total R$20,00</p>
        <p class="plan__price"><sup>R$</sup>4,99</p>
        <p class="plan__parcel">pagamento único</p>
      </div>

      <ul class="plan__list">
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>100% Anti-Ban</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Funciona em Android, iOS e Emulador</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Todos os tipos de HS: hs alto, hs pescoço, hs peito</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Grupo VIP de membros no WhatsApp</span></li>
      </ul>

      <!-- este botão abre o popup de upsell (igual ao site original) -->
      <button class="btn btn--block btn--basic" type="button" data-open-modal="upsell">QUERO POR 7 DIAS</button>

    </div>
    </div>

    <!-- aviso do Permanente. "R$24,91 a mais" = 29,90 − 4,99: se mudar um dos preços, refaça a conta. "97%": dado informado pelo dono (Sync Payments, novo HS PROXY, 22/11/2026) — retirar se deixar de ser verdade. -->
    <div class="pb-banner" role="note">
      <svg class="pb-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 5 6 6 6-6"/><path d="m6 12 6 6 6-6"/></svg>
      <div class="pb-banner__txt">
        <strong>ESCOLHA A MELHOR OPÇÃO!</strong>
        <p><em>97%</em> escolhem o <b>Plano Permanente</b>. Por só <em>R$24,91 a mais</em> que o de 7 dias você leva o acesso <b>PARA SEMPRE</b>.</p>
      </div>
      <svg class="pb-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 5 6 6 6-6"/><path d="m6 12 6 6 6-6"/></svg>
    </div>

    <!-- ---------------------------------------------------------- OPÇÃO 02 -->
    <div class="plan-slot plan-slot--perm" id="premium">
    <span class="plan__badge plan__badge--lg"><svg class="plan__badge-star" viewBox="0 0 576 512" aria-hidden="true"><path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"/></svg>MAIS ESCOLHIDO</span>
    <div class="plan plan--featured">
      <h3 class="plan__name">HS PROXY<br><span class="hl">PERMANENTE</span></h3>

      <div class="plan__price-box plan__price-box--lg">
        <p class="plan__old-line">de <del>R$358,00</del> por apenas:</p>
        <p class="plan__price"><sup>R$</sup>29,90</p>
        <p class="plan__parcel">pagamento único</p>
        <span class="plan__save">ECONOMIZE MAIS DE R$320 HOJE</span>
      </div>

      <ul class="plan__list">
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>100% Anti-Ban</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Funciona em Android, iOS e Emulador</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Pague uma vez e use PRA SEMPRE</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>HS PROXY com todas as funções desbloqueadas</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Todos os tipos de HS: hs alto, hs pescoço, hs peito</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Suporte VIP dedicado</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Grupo VIP de membros no WhatsApp</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>+ AUXÍLIO DE MIRA PERMANENTE</span></li>
      </ul>

      <!-- Checkout via Lowify (gateway proprio desta pagina, diferente da home).
           data-cta="permanente-proxy" e uma chave separada da "permanente" usada
           em src/legit/page.html — as duas paginas compartilham o mesmo main.js,
           e sem chaves distintas trocar o link aqui trocaria tambem o da home.
           href ja aponta pro checkout; o script so reforça. -->
      <p class="permanente-cta-text" style="text-align:center;font-size:12px;line-height:1.2;white-space:nowrap;margin:3px auto 0;opacity:.9;"><strong>Clique no botão abaixo e garanta já o seu! ↴</strong></p>

      <a class="btn btn--block IC-Geral" href="https://pay.lowify.com.br/checkout.php?product_id=M4x5lR" data-cta="permanente-proxy">SIM, QUERO O PERMANENTE</a>

    </div>
    </div>

  </div>
</section>

<!-- ================================================ 6. 3 PASSOS + GARANTIA = -->
<section class="section section--dark" style="padding-top:0">
  <div class="wrap stack">

    <hr class="divider">

    <h2 class="title title--md title--bebas">
      mano, explica <span class="hl-bright">como BAIXA E CONFIGURA</span> o HS PROXY em <span class="hl-bright">3 passos?</span>
    </h2>

    <div class="steps">
      <div class="step">
        <p class="step__n">1º</p>
        <p>Imediatamente após o pagamento concluído você receberá em seu email o acesso ao HS PROXY.</p>
      </div>
      <div class="step">
        <p class="step__n">2º</p>
        <p>Você não precisará mexer com nenhum arquivo e pastas, nada complicado! Você apenas abre o app e usa.</p>
      </div>
      <div class="step">
        <p class="step__n">3º</p>
        <p>Com o HS PROXY configurado, você ajusta qual tipo de HS quer usar. Aí é só aproveitar e você vai dar capa como nunca deu.</p>
      </div>
    </div>

    <hr class="divider" style="margin-top:34px">

    <div class="guarantee">
      <img src="/assets/img/garantia-15-dias-roxo.webp" alt="Garantia incondicional de 15 dias" width="545" height="545" loading="lazy">
      <p>Você ganhou 15 DIAS INTEIROS para testar à vontade o HS PROXY. Se você não gostar, devolvemos cada centavo do seu dinheiro de volta (sem treta).</p>
    </div>

    <hr class="divider" style="margin-top:30px">

    <!-- ----------------------------------------------------------- 7. FAQ -->
    <h2 class="faq-title">Dúvidas frequentes</h2>

    <div class="accordion" id="faq">

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq1">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          O HS PROXY já está atualizado?
        </button>
        <div class="acc-panel" id="faq1"><div><p>Sim, tanto o plano de 7 DIAS quanto o PERMANENTE estão 100% atualizados de acordo com a última atualização do Free Fire. A diferença é que você ganha acesso completo PRA SEMPRE adquirindo o PERMANENTE</p></div></div>
      </div>

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq2">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          Vocês ajudam na instalação?
        </button>
        <div class="acc-panel" id="faq2"><div><p>Sim, com certeza!! Assim que você fizer o pagamento irá receber os links para download do HS PROXY e também um video ensinando a baixar e configurar tudo certinho. Ou se preferir, pode chamar o suporte que iremos ajudar você!!</p></div></div>
      </div>

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq3">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          Isso é seguro?
        </button>
        <div class="acc-panel" id="faq3"><div><p>Pode usar tranquilo. Todos os nossos produtos são desenvolvidos com proteção anti-ban, então você pode usar na sua conta principal sem preocupações.</p></div></div>
      </div>

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq4">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          Quando recebo o acesso?
        </button>
        <div class="acc-panel" id="faq4"><div><p>Imediatamente após seu pagamento ser confirmado! Você receberá um link no seu e-mail cadastrado na hora da compra. Esse e-mail irá conter todas as informações necessárias pra você começar a usar o HS PROXY logo em seguida.</p></div></div>
      </div>

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq5">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          Por onde eu acesso o HS PROXY e os bônus?
        </button>
        <div class="acc-panel" id="faq5"><div><p>Você terá acesso a tudo que comprou na nossa Área de Membros exclusiva, clicando no link que enviaremos no seu e-mail (o mesmo e-mail que você colocou ao comprar) após a conclusão do pagamento.</p></div></div>
      </div>

      <div class="acc-item">
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="faq6">
          <svg viewBox="0 0 320 512" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          E se eu não gostar do HS PROXY?
        </button>
        <div class="acc-panel" id="faq6"><div><p>Após o seu pagamento ser efetuado, você tem 1 semana inteira pra testar o HS PROXY e, caso qualquer coisa não te agradar, você pode pedir todo o seu dinheiro de volta. A gente se compromete em devolver cada centavo o mais rápido possível, respeitando nossa comunidade de milhares de pagantes.</p></div></div>
      </div>

    </div>
  </div>
</section>

<!-- ==================================================== 9. POPUP UPSELL === -->
<div class="modal" id="modal-upsell" role="dialog" aria-modal="true" aria-labelledby="upsell-title" hidden>
  <div class="modal__box">
    <button class="modal__close" type="button" data-close-modal aria-label="Fechar">
      <svg viewBox="0 0 352 512" aria-hidden="true"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"/></svg>
    </button>

    <!-- popup de interrupção: quem chegou aqui já leu os benefícios no card
         segundos atrás, então repetir a lista só dá tempo de desistir. O que
         funciona neste momento é nomear o que a pessoa PERDE ao recusar. -->
    <div class="upsell__icon" aria-hidden="true">⚠️</div>
    <h3 class="upsell__title" id="upsell-title">ESPERA! Tem certeza?</h3>
    <p class="upsell__loss">
      Por R$4,99 você leva só <b>7 dias</b>. Depois disso, acaba.
    </p>

    <div class="upsell__offer">
      <p class="upsell__offer-label"><strong>Oferta única:</strong><br><strong>HS PROXY Permanente</strong></p>
      <p class="plan__old">R$358,00</p>
      <p class="plan__price"><sup>R$</sup>14,99</p>
    </div>

    <div class="upsell__gains">
      <p class="upsell__gains-label">O QUE VOCÊ GANHA A MAIS:</p>
      <ul>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Pague uma vez e use <b>PRA SEMPRE</b> (em vez de 7 dias)</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Todas as funções desbloqueadas</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span>Suporte VIP dedicado</span></li>
        <li><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"/></svg><span><b>+ Auxílio de mira permanente</b></span></li>
      </ul>
    </div>

    <!-- Checkout via Lowify. Chaves "-proxy" pelo mesmo motivo do card acima:
         nao pisar nos data-cta "upsell"/"mensal" que a home usa. -->
    <a class="btn btn--block IC-Geral" href="https://pay.lowify.com.br/go.php?offer=1ad46a60" data-cta="upsell-proxy">QUERO O PERMANENTE POR R$14,99</a>
    <a class="upsell__decline IC-Geral" href="https://pay.lowify.com.br/checkout.php?product_id=E4bYfy" data-cta="mensal-proxy">Quero só o Painel Mensal por R$4,99</a>
  </div>
</div>

<!-- ======================================================= 10. LIGHTBOX === -->
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Visualizar imagem" hidden>
  <button class="lightbox__close" type="button" data-close-lightbox aria-label="Fechar">
    <svg viewBox="0 0 352 512" aria-hidden="true"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"/></svg>
  </button>
  <img src="" alt="" id="lightbox-img">
</div>

<!-- InitiateCheckout tracking (1x por carregamento) -->
<script>
  var icFired = false;
  document.querySelectorAll('.IC-Geral').forEach(function(el) {
    el.addEventListener('click', function() {
      if (!icFired && typeof fbq === 'function') {
        fbq('track', 'InitiateCheckout');
        icFired = true;
      }
    });
  });
<\/script>
`,n=e();function r(){return(0,n.jsx)(`main`,{dangerouslySetInnerHTML:{__html:t}})}export{r as component};
