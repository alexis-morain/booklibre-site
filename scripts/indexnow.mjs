// Annonce à IndexNow (Bing, Yandex, et les moteurs qui s'y reliront) les
// articles sortis dans les sept derniers jours, avec l'index de leur langue.
// Lancé par le workflow `publier` après le déploiement, jamais avant : le
// moteur vient lire l'adresse dans la minute.
//
//   node scripts/indexnow.mjs --essai    # affiche, n'envoie rien
//
// La clé est publique par construction (le fichier public/<clé>.txt prouve
// qu'on possède le site) : elle n'est pas un secret. La règle « publié » est
// celle du site (src/lib/publication.js), pas une seconde version.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { recents } from "../src/lib/publication.js";

const HOST = "booklibre.app";
const KEY = "ec3de19bab878dbe0f1afc24656b1d46";
const JOURS = 7;
const essai = process.argv.includes("--essai");

// Le frontmatter du contrat est du YAML plat : `clé: valeur`. Les listes
// (faq) ne servent pas ici, on ne les lit pas.
function frontmatter(texte) {
  const m = texte.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const ligne of m[1].split(/\r?\n/)) {
    const kv = ligne.match(/^([A-Za-z]\w*):\s*(.*?)\s*$/);
    if (kv) out[kv[1]] = kv[2].replace(/^(["'])(.*)\1$/, "$2");
  }
  return out;
}

const articles = [];
for (const lang of ["en", "fr"]) {
  const dossier = new URL(`../src/content/blog/${lang}/`, import.meta.url);
  if (!existsSync(dossier)) continue;
  for (const f of readdirSync(dossier).filter((n) => n.endsWith(".md"))) {
    const fm = frontmatter(readFileSync(new URL(f, dossier), "utf8"));
    const date = new Date(fm.date);
    if (Number.isNaN(date.getTime())) {
      console.error(`${lang}/${f} : date illisible (« ${fm.date} »)`);
      process.exit(1);
    }
    articles.push({ lang, slug: f.replace(/\.md$/, ""), date, draft: fm.draft === "true" });
  }
}

const urls = new Set();
for (const a of recents(articles, JOURS)) {
  const prefixe = a.lang === "fr" ? "/fr" : "";
  urls.add(`https://${HOST}${prefixe}/blog/${a.slug}/`);
  urls.add(`https://${HOST}${prefixe}/blog/`);
}
const urlList = [...urls];

if (urlList.length === 0) {
  console.log(`IndexNow : aucun article publié dans les ${JOURS} derniers jours, rien à annoncer.`);
  process.exit(0);
}
console.log(`IndexNow : ${urlList.length} adresse(s)${essai ? " (essai, rien n'est envoyé)" : ""} :`);
for (const u of urlList) console.log("  " + u);
if (essai) process.exit(0);

const rep = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
// 200 et 202 sont des succès (202 : clé en cours de vérification).
console.log(`IndexNow : HTTP ${rep.status}`);
if (!rep.ok) {
  console.error(await rep.text());
  process.exit(1);
}
