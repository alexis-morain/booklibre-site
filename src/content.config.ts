// Le contrat de contenu du blog (README, « Le blog »). Une autre routine écrit
// les articles contre ce schéma : un champ qui manque ou une date illisible
// fait échouer le build, pas la page.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    /** Balise <title>, 60 caractères au plus de préférence. */
    title: z.string(),
    /** Le H1 de la page s'il diffère du title. */
    h1: z.string().optional(),
    /** Meta description, 160 caractères au plus de préférence. */
    description: z.string(),
    /** Jour de publication : l'article sort au premier build à cette date ou après. */
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lang: z.enum(["fr", "en"]),
    /** Identique sur les deux versions d'un même article : relie les hreflang. */
    translationKey: z.string(),
    /** Mot-clé principal. Ne s'affiche pas. */
    keyword: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
