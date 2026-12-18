// Executar antes de publicar. Node 20+ sem dependências.
const fs = require("node:fs"),
  path = require("node:path");
const service = require("../assets/js/catalog.js");
const file = path.join(__dirname, "../data/catalog.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));
async function main() {
  const folder = process.argv[2];
  const feeds = folder
    ? Object.fromEntries(
        [
          ["movie", "movie"],
          ["tv", "series"],
        ].map(([key, name]) => {
          const values = JSON.parse(fs.readFileSync(path.join(folder, name + ".json"), "utf8"));
          if (
            !Array.isArray(values) ||
            !values.length ||
            !values.every((n) => Number.isSafeInteger(n) && n > 0)
          )
            throw Error("Lista inválida em " + name);
          return [key, new Set(values)];
        }),
      )
    : await service.feedsNow();
  const snapshot = service.curate(data, feeds);
  const availability = {};
  for (const key of Object.keys(service.feeds)) {
    availability[key] = snapshot.titles.filter((t) => t.mediaType === key).map((t) => t.tmdbId);
    if (!availability[key].length) throw Error("Resposta incompleta. Catálogo anterior mantido.");
    console.log(key, feeds[key].size, "IDs distintos,", availability[key].length, "aprovados e disponíveis.");
  }
  data.availability = availability;
  fs.writeFileSync(file + ".tmp", JSON.stringify(data, null, 2) + "\n");
  fs.renameSync(file + ".tmp", file);
  console.log(snapshot.titles.length, "histórias disponíveis. IDs novos precisam de curadoria.");
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
