# Le site de Booklibre

Astro en sortie statique, deux pages (anglais et français) et un blog bilingue, aucune intégration,
un seul script côté client (le formulaire de la liste d'attente, `src/components/Attente.astro`,
qui appelle `PUBLIC_RELAIS_URL` + `/v1/waitlist`, par défaut `https://api.booklibre.app`;
`PUBLIC_RELAIS_URL=<relais sandbox> npm run build` pour viser le sandbox), aucune police téléchargée. Le build produit deux
fichiers HTML d'une vingtaine de kilo-octets avec le CSS incorporé dedans.

```bash
npm install
```
```bash
npm run dev
```
```bash
npm run build
```

`dev` sert sur le port 4321, `build` écrit dans `dist/`.

## Pourquoi pas Framer Motion

Parce qu'il faudrait React sur une page qui n'a pas un seul état. Le seul
mouvement du site est une montée de douze pixels sur le premier bloc, en
`transform` et `opacity`, désactivée si le système demande moins d'animation.
Trois lignes de CSS contre 40 ko de JavaScript, et une page qui s'affiche même
si le script ne charge jamais. Le jour où une vraie interaction arrive, une
démonstration jouable de la vue Tri par exemple, Astro laisse ajouter un îlot
React sur ce composant seul, sans convertir le reste.

## Où c'est en ligne

**https://booklibre.app**, et `/fr/` pour la version française. Le site est
servi par le Worker Cloudflare `booklibre-site`, publié par `npm run deploy`.

Le dépôt s'appelle `booklibre-site` depuis le 29/11. Un petit dépôt public
`colophon-site` ne garde que les renvois de l'ancienne adresse
`alexis-morain.github.io/colophon-site/`, que la 1.0.1 installée ouvre encore.

Cloudflare Pages reste la meilleure alternative si Pages coince un jour. Le VPS
et Coolify sont la moins bonne option ici : héberger soi-même 20 ko de HTML
statique achète une machine à surveiller et rien d'autre.

## Indexation

L'accueil est indexé : aucune balise `noindex`, un `robots.txt` qui autorise
tout (les robots d'IA compris, le GEO compte) et pointe vers
`/sitemap.xml`. Cloudflare ajoute ses content signals devant le fichier, c'est
attendu. Le sitemap, `llms.txt` et les flux RSS sont des endpoints écrits à la
main (`src/pages/`), sans intégration.

## Le blog

Bilingue, EN à la racine (`/blog/`), FR sous `/fr/blog/`. Un article par
semaine, publié seul le mardi.

**Contrat de contenu** (la routine de rédaction écrit contre lui, le schéma est
dans `src/content.config.ts` et un champ manquant casse le build) :

- `src/content/blog/en/<slug>.md` et `src/content/blog/fr/<slug>.md`, slug
  localisé en kebab-case ASCII. URL : `/blog/<slug>/` et `/fr/blog/<slug>/`.
- Frontmatter : `title` (≤ 60 caractères de préférence), `h1` optionnel,
  `description` (≤ 160), `date` (jour de publication), `updated` optionnelle,
  `lang` (`fr` ou `en`, doit être celle du dossier), `translationKey`
  (identique sur les deux versions, relie les hreflang), `keyword` (ne
  s'affiche pas), `faq` optionnel (liste de `q` / `a`, rendue en page et en
  JSON-LD), `draft` (faux par défaut).

**Règle de publication** : un article n'existe (page, index, sitemap, RSS,
`llms.txt`) que si `draft` est faux et `date` ≤ l'instant du build. Elle est
écrite une fois, dans `src/lib/publication.js`, testée par `npm test`, et
`scripts/indexnow.mjs` s'en sert aussi. Une date future est donc un
programme : l'article attend, invisible, le premier build qui suit. Tant
qu'une langue n'a aucun article publié, ni son index, ni le lien « Blog » de la
nav et du pied ne sont générés.

