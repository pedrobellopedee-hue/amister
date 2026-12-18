const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("../assets/js/catalog.js");
const data = require("../data/catalog.json");
const base = path.join(__dirname, "..");
async function verify() {
  const allowed = await catalog.load(data);
  assert.equal(allowed.titles.length, new Set(allowed.titles.map((t) => t.id)).size);
  assert.ok(allowed.titles.length);
  const { site, titles } = allowed;
  const serials = titles.filter(catalog.serial);
  const sample = serials[0];
  for (const t of data.titles) {
    assert.equal(catalog.classify(t), "", t.title);
    assert.ok(fs.existsSync(path.join(base, t.poster)), t.poster);
    if (t.banner) assert.ok(fs.existsSync(path.join(base, t.banner)), t.banner);
    if (t.mediaType === "tv" && t.kind !== "Séries") assert.equal(t.seasons.flat().length, 1);
  }
  let free = 0,
    blocked = 0;
  for (const t of serials) {
    let ordinal = 0;
    for (const [index, season] of t.seasons.entries()) {
      for (const ep of season) {
        ordinal++;
        const number = index + 1;
        assert.equal(catalog.position(t, number, ep), ordinal);
        if (ordinal <= site.freeEpisodes) {
          assert.ok(
            catalog
              .player(site, t, number, ep)
              .startsWith("https://mgeb.space/embed/" + t.tmdbId + "/" + number + "/" + ep + "#"),
          );
          free++;
        } else {
          assert.throws(() => catalog.player(site, t, number, ep));
          blocked++;
        }
      }
    }
    assert.throws(() => catalog.player(site, t, 1, -1));
    assert.throws(() => catalog.player(site, t, 30, 1));
  }
  assert.ok(free && blocked);
  for (const t of titles.filter((t) => t.mediaType === "movie"))
    assert.ok(catalog.player(site, t, 1, 1).startsWith("https://mgeb.space/embed/" + t.tmdbId + "#"));
  for (const x of [
    "Ação",
    "Terror",
    "Anime",
    "Desenho",
    "Esportes",
    "Documentário",
    "Suspense policial",
    "Sci-Fi & Fantasy",
    "Ficção científica",
    "Slapstick",
    "Comédia pastelão",
    "Guerra",
    "Thriller",
    "Animation",
    "Crime",
    "Futebol",
  ]) {
    for (const field of ["title", "synopsis", "tags", "genres"]) {
      const value = Array.isArray(sample[field]) ? [...sample[field], x] : sample[field] + " " + x;
      assert.ok(catalog.classify({ ...sample, [field]: value }), field + " " + x);
    }
  }
  for (const bad of [
    { origin: "Estados Unidos", kind: "Filmes", mediaType: "movie", seasons: undefined },
    {
      genres: ["Comédia"],
      themes: ["Humor"],
      tags: ["Comédia"],
      title: "Férias em família",
      synopsis: "Amigos vivem confusões na praia.",
    },
    { reviewed: false },
    { seasons: [[]] },
    { tags: undefined },
    { tmdbId: null },
    { origin: "Brasil" },
    { provider: "Outro" },
  ])
    assert.ok(catalog.classify({ ...sample, ...bad }));
  const repeated = catalog.curate({ ...data, titles: [...data.titles, ...data.titles] });
  assert.equal(repeated.titles.length, data.titles.length);
  assert.ok(catalog.priority(titles[0]));
  for (const p of data.plans) {
    const u = new URL(p.checkout);
    assert.equal(u.origin, "https://pay.lowify.com.br");
    assert.ok(u.searchParams.get("product_id"));
  }
  const orig = global.fetch;
  try {
    let calls = 0;
    global.fetch = async () => {
      calls++;
      return { ok: false, status: 503 };
    };
    await assert.rejects(catalog.feedsNow());
    assert.equal(calls, 2);
    await assert.rejects(catalog.load());
    assert.equal(calls, 3);
  } finally {
    global.fetch = orig;
  }
  console.log(
    "OK",
    titles.length,
    "títulos,",
    serials.length,
    "séries,",
    free,
    "episódios livres e",
    blocked,
    "bloqueados. Curadoria, capas, links e limites de requisições validados.",
  );
}
verify().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
