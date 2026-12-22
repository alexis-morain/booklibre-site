// La règle de publication du blog, écrite une seule fois. Le site (pages,
// index, sitemap, RSS, llms.txt) et `scripts/indexnow.mjs` passent tous par
// ici : si deux endroits jugeaient chacun à leur façon qu'un article est
// publié, un lien pourrait sortir dans le sitemap sans page derrière.
//
// En JavaScript plutôt qu'en TypeScript pour que le script IndexNow et les
// tests (`node --test`) l'importent sans compilation.

/**
 * Un article est publié si ce n'est pas un brouillon et si son jour est
 * arrivé. `date` est minuit UTC du jour de publication : l'article sort donc
 * au premier build qui suit, et le cron du mardi à 06:00 UTC le prend.
 * @param {{ draft?: boolean, date: Date }} article
 * @param {Date} [maintenant]
 */
export function estPublie(article, maintenant = new Date()) {
  return article.draft !== true && article.date.getTime() <= maintenant.getTime();
}

/**
 * Les articles publiés, du plus récent au plus ancien.
 * @template {{ draft?: boolean, date: Date }} T
 * @param {T[]} articles
 * @param {Date} [maintenant]
 * @returns {T[]}
 */
export function publies(articles, maintenant = new Date()) {
  return articles.filter((a) => estPublie(a, maintenant)).sort((a, b) => b.date.getTime() - a.date.getTime());
}

/**
 * Les articles publiés dans les `jours` derniers jours : ce qu'IndexNow annonce.
 * @template {{ draft?: boolean, date: Date }} T
 * @param {T[]} articles
 * @param {number} jours
 * @param {Date} [maintenant]
 * @returns {T[]}
 */
export function recents(articles, jours, maintenant = new Date()) {
  const debut = maintenant.getTime() - jours * 86_400_000;
  return publies(articles, maintenant).filter((a) => a.date.getTime() > debut);
}

/**
 * Minutes de lecture, 220 mots par minute, au moins une. Les marques du
 * markdown comptent pour des mots : l'écart est de quelques pour cent.
 * @param {string} texte
 */
export function minutesDeLecture(texte) {
  const mots = texte.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 220));
}
