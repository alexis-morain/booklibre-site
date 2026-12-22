// Ce que les pages, le sitemap, le RSS et llms.txt savent du blog. Tout passe
// par `articles()`, qui applique la règle de publication (`publication.js`) :
// aucun autre endroit ne lit la collection brute.
import { getCollection, type CollectionEntry } from "astro:content";
import { publies, minutesDeLecture } from "./publication.js";

export type Lang = "en" | "fr";
export type Article = CollectionEntry<"blog">;

export const SITE = "https://booklibre.app";

// Fixé une fois par build : tous les fichiers d'un même build s'accordent sur
// ce qui est publié, même si le build chevauche minuit.
const maintenant = new Date();

export async function articles(lang: Lang): Promise<Article[]> {
  const tous = await getCollection("blog");
  for (const a of tous) {
    // Un article rangé dans le mauvais dossier se verrait publié dans la
    // mauvaise langue : mieux vaut casser le build.
    if (!a.id.startsWith(`${a.data.lang}/`)) {
      throw new Error(`${a.id} : lang « ${a.data.lang} » ne correspond pas à son dossier`);
    }
  }
  return publies(
    tous.filter((a) => a.data.lang === lang).map((a) => Object.assign(a, { date: a.data.date, draft: a.data.draft })),
    maintenant,
  );
}

export const slugOf = (a: Article) => a.id.split("/").pop()!;
export const prefix = (lang: Lang) => (lang === "fr" ? "/fr" : "");
export const indexPath = (lang: Lang) => `${prefix(lang)}/blog/`;
export const articlePath = (a: Article) => `${prefix(a.data.lang)}/blog/${slugOf(a)}/`;
export const absolute = (path: string) => new URL(path, SITE).href;
export const readingMinutes = (a: Article) => minutesDeLecture(a.body ?? "");

export async function translationOf(a: Article): Promise<Article | undefined> {
  const other: Lang = a.data.lang === "fr" ? "en" : "fr";
  return (await articles(other)).find((b) => b.data.translationKey === a.data.translationKey);
}

export const formatDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(d);

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Les mots de l'interface du blog, comme `copy.ts` pour le reste. */
export const ui = {
  en: {
    blog: "Blog",
    home: "Booklibre",
    breadcrumb: "Breadcrumb",
    indexTitle: "Booklibre blog",
    indexH1: "The Booklibre blog",
    indexDescription: "Notes on making photo books from your own photographs: layout, print files, and how Booklibre works.",
    minutes: (n: number) => `${n} min read`,
    updated: "Updated",
    faq: "Questions",
    more: "More to read",
    getTitle: "Make your own album",
    getBody: "Booklibre is free, runs on your computer and needs no account. Point it at a folder and it composes the book.",
    get: "Download Booklibre",
    demo: "Try the demo in your browser",
    rss: "RSS feed",
    skip: "Skip to content",
    getHref: "/#get",
  },
  fr: {
    blog: "Blog",
    home: "Booklibre",
    breadcrumb: "Fil d’Ariane",
    indexTitle: "Le blog de Booklibre",
    indexH1: "Le blog de Booklibre",
    indexDescription: "Notes sur la fabrication d’un livre photo à partir de vos photographies : mise en page, fichiers d’impression, et le fonctionnement de Booklibre.",
    minutes: (n: number) => `${n} min de lecture`,
    updated: "Mis à jour le",
    faq: "Questions",
    more: "À lire aussi",
    getTitle: "Faites votre album",
    getBody: "Booklibre est gratuit, tourne sur votre ordinateur et n’a pas besoin de compte. Pointez un dossier, il compose le livre.",
    get: "Télécharger Booklibre",
    demo: "Essayer la démo dans le navigateur",
    rss: "Flux RSS",
    skip: "Aller au contenu",
    getHref: "/fr/#get",
  },
} as const;

/** JSON-LD sûr à poser dans un <script> : `<` ne peut pas fermer la balise. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
