// Ce que les pages, la recherche, le sitemap et llms.txt savent de la
// documentation. Tout passe par `pages()`, qui vérifie le contrat : une page
// hors sommaire, ou sans sa traduction, casse le build.
import { getCollection, type CollectionEntry } from "astro:content";
import { prefix, type Lang } from "./blog";
import { SOMMAIRE, ORDRE } from "./sommaire.js";

export type Page = CollectionEntry<"docs">;

export const slugDoc = (p: Page) => p.id.split("/").pop()!;
export const langDoc = (p: Page) => p.id.split("/")[0] as Lang;
export const docsPath = (lang: Lang) => `${prefix(lang)}/docs/`;
export const pagePath = (p: Page) => `${docsPath(langDoc(p))}${slugDoc(p)}/`;
export const menuDoc = (p: Page) => p.data.menu ?? p.data.title;

/** Les pages d'une langue, dans l'ordre du sommaire. */
export async function pages(lang: Lang): Promise<Page[]> {
  const toutes = (await getCollection("docs")).filter((p) => langDoc(p) === lang);
  const parCle = new Map(toutes.map((p) => [p.data.key, p]));
  const orpheline = toutes.find((p) => !ORDRE.includes(p.data.key));
  if (orpheline) throw new Error(`docs/${orpheline.id} : clé « ${orpheline.data.key} » absente du sommaire`);
  if (parCle.size !== toutes.length) throw new Error(`docs/${lang} : deux pages portent la même clé`);
  return ORDRE.map((cle) => {
    const p = parCle.get(cle);
    if (!p) throw new Error(`docs/${lang} : aucune page pour la clé « ${cle} »`);
    return p;
  });
}

/** Les rubriques d'une langue, chacune avec ses pages. */
export async function rubriques(lang: Lang) {
  const parCle = new Map((await pages(lang)).map((p) => [p.data.key, p]));
  return SOMMAIRE.map((r) => ({ titre: r[lang], pages: r.pages.map((cle) => parCle.get(cle)!) }));
}

/** Le texte lisible d'un morceau de markdown, pour l'index de recherche. */
const texteNu = (md: string) =>
  md
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^```.*$/gm, " ")
    .replace(/[*`>|#]/g, " ")
    .replace(/-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Une page découpée à ses titres : chaque morceau garde le rang de son titre. */
export function morceaux(body: string) {
  const blocs: { titre: string; texte: string }[] = [{ titre: "", texte: "" }];
  let code = false;
  for (const ligne of body.split("\n")) {
    if (ligne.startsWith("```")) code = !code;
    const h = !code && /^#{2,3} (.+)$/.exec(ligne);
    if (h) blocs.push({ titre: texteNu(h[1]), texte: "" });
    else blocs[blocs.length - 1].texte += ligne + "\n";
  }
  return blocs.map((b) => ({ titre: b.titre, texte: texteNu(b.texte) }));
}

export const uiDocs = {
  en: {
    docs: "Docs",
    title: "Booklibre documentation",
    h1: "Documentation",
    description: "How to make a photo book with Booklibre, how the software decides, and why it is built the way it is.",
    menu: "All pages",
    toc: "On this page",
    search: "Search the docs",
    none: "Nothing found. Try another word.",
    count: (n: string) => `${n} results`,
    prev: "Previous",
    next: "Next",
    edit: "Suggest a change to this page",
    ask: "Ask a question",
    version: "Describes Booklibre 1.5.2",
    copy: "Copy",
    copied: "Copied",
  },
  fr: {
    docs: "Docs",
    title: "La documentation de Booklibre",
    h1: "Documentation",
    description: "Faire un livre photo avec Booklibre, comprendre comment le logiciel décide, et pourquoi il est fait ainsi.",
    menu: "Toutes les pages",
    toc: "Sur cette page",
    search: "Chercher dans la doc",
    none: "Rien trouvé. Essayez un autre mot.",
    count: (n: string) => `${n} résultats`,
    prev: "Précédent",
    next: "Suivant",
    edit: "Proposer une modification de cette page",
    ask: "Poser une question",
    version: "Décrit Booklibre 1.5.2",
    copy: "Copier",
    copied: "Copié",
  },
} as const;
