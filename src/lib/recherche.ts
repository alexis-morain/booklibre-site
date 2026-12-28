// L'index de recherche d'une langue : une entrée par titre de page ou de
// section. Le navigateur le télécharge au premier usage du champ, pas avant.
import { render } from "astro:content";
import { pages, pagePath, morceaux } from "./docs";
import type { Lang } from "./blog";

export async function indexRecherche(lang: Lang) {
  const entrees: { u: string; p: string; t: string; x: string }[] = [];
  for (const p of await pages(lang)) {
    const { headings } = await render(p);
    const titres = headings.filter((h) => h.depth === 2 || h.depth === 3);
    const blocs = morceaux(p.body ?? "");
    if (blocs.length !== titres.length + 1) throw new Error(`docs/${p.id} : titres illisibles pour la recherche`);
    blocs.forEach((b, i) => {
      entrees.push({
        u: pagePath(p) + (i ? `#${titres[i - 1].slug}` : ""),
        p: p.data.title,
        t: b.titre,
        x: i ? b.texte : `${p.data.description} ${b.texte}`,
      });
    });
  }
  return new Response(JSON.stringify(entrees), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
