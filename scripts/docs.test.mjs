// `npm test` : la documentation, sans dépendance (node:test). Le build vérifie
// le sommaire ; ici, la recherche et les liens entre pages.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { chercher } from "../src/lib/chercher.js";
import { ORDRE } from "../src/lib/sommaire.js";

const index = [
  { p: "Couverture", t: "", x: "Choisir la photo et le titre.", u: "/a/" },
  { p: "Exporter", t: "Les photos trop petites", x: "Une photo peut être floue à l'œil.", u: "/b/#x" },
];
const dossier = (lang) => new URL(`../src/content/docs/${lang}/`, import.meta.url);
const lire = (lang) => readdirSync(dossier(lang)).map((f) => ({ slug: f.replace(/\.md$/, ""), md: readFileSync(new URL(f, dossier(lang)), "utf8") }));

test("la recherche ignore accents, casse et ligatures", () => {
  assert.equal(chercher(index, "PETITÉS")[0].u, "/b/#x");
  assert.equal(chercher(index, "oeil")[0].u, "/b/#x");
});

test("tous les mots doivent s'y trouver, et un titre passe devant le texte", () => {
  assert.equal(chercher(index, "photo floue").length, 1);
  assert.equal(chercher(index, "photo absente").length, 0);
  assert.equal(chercher(index, "photo")[0].u, "/b/#x");
  assert.deepEqual(chercher(index, "  "), []);
});

test("aucune clé en double au sommaire", () => {
  assert.equal(new Set(ORDRE).size, ORDRE.length);
});

for (const [lang, racine] of [["en", "/docs/"], ["fr", "/fr/docs/"]]) {
  test(`liens entre pages de la documentation (${lang})`, () => {
    const pages = lire(lang);
    const slugs = new Set(pages.map((p) => p.slug));
    for (const { slug, md } of pages) {
      for (const [, prefixe, cible] of md.matchAll(/["(]((?:\/fr)?\/docs\/)([a-z0-9-]*)\/?[)"#]/g)) {
        assert.equal(prefixe, racine, `${lang}/${slug} renvoie vers l'autre langue`);
        assert.ok(!cible || slugs.has(cible), `${lang}/${slug} : ${cible} n'existe pas`);
      }
    }
  });
}