**Le workflow** `.github/workflows/publier.yml` reconstruit et déploie le site
le mardi à 06:00 UTC (c'est ce build qui fait sortir l'article du jour), à la
demande (`workflow_dispatch`) et à chaque push sur `main` qui touche
`src/`, `public/`, `astro.config.mjs` ou `package*.json`. Comme `maj-site` du
dépôt booklibre, il remet la démo (release `demo` de ce dépôt) et prend le
`latest.json` de la dernière release publiée de booklibre, puis déploie avec
`CLOUDFLARE_API_TOKEN` (absent : avertissement, job vert, rien déployé) et
vérifie l'accueil, `/demo/`, `latest.json` et `sitemap.xml`.

**IndexNow** : la clé est dans `scripts/indexnow.mjs` et dans
`public/ec3de19bab878dbe0f1afc24656b1d46.txt` (la clé n'est pas un secret, le
fichier prouve qu'on possède le site). Après un déploiement du mardi ou à la
demande, le script annonce les articles datés des sept derniers jours et
l'index de leur langue ; un push ordinaire n'appelle pas IndexNow.
`node scripts/indexnow.mjs --essai` affiche sans envoyer.

Pour essayer un article avant de le programmer : le poser avec une date
passée, `npm run build`, regarder `dist/`, puis le retirer ou lui remettre sa
vraie date.

## La documentation

`/docs/` et `/fr/docs/`, une page markdown par sujet et par langue dans
`src/content/docs/{en,fr}/`. Elle décrit la **version publiée**, jamais `main` :
le numéro est dans `uiDocs.version` (`src/lib/docs.ts`), à relever à chaque
sortie, après avoir relu ce qui change.

- **Le plan** est dans `src/lib/sommaire.js` : ajouter une page, c'est ajouter
  sa clé, puis un fichier par langue avec cette clé en `key`. Le build casse si
  une page manque, n'est pas au sommaire ou n'est pas traduite.
- **Frontmatter** : `title`, `description` (170 signes au plus), `key`, et `menu`
  si le titre est trop long pour le plan. Le slug est le nom du fichier.
- **Dans le texte** : `<div class="note">`, `<ol class="path">`, `<dl>`, `<kbd>`
  et des schémas SVG aux classes `d-*`, tous stylés par `src/styles/docs.css`.
- **La recherche** se fait dans le navigateur (`src/lib/chercher.js`), sur un
  `recherche.json` par langue écrit au build.
- **Les captures** (`public/images/docs/`, 1720 × 1075) viennent de `/demo/`,
  dans la langue de la page. Photos de Basile Morin, CC BY-SA 4.0.

## Les quatre bascules qui restent

1. **Le domaine.** Dans `astro.config.mjs` : `site` devient le domaine, `base`
   devient `"/"`, et un fichier `CNAME` va dans `public/`. Les liens internes
   suivent tout seuls, ils sont tous construits depuis `import.meta.env.BASE_URL`.
2. **Les captures.** Le site tient debout sans image, c'est délibéré, mais la
   vue Tri est l'argument le plus fort du produit et elle mérite d'être
   montrée. Mêmes fichiers que le README du dépôt.
3. **L'image sociale** 1280 × 640, dans `public/social.png`, et décommenter la
   balise `og:image` dans `src/layouts/Page.astro`.
4. **`config.released`** dans `src/copy.ts` passe à `true` le jour de la
   première release avec des binaires. Le bloc « Installer » change tout seul :
   les deux commandes cèdent la place aux boutons par plateforme, qui pointent
   vers `releases/latest`.

## Modifier le texte

Tout est dans `src/copy.ts`, les deux langues côte à côte, une seule mise en
page dans `src/layouts/Page.astro`. Ajouter une langue, c'est ajouter un objet
et une page de trois lignes. Le texte des libellés du schéma de planche est
dans le layout, pas dans `copy.ts` : il appartient au dessin.

## Ce qui a été vérifié

Contraste au-dessus de 4,5:1 sur tout le corps de texte, dans les deux thèmes
clair et sombre. Le terracotta est celui de l'app au code près, `#b04a1f` en
clair (4,89:1 sur la crème) et `#e07a4a` en sombre (6,13:1) : une seule
variable, `--accent`, sert aux filets comme au texte. Aucun débordement
horizontal à 375 px comme à 1280. Aucun niveau de titre sauté. Rayon de bordure
à zéro partout, aucune ombre portée, aucune police externe. Interligne 1,62.
