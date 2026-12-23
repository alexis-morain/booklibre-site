// Le plan du site, écrit à la main (pas d'intégration pour vingt lignes d'XML).
// Y entrent les pages à indexer et les articles publiés ; /paid/,
// /payment-cancelled/ et /demo/ n'y sont pas. Les pages statiques n'ont pas de
// `lastmod` : une date de build mentirait, et un lastmod faux se paie en
// confiance auprès des moteurs.
import type { APIRoute } from "astro";
import { articles, articlePath, indexPath, absolute, translationOf, isoDay, type Lang } from "../lib/blog";

interface Entree {
  path: string;
  lastmod?: string;
  alternates?: Partial<Record<Lang, string>>;
}

export const GET: APIRoute = async () => {
  const entrees: Entree[] = [
    { path: "/", alternates: { en: "/", fr: "/fr/" } },
    { path: "/fr/", alternates: { en: "/", fr: "/fr/" } },
    { path: "/privacy/" },
    { path: "/terms/" },
    { path: "/legal/" },
    { path: "/sync/", alternates: { en: "/sync/", fr: "/fr/synchronisation/" } },
    { path: "/fr/synchronisation/", alternates: { en: "/sync/", fr: "/fr/synchronisation/" } },
    { path: "/support/", alternates: { en: "/support/", fr: "/fr/soutenir/" } },
    { path: "/fr/soutenir/", alternates: { en: "/support/", fr: "/fr/soutenir/" } },
  ];

  const parLangue = { en: await articles("en"), fr: await articles("fr") };
  for (const lang of ["en", "fr"] as const) {
    if (!parLangue[lang].length) continue;
    const autre: Lang = lang === "en" ? "fr" : "en";
    const alternates = parLangue[autre].length
      ? { [lang]: indexPath(lang), [autre]: indexPath(autre) }
      : undefined;
    entrees.push({ path: indexPath(lang), lastmod: isoDay(parLangue[lang][0].data.updated ?? parLangue[lang][0].data.date), alternates });
    for (const a of parLangue[lang]) {
      const t = await translationOf(a);
      entrees.push({
        path: articlePath(a),
        lastmod: isoDay(a.data.updated ?? a.data.date),
        alternates: t ? { [a.data.lang]: articlePath(a), [t.data.lang]: articlePath(t) } : undefined,
      });
    }
  }

  const url = (e: Entree) => {
    const liens = e.alternates
      ? Object.entries(e.alternates).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(p)}" />`)
      : [];
    if (e.alternates?.en) liens.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(e.alternates.en)}" />`);
    return [`  <url>`, `    <loc>${absolute(e.path)}</loc>`, e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : "", ...liens, `  </url>`]
      .filter(Boolean)
      .join("\n");
  };

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entrees.map(url).join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
