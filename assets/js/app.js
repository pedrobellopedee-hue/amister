"use strict";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (str) =>
  String(str ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const asset = (src) => esc(window.__ASSETS__?.[src] || src);
const store = {
  get(k, fallback) {
    try {
      return JSON.parse(localStorage.getItem("dramaflix:" + k)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  put(k, v) {
    try {
      localStorage.setItem("dramaflix:" + k, JSON.stringify(v));
    } catch {}
  },
};
const paths = {
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  eye: '<path d="M2 12c5-10 15-10 20 0-5 10-15 10-20 0Z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="10.8" cy="10.8" r="7.7"/><path d="m16.6 16.6 4.6 4.6"/>',
  heart:
    '<path d="M20.6 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.1-1.2a5.45 5.45 0 0 0-7.7 7.7L12 22l8.6-8.5a5.5 5.5 0 0 0 0-7.7Z"/>',
  crown: '<path d="M4.3 16.5 2 6l5.5 4L12 3l4.5 7L22 6l-2.3 10.5ZM5 20h14"/>',
  home: '<path d="M3 10 12 2l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  x: '<path d="M6 6 18 18M18 6 6 18"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  play: '<path stroke="none" fill="currentColor" d="M5 4.4C5 2.7 6.7 2 8.1 2.8l12.3 7.6c1.3.8 1.3 2.4 0 3.2L8 21.2c-1.5.9-3 .1-3-1.6z"/>',
  star: '<path d="m10 2 2.3 7.6L20 12l-7.7 2.4L10 22l-2.4-7.6L1 12l6.6-2.4ZM19 1v6m-3-3h6m-2 13v4m-2-2h4"/>',
  tv: '<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m8 2 4 4 4-4m-6 9 5-2.5-5-2.5Z"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 3v18m9-18v18M3 8h4m10 0h4M3 16h4m10 0h4m-14-4h9"/>',
  book: '<path d="M12 6c-4-3-7-2-10-2v15c3 0 6-1 10 2 4-3 7-2 10-2V4c-3 0-6-1-10 2v15"/>',
  gem: '<path d="M2 9 6 4h12l4 5-10 12ZM2 9h20M9 4l-2 5 5 12 5-12-2-5"/>',
  office: '<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V3h8v4M2 12q10 4 20 0M12 12v3"/>',
  fire: '<path d="M14 3c1 6-4 7-3 11-2-1-3-3-4-5-7 10 3 15 9 12s6-11-2-18Z"/>',
  flower:
    '<path d="M12 7C6-3 1 7 7 10c-10 0-4 11 2 6-4 10 10 8 6 0 7 5 12-6 2-6 6-4 0-12-5-3Z"/><circle cx="12" cy="12" r="2.5"/>',
  moon: '<path d="M20.6 14A9 9 0 0 1 10 3.3 9.1 9.1 0 1 0 20.6 14Z"/><path d="M18 2v6m-3-3h6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  reload: '<path d="M3 5v6h6M4 10a8.5 8.5 0 1 1 1 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const icon = (name, fill = false) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
  (fill ? "currentColor" : "none") +
  '" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">' +
  paths[name] +
  "</svg>";
$$("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
const url = new URL(location.href);
const VARIANT = url.searchParams.get("v")?.toLowerCase() === "b" ? "b" : "a";
if (url.searchParams.has("v") && !/^[ab]$/i.test(url.searchParams.get("v"))) {
  url.searchParams.delete("v");
  history.replaceState(null, "", url);
}
const TRACKING_HOSTS = new Set(["dramascomflix.online", "www.dramascomflix.online"]);
const trackingAllowed = () =>
  !window.__DRAMA_FLIX_DATA__ &&
  DATA?.site.tracking.enabled &&
  TRACKING_HOSTS.has(location.hostname.toLowerCase());
const trackedOnce = new Set();
let trackingStarted = false,
  lastCheckoutAt = 0;
function trackEvent(name, params = {}, dedupeKey = "") {
  if (!trackingAllowed()) return false;
  const key = dedupeKey || name;
  if (trackedOnce.has(key)) return false;
  trackedOnce.add(key);
  try {
    if (typeof window.fbq === "function")
      window.fbq(
        name === "PreviewPlay" || name === "PreviewLocked" || name === "PreviewOpen"
          ? "trackCustom"
          : "track",
        name,
        { ...params, hero_variant: VARIANT, experiment_variant: VARIANT },
      );
  } catch (e) {}
  return true;
}
function initTracking() {
  if (trackingStarted || !trackingAllowed()) return false;
  trackingStarted = true;
  try {
    window.pixelId = "lt_px_297194c49b8d";
    const lt = document.createElement("script");
    lt.async = true;
    lt.defer = true;
    lt.src = "https://lowtrack.com.br/pixel.js";
    document.head.appendChild(lt);
    if (!window.fbq) {
      const fbq = (window.fbq = function () {
        fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
      });
      window._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      const meta = document.createElement("script");
      meta.async = true;
      meta.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(meta);
    }
    window.fbq("init", "2197928387634144");
    trackEvent("PageView", { content_name: "Drama Flix" }, "PageView");
  } catch (e) {}
  return true;
}
function toast(msg) {
  const el = $("dialog[open] .feedback") || $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function checkoutUrl(raw) {
  try {
    const u = new URL(raw, location.href);
    new URLSearchParams(location.search).forEach((v, k) => {
      if (/^(utm_|fbclid$|gclid$|src$)/.test(k) && !u.searchParams.has(k)) u.searchParams.set(k, v);
    });
    return u.toString();
  } catch (e) {
    return raw;
  }
}
let DATA,
  titles,
  byID,
  view,
  active,
  playerTimer,
  saveTime,
  toastTimer,
  heroIndex = 0;
let lastFocus,
  scrollPos = 0;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const filters = { theme: "Tudo", kind: "", sort: "", q: "", shown: 24 };
let homeTheme = "Tudo";
const rawFavorites = store.get("favorites", []);
const favorites = new Set(Array.isArray(rawFavorites) ? rawFavorites : []);
const savedProgress = store.get("progress", {});
const progress =
  savedProgress && typeof savedProgress === "object" && !Array.isArray(savedProgress) ? savedProgress : {};
const labels = {
  Tudo: "grid",
  Novelinhas: "tv",
  "CEO & Bilionários": "crown",
  Doramas: "flower",
  "Casamento por contrato": "gem",
  "Vingança amorosa": "fire",
  "Romance proibido": "heart",
  Lançamentos: "star",
  Melodrama: "book",
  "No escritório": "office",
  Filmes: "film",
  Romance: "heart",
  Drama: "book",
  Destaques: "star",
};
const headings = {
  Destaques: "Destaques no Brasil",
  Doramas: "Doramas asiáticos",
  "CEO & Bilionários": "CEO & Marido Bilionário",
  Novelinhas: "Novelinhas para ver de uma vez",
  "Casamento por contrato": "Casamento por contrato & segredos",
  "Vingança amorosa": "Vingança, traição & volta por cima",
  "Romance proibido": "Romance proibido",
  Lançamentos: "Novos lançamentos",
  Melodrama: "Melodramas",
  "No escritório": "Paixões no escritório",
  Filmes: "Filmes asiáticos",
};
const aliases = { coroa: "como-conquistar-um-coroa", fazendeiro: "fazendeiro-pai-solteiro" };
const slug = (t) => Object.keys(aliases).find((k) => aliases[k] === t.id) || t.id;
const resolve = (key) =>
  byID.get(aliases[key] || key) ||
  titles.find((t) => norm(t.title) === norm(key) || (t.alias && norm(t.alias) === norm(key)));
const sec = () => DATA.site.previewSeconds;
const member = (t, c) => c === "Tudo" || t.themes.includes(c);
const plural = (n, a, b = a + "s") => n + " " + (n === 1 ? a : b);
const format = (t) =>
  t.seasons
    ? t.seasons.length > 1
      ? plural(t.seasons.length, "temporada")
      : plural(t.seasons[0].length, "episódio")
    : t.duration || "Filme";
function label(t) {
  if (t.kind === "Novelinhas") return "Novelinha";
  if (t.themes.includes("Doramas")) return t.mediaType === "movie" ? "Filme asiático" : "Dorama";
  if (t.kind === "Novelas") return t.origin === "Turquia" ? "Novela turca" : "Novela";
  return t.mediaType === "movie" ? "Filme" : "Série";
}
function info(t) {
  return [label(t), series(t) ? format(t).replace("episódios", "eps.") : t.duration || t.year].join(" · ");
}
function searchKey(t) {
  const extra =
    t.origin === "Coreia do Sul"
      ? "kdrama k drama coreano coreana"
      : t.origin === "China"
        ? "cdrama c drama chines chinesa"
        : t.origin === "Japão"
          ? "jdrama japones"
          : "";
  const related = t.themes.includes("Novelinhas")
    ? "microdrama drama curto"
    : t.themes.includes("CEO & Bilionários")
      ? "ceo herdeiro rico bilionario"
      : "";
  return norm(
    [
      t.title,
      t.alias,
      t.origin,
      t.year,
      t.format,
      t.synopsis,
      ...t.tags,
      ...t.themes,
      label(t),
      extra,
      related,
    ].join(" "),
  );
}
function results(text) {
  const parts = norm(text).split(" ").filter(Boolean);
  return titles
    .filter((t) => parts.every((q) => t.key.includes(q)))
    .sort((a, b) => Number(norm(b.title).includes(norm(text))) - Number(norm(a.title).includes(norm(text))));
}
function chips(selected, scope, values = Object.keys(labels)) {
  return values
    .map(
      (c) =>
        '<button class="chip" data-' +
        scope +
        '="' +
        esc(c) +
        '" aria-pressed="' +
        (selected === c) +
        '">' +
        icon(labels[c]) +
        esc(c) +
        "</button>",
    )
    .join("");
}
function favButton(t, mode = "save") {
  const yes = favorites.has(t.id),
    small = mode === "save";
  return `<button class="${mode}" aria-pressed="${yes}" data-fav="${esc(t.id)}" aria-label="${yes ? "Remover" : "Salvar"} ${esc(t.title)} ${yes ? "da" : "na"} minha lista">${icon("heart", yes)}${small ? "" : yes ? "Na minha lista" : "Minha lista"}</button>`;
}
function favCount() {
  $("#count").textContent = titles.filter((t) => favorites.has(t.id)).length || "";
}
function toggleFav(t) {
  const remove = favorites.has(t.id);
  if (remove) favorites.delete(t.id);
  else favorites.add(t.id);
  store.put("favorites", [...favorites]);
  favCount();
  $$("[data-fav]")
    .filter((el) => el.dataset.fav === t.id)
    .forEach((el) => {
      const temp = document.createElement("div");
      temp.innerHTML = favButton(t, el.className);
      const next = temp.firstChild;
      el.setAttribute("aria-pressed", !remove);
      el.setAttribute("aria-label", next.getAttribute("aria-label"));
      el.innerHTML = next.innerHTML;
    });
  if (view === "lista") renderList();
  if (!$("#detail").open) toast(remove ? "Removido da sua lista" : "Salvo na sua lista");
}
function card(t, top = false) {
  const p = progress[t.id],
    watched = p?.time > 0 && !t.mediaType;
  const meta = p?.episode && series(t) ? "T" + p.season + " · Episódio " + p.episode : info(t);
  return `<article class="card">
 <button class="card-main" data-open="${esc(t.id)}" aria-label="Ver ${esc(t.title)}">
 <span class="poster"><img loading="lazy" width="360" height="540" decoding="async" src="${asset(t.poster)}" alt="">
 <span class="badge">${t.format ? esc(t.format) : series(t) ? numberOfFree(t) + " eps. grátis" : "Prévia grátis"}</span>
 ${opens(t) ? `<span class="views" title="Aberturas neste aparelho">${top === true ? "TOP 1 · " : ""}${icon("eye")}${opens(t)}</span>` : ""}
 ${watched ? `<span class="progress" style="width:${Math.min(100, (p.time / sec()) * 100)}%"></span>` : ""}</span>
 <b>${esc(t.title)}</b><small>${esc(meta)}</small></button>${favButton(t)}</article>`;
}
function row(title, list, theme) {
  if (!list.length) return "";
  return `<section class="row"><div class="row-head"><h2>${theme ? icon(theme === "Destaques" ? "fire" : labels[theme]) : ""}${esc(title)}</h2>${theme ? `<button class="link" data-all="${esc(theme)}">Ver tudo ${icon("right")}</button>` : ""}</div>
 ${theme === "Destaques" ? '<small class="editorial">Seleção editorial · contagem de aberturas neste aparelho.</small>' : theme === "Doramas" ? '<small class="editorial">Dublagem e legendas variam conforme o player.</small>' : ""}
 <div class="rail">${list.map((t, i) => card(t, theme === "Destaques" && i === 0)).join("")}</div>
 <button class="rail-btn prev circle" data-rail="-1" hidden aria-label="Voltar em ${esc(title)}">${icon("left")}</button>
 <button class="rail-btn next circle" data-rail="1" hidden aria-label="Avançar em ${esc(title)}">${icon("right")}</button></section>`;
}
function railControls() {
  $$(".rail").forEach((el) => {
    const check = () => {
      el.nextElementSibling.hidden = el.scrollLeft < 3;
      el.nextElementSibling.nextElementSibling.hidden = el.scrollWidth - el.clientWidth - el.scrollLeft < 3;
    };
    el.onscroll = check;
    check();
  });
}
function resume() {
  return titles
    .filter((t) => progress[t.id]?.at || progress[t.id]?.time > 3)
    .sort((a, b) => progress[b.id].at - progress[a.id].at);
}
const storedOpens = store.get("opens", {});
const clicks = storedOpens && typeof storedOpens === "object" ? storedOpens : {};
const opens = (t) => Math.max(0, Number(clicks[t.id]) || 0);
const popular = (a, b) => opens(b) - opens(a) || Number(Catalog.priority(b)) - Number(Catalog.priority(a));
let highlights = [];
function heroOrder() {
  const candidates = DATA.site.highlights.map((id) => byID.get(id)).filter(Boolean);
  // A primeira posição usa a preferência do aparelho e recua para a curadoria editorial.
  const best = titles.filter((t) => member(t, "CEO & Bilionários")).sort(popular)[0];
  highlights = [...new Set([best, ...candidates].filter(Boolean))].slice(0, 5);
}
function renderHero() {
  const t = highlights[heroIndex] || highlights[0],
    words = t.title.split(" "),
    accent = words.pop();
  const caption = VARIANT === "b" ? "Começar grátis" : "Assistir Grátis Agora";
  const image = $("#heroImg img");
  if (image?.dataset.id !== t.id) {
    const fresh = new Image();
    fresh.alt = "";
    fresh.fetchPriority = "high";
    fresh.dataset.id = t.id;
    fresh.src = window.__ASSETS__?.[t.banner || t.poster] || t.banner || t.poster;
    $("#heroImg").replaceChildren(fresh);
  }
  $(".hero").dataset.id = t.id;
  $(".hero").classList.toggle("compact-art", !t.banner || t.layout === "portrait");
  const meta = [t.format || t.year, format(t), series(t) ? promo(t) : "Prévia de " + sec() + "s"];
  $("#heroContent").innerHTML =
    `<p class="eyebrow">${icon("crown")}${VARIANT === "b" ? "Planos desde R$ 5" : t.layout === "portrait" ? "Novelinha em destaque" : "Dorama em destaque"}</p>
  <h1 class="${t.title.length > 15 ? "long" : ""}">${esc(words.join(" "))} <em>${esc(accent)}</em></h1>
  <div class="meta">${meta.map((m) => "<span>" + esc(m) + "</span>").join("")}</div>
  <p class="hook">${esc(t.hook || t.synopsis)}</p>
  <div class="actions"><button class="btn primary" data-watch="${t.id}" aria-label="Assistir grátis agora · ${esc(t.title)}">${icon("play")}${caption}</button>${favButton(t, "btn glass")}</div>`;
  $("#dots").innerHTML = highlights
    .map(
      (v, i) =>
        `<button data-index="${i}" aria-label="Mostrar ${esc(v.title)}" aria-pressed="${heroIndex === i}"></button>`,
    )
    .join("");
}
function changeSlide(offset) {
  const n = highlights.length;
  heroIndex = (heroIndex + offset + n) % n;
  renderHero();
}
function collection(theme) {
  if (theme === "Destaques") {
    const picked = [
      "marido-bilionario",
      "rainha-das-lagrimas",
      "beijo-explosivo",
      "como-conquistar-um-coroa",
      "secretaria-kim",
      "os-lucros-do-amor",
      "fazendeiro-pai-solteiro",
      "sorriso-real",
      "ceu-se-render",
      "amor-no-contrato",
      "tv-249054",
      "oficial-lee",
    ];
    return [
      ...new Set([...picked.map((k) => byID.get(k)).filter(Boolean), ...titles.filter((t) => opens(t) > 0)]),
    ].sort(popular);
  }
  const a = titles.filter((t) => member(t, theme));
  if (theme === "Lançamentos") a.sort((x, y) => y.year - x.year);
  if (theme === "Doramas") a.sort((x, y) => Number(!x.alias) - Number(!y.alias));
  return a;
}
function renderHome() {
  renderHero();
  $("#quick").innerHTML = chips(homeTheme, "home");
  if (homeTheme !== "Tudo") {
    const list = collection(homeTheme);
    $("#rows").innerHTML =
      `<section class="row"><div class="row-head"><h2>${headings[homeTheme] || esc(homeTheme)}</h2><button class="link" data-all="${esc(homeTheme)}">Ver tudo ${icon("right")}</button></div><div class="grid">${list
        .slice(0, 12)
        .map((t) => card(t))
        .join("")}</div></section>`;
  } else {
    let html = row("Vistos recentemente", resume().slice(0, 12));
    for (const theme of [
      "Destaques",
      "CEO & Bilionários",
      "Casamento por contrato",
      "Vingança amorosa",
      "Doramas",
      "Novelinhas",
      "Romance proibido",
      "Lançamentos",
      "Melodrama",
    ]) {
      const items = collection(theme).slice(0, 12);
      if (items.length) html += row(headings[theme], items, theme);
    }
    $("#rows").innerHTML = html;
  }
  railControls();
}
function empty(title, message) {
  return `<div class="empty"><h3>${esc(title)}</h3><p>${esc(message)}</p><button class="btn glass" data-all="Tudo">Explorar tudo</button></div>`;
}
function renderList() {
  $("#history").innerHTML = row("Vistos recentemente", resume());
  $("#myList").innerHTML =
    titles
      .filter((t) => favorites.has(t.id))
      .map(card)
      .join("") || empty("Guarde suas próximas histórias", "Toque no coração de uma capa para salvar aqui.");
  railControls();
}
function explore() {
  const f = filters;
  $("#filters").innerHTML = chips(f.theme, "theme");
  $("#query").value = f.q;
  $("#sort").value = f.sort;
  $("#type").value = f.kind;
  let list = results(f.q).filter(
    (t) =>
      (f.theme === "Destaques" ? collection("Destaques").includes(t) : member(t, f.theme)) &&
      (!f.kind || t.kind === f.kind),
  );
  if (!f.sort && f.theme === "Lançamentos") list.sort((a, b) => b.year - a.year);
  if (f.sort === "az") list.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  if (f.sort === "year") list.sort((a, b) => (b.year || 0) - (a.year || 0));
  if (f.sort === "short")
    list.sort((a, b) => (a.seasons?.flat().length || 1) - (b.seasons?.flat().length || 1));
  $("#result").textContent = plural(list.length, "história");
  $("#clear").hidden = !(f.q || f.kind || f.sort || f.theme !== "Tudo");
  $("#grid").innerHTML = list.length
    ? list.slice(0, f.shown).map(card).join("")
    : empty("Nenhum resultado", "Tente outro título ou mude os filtros.");
  $("#more").hidden = f.shown >= list.length;
}
function setFilter(what, value) {
  filters[what] = value;
  filters.shown = 24;
  explore();
}
function showAll(theme = "Tudo", q = "") {
  Object.assign(filters, { theme, q, kind: "", sort: "", shown: 24 });
  if (view === "explorar") {
    explore();
    scrollTo(0, 0);
  } else location.hash = "#/explorar";
}
function search() {
  const q = $("#search").value.trim(),
    list = (q ? results(q) : titles).slice(0, q ? 14 : 6);
  $("#searchItems").innerHTML =
    '<p class="muted">' +
    (q ? "Resultados" : "Sugestões para você") +
    "</p>" +
    list
      .map(
        (t) =>
          `<button class="result-item" data-open="${t.id}"><img src="${asset(t.poster)}" width="44" height="64" alt=""><span class="result-copy"><b>${esc(t.title)}</b><small>${esc(info(t))}</small></span>${icon("right")}</button>`,
      )
      .join("") +
    (list.length
      ? q
        ? '<button class="btn glass center-btn" data-full-search>Ver todos os resultados</button>'
        : ""
      : empty("Não encontramos essa história", "Tente “CEO”, “contrato” ou “dorama”."));
}
function checkout(p, compact = false) {
  const label = compact ? p.name + " · " + p.price : "Escolher " + p.name;
  return `<a class="btn ${p.featured ? "primary" : "glass"}" data-checkout="${esc(p.id)}" href="${esc(checkoutUrl(p.checkout))}" rel="noopener noreferrer">${esc(label)}${icon("right")}</a>`;
}
function renderPlans() {
  $("#plans").innerHTML = DATA.plans
    .map(
      (
        p,
      ) => `<article class="plan ${p.featured ? "best" : ""}"><div class="plan-title"><h2>${esc(p.name)}</h2>${p.featured ? "<strong>Para maratonar</strong>" : ""}</div>
 <div class="price">${esc(p.price)}</div><p>${esc(p.anchor)}</p><ul>${p.features.map((f) => "<li>" + icon("check") + esc(f) + "</li>").join("")}</ul>${checkout(p)}</article>`,
    )
    .join("");
  $("#included").textContent =
    "A oferta inclui acesso às histórias do catálogo durante o período escolhido. O acesso após o pagamento segue as instruções de entrega da Lowify.";
  $("#freeInfo").textContent = "Veja os primeiros " + free() + " episódios de cada série sem cadastro. ";
  $("#plans").insertAdjacentHTML(
    "beforebegin",
    '<p class="scope">Experimente ' +
      free() +
      " episódios por série antes de escolher seu plano. Filmes e novelinhas em vídeo único têm prévia de até " +
      sec() +
      " segundos.</p>",
  );
}
function currentURL() {
  const u = new URL(location.href);
  for (const k of ["filme", "temporada", "ep"]) u.searchParams.delete(k);
  return u;
}
function detailURL() {
  const u = currentURL(),
    { t, season, episode } = active;
  u.searchParams.set("filme", slug(t));
  if (t.seasons && (episode !== 1 || season !== 1)) {
    u.searchParams.set("temporada", season);
    u.searchParams.set("ep", episode);
  }
  return u;
}
function remember(time = 0) {
  if (!active) return;
  const { t, season, episode } = active;
  progress[t.id] = { at: Date.now(), season, episode, time: Math.max(0, Math.min(sec(), Number(time) || 0)) };
  store.put("progress", progress);
}
function stopPlayer() {
  $("#stage")?.classList.remove("watching");
  clearInterval(playerTimer);
  playerTimer = null;
  const v = $("#video");
  if (v) {
    if (v.currentTime > 0) remember(v.currentTime);
    v.pause();
    v.removeAttribute("src");
    v.load();
  }
  $("#frame")?.remove();
}
function previewFailed() {
  if (!active || !$("#stage")) return;
  stopPlayer();
  $("#stage").innerHTML =
    '<div class="failed"><p>O vídeo não carregou. Confira a conexão ou escolha outra história.</p><button class="btn glass" data-replay>Tentar de novo</button></div>';
  $("#status").textContent = "Vídeo indisponível";
}
const free = () => DATA.site.freeEpisodes;
const series = (t) => Catalog.serial(t);
function blocked(t, season, ep) {
  return Catalog.locked(t, season, ep, free());
}
function numberOfFree(t) {
  return Math.min(free(), t.seasons.flat().length);
}
function promo(t) {
  return series(t) ? plural(numberOfFree(t), "episódio grátis", "episódios grátis") : "Prévia grátis";
}
function choosePlan(id) {
  const p = DATA.plans.find((plan) => plan.id === id);
  if (!p) return;
  const cta = $("#buy");
  cta.href = checkoutUrl(p.checkout);
  cta.dataset.checkout = p.id;
  cta.innerHTML = icon("lock") + " Desbloquear por " + esc(p.price) + icon("right");
  cta.setAttribute("aria-label", "Desbloquear por " + p.price + " no plano " + p.name + " via Pix");
}
function closeWall(fromHistory = false) {
  const wall = $("#paywall");
  if (!wall.open) return;
  if (!fromHistory && history.state?.overlay === "paywall") {
    history.back();
    return;
  }
  wall.close();
  $("#blockedStory").replaceChildren();
}
function showWall(season, episode) {
  if (!active || $("#paywall").open) return;
  const { t } = active;
  stopPlayer();
  stageCover();
  const key = series(t) ? "T" + season + " · Episódio " + episode : "História completa";
  const wall = $("#paywall");
  $("#blockedStory").innerHTML =
    `<img src="${asset(t.poster)}" width="72" height="108" alt="Capa de ${esc(t.title)}"><div><strong>${icon("lock")} ${key}</strong><h3>${esc(t.title)}</h3></div>`;
  $("#wallTitle").textContent = series(t) ? "O segredo vai ser revelado agora!" : "Continue de onde parou";
  $("#wallHint").textContent = series(t)
    ? "Desbloqueie todos os episódios para continuar."
    : "Escolha seu plano para assistir à história completa.";
  const main = DATA.plans.find((p) => p.featured) || DATA.plans[0];
  $("#offers").innerHTML =
    "<legend>Escolha o tempo de acesso</legend>" +
    DATA.plans
      .map(
        (p) => `
  <label class="choice ${p.featured ? "recommended" : ""}">
   <input type="radio" name="plan" value="${esc(p.id)}" ${p.id === main.id ? "checked" : ""}>
   <span class="choice-label"><b>${esc(p.name)}</b> ${p.featured ? '<span class="gold">Recomendado</span>' : ""}<small>${esc(p.anchor)}</small></span>
   <strong>${esc(p.price)}</strong>
  </label>`,
      )
      .join("");
  choosePlan(main.id);
  const u = detailURL();
  if (series(t)) {
    u.searchParams.set("temporada", season);
    u.searchParams.set("ep", episode);
  }
  if (history.state?.overlay !== "paywall") history.pushState({ overlay: "paywall", season, episode }, "", u);
  wall.showModal();
  wall.scrollTop = 0;
  trackEvent(
    "PreviewLocked",
    { content_ids: [t.id], content_name: t.title, season, episode },
    "PreviewLocked:" + t.id + ":" + season + ":" + episode,
  );
}
function goNext() {
  if (!active) return;
  const { t, season, episode } = active;
  const next = Catalog.next(t, season, episode);
  if (next) selectEpisode(next.season, next.episode, true);
}
function nextButton() {
  const { t, season, episode } = active;
  const next = series(t) && Catalog.next(t, season, episode),
    box = $("#next");
  box.hidden = !next;
  if (next) {
    const locked = blocked(t, next.season, next.episode);
    box.innerHTML =
      icon(locked ? "lock" : "play") + (locked ? "Desbloquear" : "Próximo") + " · Episódio " + next.episode;
    box.classList.toggle("premium-next", locked);
  }
}
function startPreview(replay = false) {
  const { t, season, episode } = active;
  if (blocked(t, season, episode)) {
    showWall(season, episode);
    return;
  }
  const stage = $("#stage"),
    status = $("#status");
  const episodic = series(t);
  const saved = replay || episodic ? 0 : Number(progress[t.id]?.time) || 0;
  stopPlayer();
  $(".playback .link").hidden = false;
  if (!episodic && saved >= sec() && !replay) {
    showWall(1, 1);
    return;
  }
  const media = Catalog.player(DATA.site, t, season, episode);
  stage.classList.add("watching");
  const directEpisode = t.videoFiles?.[season - 1]?.[episode - 1];
  status.textContent = "Carregando vídeo…";
  if (t.sourceUrl || directEpisode) {
    stage.innerHTML =
      '<video id="video" controls playsinline disablepictureinpicture controlslist="nodownload" preload="metadata"></video>';
    const v = $("#video");
    v.poster = window.__ASSETS__?.[t.poster] || t.poster;
    const live = () => v.isConnected && v.hasAttribute("src");
    const finish = () => {
      if (!live()) return;
      if (episodic) {
        goNext();
        return;
      }
      stopPlayer();
      remember(sec());
      showWall(1, 1);
    };
    const update = () => {
      if (!live()) return;
      if (!episodic && v.currentTime >= sec()) {
        finish();
        return;
      }
      status.textContent = episodic
        ? "T" + season + " · Episódio " + episode + " grátis"
        : "Prévia · " + Math.ceil(sec() - v.currentTime) + "s restantes";
      if (!saveTime || Date.now() - saveTime > 1000) {
        saveTime = Date.now();
        remember(v.currentTime);
      }
    };
    v.onloadedmetadata = () => {
      if (live() && saved > 2 && saved < sec()) v.currentTime = saved;
    };
    v.onplaying = () => {
      if (!live()) return;
      trackEvent(
        "PreviewPlay",
        { content_ids: [t.id], content_name: t.title, season, episode },
        "PreviewPlay:" + t.id + ":" + season + ":" + episode,
      );
      update();
    };
    v.onpause = () => {
      if (live() && v.currentTime > 0) remember(v.currentTime);
    };
    v.ontimeupdate = v.onseeking = update;
    v.onended = finish;
    v.onerror = () => {
      if (live()) previewFailed();
    };
    v.src = directEpisode || media;
    v.play().catch(() => {
      if (live()) status.textContent = "Toque no vídeo para assistir";
    });
    return;
  }
  // O iframe não expõe eventos de mídia. Nas séries, o avanço é feito pelo botão Próximo.
  stage.innerHTML = '<div class="loading">Abrindo o player…</div>';
  const frame = document.createElement("iframe");
  frame.id = "frame";
  frame.title = (episodic ? "Episódio " + episode + " de " : "Prévia de ") + t.title;
  frame.allow = "autoplay; fullscreen; picture-in-picture";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "no-referrer";
  frame.src = media;
  frame.addEventListener(
    "load",
    () => {
      if (!frame.isConnected) return;
      stage.querySelector(".loading")?.remove();
      clearTimeout(playerTimer);
      remember();
      trackEvent(
        "PreviewOpen",
        { content_ids: [t.id], content_name: t.title, season, episode },
        "PreviewOpen:" + frame.src,
      );
      if (episodic) {
        status.textContent = "T" + season + " · Episódio " + episode + " grátis";
        return;
      }
      const until = Date.now() + sec() * 1000;
      const tick = () => {
        if (!frame.isConnected) return;
        const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
        if (left === 0) {
          showWall(1, 1);
          return;
        }
        status.textContent = "Prévia externa · " + left + "s restantes";
      };
      playerTimer = setInterval(tick, 500);
      tick();
    },
    { once: true },
  );
  frame.onerror = () => {
    if (frame.isConnected) previewFailed();
  };
  stage.append(frame);
  playerTimer = setTimeout(() => {
    if (frame.isConnected) previewFailed();
  }, 35000);
}
function stageCover() {
  const { t, season, episode } = active;
  $(".playback .link").hidden = true;
  const message = series(t)
    ? "Assistir · T" + season + " E" + episode
    : !series(t) && progress[t.id]?.time >= sec()
      ? "Rever prévia"
      : t.sourceUrl && progress[t.id]?.time > 3
        ? "Continuar prévia"
        : "Assistir prévia";
  $("#stage").innerHTML =
    `<button class="cover" data-start aria-label="${esc(message)} de ${esc(t.title)}"><img src="${asset(t.banner || t.poster)}" alt=""><span>${icon("play")}</span><strong>${esc(message)}</strong><small>${series(t) ? promo(t) : "Até " + sec() + "s grátis"}</small></button>`;
  $("#status").textContent = series(t)
    ? "T" + season + " · Episódio " + episode + " grátis"
    : t.sourceUrl
      ? "Dublado · Prévia grátis"
      : "Player externo · Até " + sec() + "s";
  nextButton();
}
function episodePicker() {
  const { t, season, episode } = active;
  if (!series(t)) return;
  const picker = $("#episodes"),
    selected = Number($("#season")?.value) || season;
  const eps = t.seasons[selected - 1];
  picker.innerHTML = `<div class="episode-nav"><h3>Episódios</h3>${t.seasons.length > 1 ? `<select id="season" aria-label="Escolher temporada">${t.seasons.map((s, i) => `<option value="${i + 1}" ${i + 1 === selected ? "selected" : ""}>Temporada ${i + 1}</option>`).join("")}</select>` : `<span>${promo(t)}</span>`}</div>
 <div class="episodes">${eps
   .map((n) => {
     const paid = blocked(t, selected, n);
     return `<button data-episode="${n}" data-season="${selected}" class="${paid ? "locked" : ""}" aria-label="Episódio ${n} ${paid ? "bloqueado" : "grátis"}" aria-pressed="${selected === season && episode === n}">${paid ? icon("lock") : ""}${n}</button>`;
   })
   .join("")}</div>`;
  const current = $(".episodes [aria-pressed=true]");
  if (current) current.parentElement.scrollTop = current.offsetTop - current.parentElement.offsetTop;
}
function selectEpisode(season, episode, play = false) {
  if (!active?.t.seasons?.[season - 1]?.includes(episode)) return;
  if (blocked(active.t, season, episode)) {
    showWall(season, episode);
    return;
  }
  stopPlayer();
  Object.assign(active, { season, episode });
  history.replaceState({ overlay: "detail" }, "", detailURL());
  episodePicker();
  stageCover();
  if (play) {
    $("#detail").scrollTop = 0;
    startPreview();
  }
}
function openTitle(t, play = false, params = null) {
  if (!t) return;
  const dialog = $("#detail"),
    wasOpen = dialog.open || $("#finder").open;
  if (!wasOpen) {
    lastFocus = document.activeElement;
    scrollPos = scrollY;
  }
  if ($("#finder").open) $("#finder").close();
  stopPlayer();
  const p =
    params?.has("ep") || params?.has("temporada")
      ? { season: Number(params.get("temporada")), episode: Number(params.get("ep")) }
      : progress[t.id];
  let season = t.seasons?.[p?.season - 1] ? Number(p.season) : 1;
  let episode = t.seasons?.[season - 1]?.includes(p?.episode) ? p.episode : t.seasons?.[season - 1]?.[0] || 1;
  const target = blocked(t, season, episode) ? { season, episode } : null;
  if (target) {
    season = 1;
    episode = 1;
  }
  active = { t, season, episode };
  history[wasOpen || history.state?.overlay ? "replaceState" : "pushState"](
    { overlay: "detail" },
    "",
    detailURL(),
  );
  trackEvent(
    "ViewContent",
    { content_ids: [t.id], content_name: t.title, content_type: "product", content_category: label(t) },
    "ViewContent:" + t.id,
  );
  const matched = titles
    .filter((other) => other !== t)
    .sort((a, b) => overlap(b) - overlap(a))
    .slice(0, 8);
  function overlap(other) {
    return t.themes.reduce((n, key) => n + (member(other, key) ? 1 : 0), 0) + (other.kind === t.kind ? 1 : 0);
  }
  $("#detailBody").innerHTML = `<div class="detail-top ${t.layout === "portrait" ? "vertical" : ""}">
 <div class="media"><div id="stage"></div><div class="between playback"><span id="status"></span><button class="link" data-reload aria-label="Recarregar prévia">${icon("reload")} Recarregar</button></div><button id="next" class="btn glass" data-next hidden></button></div>
 <div class="details"><p class="eyebrow">${esc(label(t))}${t.origin ? " · " + esc(t.origin) : ""}</p>
 <h2 id="detailTitle">${esc(t.title)}</h2>
 <div class="meta">${[t.year || t.format, series(t) ? format(t) : t.duration || "Vídeo único", t.themes.includes("Romance") ? "Romance" : "Drama"].map((x) => "<span>" + esc(x) + "</span>").join("")}</div>
 <p class="synopsis">${esc(t.synopsis)}</p>
 <div class="actions">${favButton(t, "btn glass")}<button class="circle" data-copy title="Copiar link" aria-label="Copiar link da história">${icon("copy")}</button></div>
 <div id="episodes"></div>
 ${series(t) ? '<p class="note">Use os botões de episódio do Drama Flix para avançar. O player externo pode exibir anúncios.</p>' : '<a class="btn primary" href="#/planos" data-plans>' + icon("crown") + " Planos a partir de R$ 5</a>"}
 <span class="feedback" role="status"></span></div></div>
 <div class="related">${row("Você também pode gostar", matched)}</div>`;
  stageCover();
  if (!dialog.open) dialog.showModal();
  episodePicker();
  dialog.scrollTop = 0;
  railControls();
  if (target) showWall(target.season, target.episode);
  else if (play) startPreview();
}
function finder() {
  lastFocus = document.activeElement;
  scrollPos = scrollY;
  history.pushState({ overlay: "finder" }, "", currentURL());
  $("#search").value = "";
  $("#suggestions").innerHTML = chips("", "suggest", [
    "Doramas",
    "CEO & Bilionários",
    "Romance",
    "Vingança amorosa",
  ]);
  search();
  $("#finder").showModal();
  $("#search").focus();
}
function closeDialog() {
  if (history.state?.overlay) {
    history.back();
    return;
  }
  hideDialogs();
}
function hideDialogs() {
  if (!document.querySelector("dialog[open]")) return;
  if ($("#paywall").open) closeWall(true);
  stopPlayer();
  active = null;
  $$("dialog[open]").forEach((d) => d.close());
  $("#detailBody").replaceChildren();
  if (view === "lista") renderList();
  if (view === "inicio" && homeTheme === "Tudo") {
    const item = $('#rows [data-all="Destaques"]')?.closest(".row");
    if (item) {
      const offset = item.querySelector(".rail").scrollLeft;
      item.outerHTML = row(headings.Destaques, collection("Destaques").slice(0, 12), "Destaques");
      $('#rows [data-all="Destaques"]').closest(".row").querySelector(".rail").scrollLeft = offset;
      railControls();
    }
  }
  if (view === "inicio" && $("#rows .rail") && resume().length) {
    const box = $("#rows");
    const first = box.querySelector(".row");
    if (first?.querySelector("h2").textContent === "Vistos recentemente") first.remove();
    box.insertAdjacentHTML("afterbegin", row("Vistos recentemente", resume().slice(0, 12)));
    railControls();
  }
  scrollTo(0, scrollPos);
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
}
function renderRoute() {
  const path = location.hash.replace(/^#\/?/, "").split("?")[0];
  view =
    { catalogo: "explorar", favoritos: "lista", faq: "planos", porque: "planos" }[path] ||
    (["planos", "lista", "explorar"].includes(path) ? path : "inicio");
  document.body.dataset.view = view;
  $$("[data-panel]").forEach((el) => (el.hidden = el.dataset.panel !== view));
  $$("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === view;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (view === "inicio") {
    heroOrder();
    heroIndex = 0;
    renderHome();
  }
  if (view === "explorar") explore();
  if (view === "lista") renderList();
  document.title = {
    inicio: "Drama Flix — Doramas, novelinhas e romances",
    lista: "Minha lista · Drama Flix",
    planos: "Planos · Drama Flix",
    explorar: "Explorar · Drama Flix",
  }[view];
  scrollTo(0, 0);
  if (path === "faq") $(".faq").scrollIntoView();
}
function bind() {
  let pending = null;
  function leaveFor(fn) {
    if (!document.querySelector("dialog[open]")) {
      fn();
      return;
    }
    pending = fn;
    closeDialog();
  }
  window.addEventListener("popstate", () => {
    if ($("#paywall").open && history.state?.overlay === "detail") {
      closeWall(true);
      return;
    }
    if (history.state?.overlay === "paywall" && active) {
      showWall(history.state.season, history.state.episode);
      return;
    }
    if (document.querySelector("dialog[open]")) hideDialogs();
    if (pending) {
      const cb = pending;
      pending = null;
      cb();
      return;
    }
    if (history.state?.overlay === "detail") {
      const u = new URL(location.href),
        t = resolve(u.searchParams.get("filme"));
      if (t) openTitle(t, false, u.searchParams);
    } else if (history.state?.overlay === "finder") {
      $("#finder").showModal();
      $("#search").focus();
    }
  });
  window.addEventListener("hashchange", () => {
    hideDialogs();
    renderRoute();
  });
  window.addEventListener("resize", railControls);
  function header() {
    $("#header").classList.toggle("scrolled", scrollY > 24);
  }
  header();
  window.addEventListener("scroll", header, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !document.querySelector("dialog[open]") &&
      !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)
    ) {
      e.preventDefault();
      finder();
    }
  });
  $$("dialog").forEach((d) => {
    d.oncancel = (e) => {
      e.preventDefault();
      d.id === "paywall" ? closeWall() : closeDialog();
    };
    d.addEventListener("click", (e) => {
      if (e.target === d && e.target.getBoundingClientRect) {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          if (d.id === "paywall") closeWall();
          else closeDialog();
        }
      }
    });
  });
  $("#search").oninput = search;
  $("#search").onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      leaveFor(() => showAll("Tudo", $("#search").value));
    }
  };
  $("#query").oninput = (e) => setFilter("q", e.target.value);
  $("#type").onchange = (e) => setFilter("kind", e.target.value);
  $("#sort").onchange = (e) => setFilter("sort", e.target.value);
  $("#clear").onclick = () => showAll();
  $("#more").onclick = () => {
    filters.shown += 24;
    explore();
  };
  $("#detail").onchange = (e) => {
    if (e.target.id === "season") episodePicker();
  };
  $("#offers").onchange = (e) => choosePlan(e.target.value);
  let start;
  $(".hero").addEventListener(
    "touchstart",
    (e) => {
      start = e.touches[0];
    },
    { passive: true },
  );
  $(".hero").addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 1.7 * Math.abs(dy)) changeSlide(dx > 0 ? -1 : 1);
      start = null;
    },
    { passive: true },
  );
  document.addEventListener("click", async (e) => {
    const button = e.target.closest("a,button");
    if (!button) return;
    const d = button.dataset;
    if (d.checkout) {
      const p = DATA.plans.find((x) => x.id === d.checkout),
        now = Date.now();
      if (p && now - lastCheckoutAt > 2000) {
        lastCheckoutAt = now;
        const value = Number(p.price.replace(/[^0-9,]/g, "").replace(",", "."));
        trackEvent(
          "InitiateCheckout",
          {
            content_ids: [p.id],
            content_name: "Drama Flix " + p.name,
            content_type: "product",
            value,
            currency: "BRL",
          },
          "InitiateCheckout:" + p.id + now,
        );
      }
    } else if ("next" in d) goNext();
    else if ("closeWall" in d) closeWall();
    else if ("plans" in d) {
      e.preventDefault();
      leaveFor(() => (location.hash = "#/planos"));
    } else if ("close" in d) closeDialog();
    else if ("search" in d) finder();
    else if ("fullSearch" in d) leaveFor(() => showAll("Tudo", $("#search").value));
    else if (d.suggest) leaveFor(() => showAll(d.suggest));
    else if (d.all) leaveFor(() => showAll(d.all));
    else if (d.open || d.watch) {
      const chosen = byID.get(d.open || d.watch);
      clicks[chosen.id] = opens(chosen) + 1;
      store.put("opens", clicks);
      openTitle(chosen, !!d.watch);
    } else if (d.fav) toggleFav(byID.get(d.fav));
    else if (d.theme) setFilter("theme", d.theme);
    else if (d.home) {
      homeTheme = d.home;
      renderHome();
      if (innerWidth <= 700)
        $("#quick").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    } else if (d.rail) {
      const rail = button.closest(".row").querySelector(".rail");
      rail.scrollBy({
        left: Number(d.rail) * rail.clientWidth * 0.86,
        behavior: reduced ? "auto" : "smooth",
      });
    } else if (d.slide) changeSlide(Number(d.slide));
    else if (d.index) {
      changeSlide(Number(d.index) - heroIndex);
      $("#dots [aria-pressed=true]").focus({ preventScroll: true });
    } else if ("start" in d || "replay" in d || "reload" in d)
      startPreview("replay" in d || (!series(active.t) && progress[active.t.id]?.time >= sec()));
    else if (d.episode) selectEpisode(Number(d.season), Number(d.episode), true);
    else if ("copy" in d) {
      const href = detailURL();
      href.search = "";
      href.hash = "";
      href.searchParams.set("filme", slug(active.t));
      if (active.t.seasons) {
        href.searchParams.set("temporada", active.season);
        href.searchParams.set("ep", active.episode);
      }
      if (location.protocol === "file:" || window.__DRAMA_FLIX_DATA__) {
        href.protocol = "https:";
        href.host = "dramascomflix.online";
        href.pathname = "/";
      }
      const value = location.protocol === "file:" ? "https://dramascomflix.online/" + href.search : href.href;
      const feedback = $(".feedback");
      try {
        await navigator.clipboard.writeText(value);
        feedback.textContent = "Link copiado!";
      } catch {
        feedback.textContent = value;
      }
    } else if (button.getAttribute("href") === "#/inicio") {
      homeTheme = "Tudo";
      if (view === "inicio") {
        heroOrder();
        heroIndex = 0;
        renderHome();
        scrollTo(0, 0);
      }
    } else if (d.nav === view) scrollTo(0, 0);
  });
  window.addEventListener("offline", () => toast("Você está offline. Os vídeos precisam de internet."));
  window.addEventListener("online", () => toast("Conexão restabelecida."));
  window.addEventListener("pagehide", () => {
    if (active) {
      stopPlayer();
      stageCover();
    }
  });
}
async function init() {
  try {
    DATA = await Catalog.load(window.__DRAMA_FLIX_DATA__);
    titles = DATA.titles;
    byID = new Map(titles.map((t) => [t.id, t]));
    if (!titles.length || !DATA.site.highlights.every((id) => byID.has(id)))
      throw Error("Catálogo incompleto");
    titles.forEach((t) => (t.key = searchKey(t)));
    $("#type").insertAdjacentHTML(
      "beforeend",
      [...new Set(titles.map((t) => t.kind))].map((k) => "<option>" + esc(k) + "</option>").join(""),
    );
    const link = new URL(location.href),
      key = link.searchParams.get("filme");
    if (key || history.state?.overlay) history.replaceState(null, "", currentURL());
    heroOrder();
    initTracking();
    renderPlans();
    favCount();
    bind();
    renderRoute();
    if (key) {
      const t = resolve(key);
      if (t) openTitle(t, Boolean(t.sourceUrl), link.searchParams);
      else toast("História não encontrada. Veja outros destaques.");
    }
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && !window.__DRAMA_FLIX_DATA__)
      navigator.serviceWorker.register("./sw.js").catch(() => {});
  } catch (error) {
    console.error(error);
    $$("[data-panel]").forEach((p) => (p.hidden = true));
    $("#error").hidden = false;
    $("#retry").onclick = () => location.reload();
  }
}
document.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallback) return;
    img.dataset.fallback = "true";
    img.classList.add("fallback");
    img.src = window.__ASSETS__?.["assets/img/logo.svg"] || "assets/img/logo.svg";
  },
  true,
);
init();
