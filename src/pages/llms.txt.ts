// Pour les assistants : ce qu'est Booklibre en quelques lignes, où lire, puis
// les articles publiés. Le texte vient de copy.ts, pas d'une seconde version à
// tenir à jour.
import type { APIRoute } from "astro";
import { en, config } from "../copy";
import { articles, articlePath, absolute } from "../lib/blog";
import { docsPath, pagePath, pages } from "../lib/docs";

export const GET: APIRoute = async () => {
  const ligne = (a: Awaited<ReturnType<typeof articles>>[number]) => `- [${a.data.title}](${absolute(articlePath(a))}): ${a.data.description}`;
  const [enArticles, frArticles] = [await articles("en"), await articles("fr")];
  const sections = [
    `# Booklibre

> ${en.meta.description}`,
    `Booklibre is free software (GPL-3.0-or-later) for macOS and Windows. A folder of photographs goes in, an album comes out as a print-ready PDF with a preflight report. It works offline, needs no account, and exports for any printer.`,
    `## Key links

- [Home (English)](${absolute("/")})
- [Accueil (français)](${absolute("/fr/")})
- [Documentation](${absolute(docsPath("en"))})
- [Documentation (français)](${absolute(docsPath("fr"))})
- [Browser demo](${absolute("/demo/")})
- [Source code](${config.repo})
- [Latest release](${config.releases})
- [Privacy](${absolute("/privacy/")})`,
  ];
  const docs = (await pages("en")).map((p) => `- [${p.data.title}](${absolute(pagePath(p))}): ${p.data.description}`);
  sections.push(`## Documentation\n\n${docs.join("\n")}`);
  if (enArticles.length) sections.push(`## Articles (English)\n\n${enArticles.map(ligne).join("\n")}`);
  if (frArticles.length) sections.push(`## Articles (français)\n\n${frArticles.map(ligne).join("\n")}`);
  return new Response(sections.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
