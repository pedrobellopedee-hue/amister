"use strict";
// A mesma curadoria é aplicada na publicação, nos testes e no navegador.
// O feed público só tem IDs. Nenhum ID não revisado ganha ficha automaticamente.
const Catalog = (() => {
  const feeds = Object.freeze({ movie: "https://mgeb.space/api/movie", tv: "https://mgeb.space/api/series" });
  const originalIDs = new Set([
    "marido-bilionario",
    "como-conquistar-um-coroa",
    "ceu-se-render",
    "fazendeiro-pai-solteiro",
  ]);
  const countries = new Set(["coreia do sul", "china", "japao", "kr", "cn", "jp"]);
  const plain = (text) =>
    String(text ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const favorites = [
    "A Vida Secreta do Meu Marido Bilionário",
    "Encontrei um Marido Bilionário e Sem-Teto",
    "O Doutor que Mudou Meu Destino",
    "A Bilionária que se Casou com um Pobretão",
    "Uma Babá Milionária",
    "Herdeira por Direito, Milionária por Vingança",
    "Icônica: de Faxineira à Fashionista",
    "Quem É o Pai do Meu Bebê?",
    "O Acerto de Contas das Gêmeas Trocadas",
  ].map(plain);
  const keywords = [
    "CEO",
    "Bilionário",
    "Bilionária",
    "Milionário",
    "Milionária",
    "Magnata",
    "Chefe",
    "Casamento por contrato",
    "Casamento arranjado",
    "Marido secreto",
    "Esposa secreta",
    "Herdeira",
    "Herdeiro",
    "Vingança",
    "Divórcio",
    "Grávida",
    "Bebê secreto",
    "Babá",
    "Amor proibido",
    "Dorama",
    "K-Drama",
    "C-Drama",
    "J-Drama",
    "Romance",
    "Melodrama",
  ].map(plain);
  function priority(t) {
    return favorites.includes(plain(t.title));
  }
  function keywordsOf(t) {
    const text =
      " " + plain([t.title, t.alias, t.synopsis, ...t.genres, ...t.tags, ...t.themes].join(" ")) + " ";
    return keywords.filter((k) => text.includes(" " + k + " ") || text.includes(" " + k + "s "));
  }
  const disallowed =
    /\b(acao|action|desenhos?|esportes?|sports?|futebol|basquete|automobilismo|crime|criminal|suspense policial|policial|thriller|investigacao policial|guerra|war|terror|horror|anime|animacao|animation|documentarios?|documentary|reality|ficcao cientifica|science fiction|sci fi|scifi|slapstick|pastelao|zumbis?|apocalipse|sangrento|monstros?|faroeste|super herois?|fantasia|fantasy|gore|artes marciais|assassino em serie)\b/;
  const romance =
    /\b(romance|romantica|romantico|melodrama|paixao|apaixon\w*|amor\w*|namor\w*|esposa|noiv\w*|casamento|marido|traicao|divorcio|segundas? chances?|beijo\w*|namorados)\b/;
  const niche =
    /\b(ceo|bilionari\w*|herdeir\w*|casamento por contrato|vinganca amorosa|dorama\w*|microdrama\w*|novelinha\w*)\b/;
  function classify(t) {
    if (
      !t ||
      !t.title ||
      !t.synopsis ||
      !Array.isArray(t.tags) ||
      !Array.isArray(t.themes) ||
      !Array.isArray(t.genres)
    )
      return "Ficha incompleta";
    const genres = plain([...t.genres, ...t.tags, ...t.themes].join(" "));
    const copy = plain(t.title + " " + t.synopsis);
    if (disallowed.test(genres + " " + copy)) return "Gênero excluído";
    const original =
      originalIDs.has(t.id) &&
      t.provider === "LiteVideo" &&
      t.layout === "portrait" &&
      /^https:\/\/cdn\.litevideo\.net\/[^?#]+\.mp4$/.test(t.sourceUrl);
    if (!original) {
      if (
        !countries.has(plain(t.origin)) &&
        !(
          t.layout === "portrait" &&
          t.kind === "Novelinhas" &&
          ["eua", "us", "estados unidos", "brasil", "br"].includes(plain(t.origin))
        )
      )
        return "Origem fora do recorte";
      if (
        t.provider !== "MegaEmbed" ||
        !["tv", "movie"].includes(t.mediaType) ||
        !Number.isSafeInteger(t.tmdbId) ||
        t.tmdbId < 1
      )
        return "Identificador inválido";
      if (
        t.mediaType === "tv" &&
        (!Array.isArray(t.seasons) ||
          !t.seasons.length ||
          !t.seasons.every(
            (e) => Array.isArray(e) && e.length && e.every((n, j) => Number.isSafeInteger(n) && n === j + 1),
          ))
      )
        return "Temporada inválida";
      if (t.mediaType === "movie" && t.seasons) return "Formato inválido";
    }
    if (
      !keywordsOf(t).length ||
      !(romance.test(genres) || niche.test(genres)) ||
      !(
        romance.test(copy) ||
        niche.test(copy) ||
        priority(t) ||
        /casamento|traicao|divorcio|romance|paixao|vinganca amorosa|melodrama/.test(plain(t.tags.join(" ")))
      )
    )
      return "Sem sinal romântico";
    if (t.reviewed !== true) return "Revisão pendente";
    return "";
  }
  function curate(data, available = null) {
    if (!Array.isArray(data?.titles) || !data?.site || !Array.isArray(data.plans))
      throw Error("Catálogo inválido");
    const ids = new Set(),
      media = new Set();
    const titles = data.titles.filter((t) => {
      if (classify(t) || !/^[-a-z0-9]+$/.test(t.id) || ids.has(t.id)) return false;
      const key = t.mediaType ? t.mediaType + ":" + t.tmdbId : t.id;
      if (media.has(key) || (available && t.mediaType && !available[t.mediaType]?.has(t.tmdbId)))
        return false;
      ids.add(t.id);
      media.add(key);
      return true;
    });
    titles.sort((a, b) => Number(priority(b)) - Number(priority(a)));
    const site = { ...data.site };
    site.highlights = site.highlights.filter((id) => ids.has(id));
    if (!titles.length || !site.highlights.length) throw Error("Catálogo sem destaques disponíveis");
    if (
      !Number.isInteger(site.freeEpisodes) ||
      site.freeEpisodes < 1 ||
      site.playerOrigin !== "https://mgeb.space"
    )
      throw Error("Configuração de player inválida");
    return { ...data, site, titles };
  }
  async function json(url, timeout = 9000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
      if (!response.ok) throw Error("Resposta HTTP " + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }
  async function feedsNow() {
    const rows = await Promise.all(
      Object.entries(feeds).map(async ([type, url]) => {
        const list = await json(url, 30000);
        if (!Array.isArray(list) || !list.length || list.some((v) => !Number.isSafeInteger(v) || v < 1))
          throw Error("Feed inválido de " + type);
        return [type, new Set(list)];
      }),
    );
    return Object.fromEntries(rows);
  }
  async function load(inline) {
    const data = inline || (await json("data/catalog.json"));
    const available = Object.fromEntries(
      Object.keys(feeds).map((type) => [type, new Set(data.availability?.[type] || [])]),
    );
    return curate(data, available);
  }
  function position(t, season, ep) {
    if (
      !t.seasons ||
      !Number.isSafeInteger(season) ||
      !Number.isSafeInteger(ep) ||
      season < 1 ||
      !t.seasons[season - 1]?.includes(ep)
    )
      return null;
    return t.seasons.slice(0, season - 1).reduce((n, s) => n + s.length, 0) + ep;
  }
  function serial(t) {
    return t.kind === "Séries" && !!t.seasons;
  }
  function locked(t, season, ep, free) {
    const number = position(t, season, ep);
    return serial(t) && (number === null || number > free);
  }
  function next(t, season, ep) {
    if (position(t, season, ep) === null) return null;
    if (t.seasons[season - 1].includes(ep + 1)) return { season, episode: ep + 1 };
    if (t.seasons[season]) return { season: season + 1, episode: 1 };
    return null;
  }
  function player(site, t, season, ep) {
    if (classify(t)) throw Error("Título fora do catálogo");
    if (
      t.mediaType === "tv" &&
      (position(t, season, ep) === null || locked(t, season, ep, site.freeEpisodes))
    )
      throw Error("Episódio indisponível");
    if (!t.mediaType) return t.sourceUrl;
    return (
      site.playerOrigin +
      "/embed/" +
      t.tmdbId +
      (t.mediaType === "tv" ? "/" + season + "/" + ep : "") +
      "#color:f63378"
    );
  }
  return Object.freeze({
    priority,
    keywordsOf,
    feeds,
    feedsNow,
    load,
    curate,
    classify,
    position,
    serial,
    locked,
    next,
    player,
  });
})();
if (typeof module !== "undefined" && module.exports) module.exports = Catalog;
