// Le flux RSS de cette langue, écrit à la main. Même règle de publication que
// les pages : pas d'article publié, pas de flux.
import type { APIRoute } from "astro";
import { articles, articlePath, absolute, indexPath, ui } from "../../../lib/blog";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function getStaticPaths() {
  return (await articles("fr")).length ? [{ params: { feed: "rss" } }] : [];
}

export const GET: APIRoute = async () => {
  const liste = await articles("fr");
  const items = liste
    .map(
      (a) => `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${absolute(articlePath(a))}</link>
      <guid isPermaLink="true">${absolute(articlePath(a))}</guid>
      <pubDate>${a.data.date.toUTCString()}</pubDate>
      <description>${esc(a.data.description)}</description>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(ui.fr.indexH1)}</title>
    <link>${absolute(indexPath("fr"))}</link>
    <description>${esc(ui.fr.indexDescription)}</description>
    <language>fr</language>
    <atom:link href="${absolute(indexPath("fr") + "rss.xml")}" rel="self" type="application/rss+xml" />
    <lastBuildDate>${liste[0].data.date.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
