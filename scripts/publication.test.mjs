// `npm test` : la règle de publication du blog, sans dépendance (node:test).
import test from "node:test";
import assert from "node:assert/strict";
import { estPublie, publies, recents, minutesDeLecture } from "../src/lib/publication.js";

const maintenant = new Date("2026-12-22T06:00:00Z");
const jour = (s) => new Date(`${s}T00:00:00Z`);

test("un article daté d'hier est publié, un article daté du mois prochain non", () => {
  assert.equal(estPublie({ date: jour("2026-12-21") }, maintenant), true);
  assert.equal(estPublie({ date: jour("2027-01-22") }, maintenant), false);
});

test("le jour même, à minuit UTC, l'article est déjà publié", () => {
  assert.equal(estPublie({ date: jour("2026-12-22") }, maintenant), true);
  assert.equal(estPublie({ date: jour("2026-12-22") }, new Date("2026-12-21T23:59:59Z")), false);
});

test("un brouillon n'est jamais publié, même daté d'hier", () => {
  assert.equal(estPublie({ draft: true, date: jour("2026-12-21") }, maintenant), false);
  assert.equal(estPublie({ draft: false, date: jour("2026-12-21") }, maintenant), true);
});

test("publies filtre et trie du plus récent au plus ancien", () => {
  const liste = [
    { id: "a", date: jour("2026-11-03") },
    { id: "b", date: jour("2026-12-15") },
    { id: "c", date: jour("2027-02-01") },
    { id: "d", draft: true, date: jour("2026-12-01") },
  ];
  assert.deepEqual(publies(liste, maintenant).map((a) => a.id), ["b", "a"]);
});

test("recents ne garde que les sept derniers jours", () => {
  const liste = [
    { id: "a", date: jour("2026-12-21") },
    { id: "b", date: jour("2026-12-16") },
    { id: "c", date: jour("2026-12-15") }, // mardi dernier : déjà annoncé
  ];
  assert.deepEqual(recents(liste, 7, maintenant).map((a) => a.id), ["a", "b"]);
});

test("minutesDeLecture : au moins une, 220 mots par minute", () => {
  assert.equal(minutesDeLecture(""), 1);
  assert.equal(minutesDeLecture("mot ".repeat(660)), 3);
});
