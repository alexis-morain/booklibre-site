// Le plan de la documentation : les rubriques et l'ordre des pages, une seule
// fois pour les deux langues. Une clé est le `key` du frontmatter.
// En JavaScript simple pour que `npm test` le lise sans outillage.
export const SOMMAIRE = [
  { en: "Start here", fr: "Pour commencer", pages: ["presentation", "installer", "premier-album"] },
  {
    en: "Guides",
    fr: "Guides",
    pages: [
      "photos", "tri", "planches", "decor", "themes", "couverture", "format",
      "export", "commander", "apercu", "ia", "depannage",
    ],
  },
  { en: "How it works", fr: "Comment ça marche", pages: ["fonctionnement", "curation", "composition", "linter", "pdf", "album"] },
  { en: "Reference", fr: "Référence", pages: ["cli", "formats", "raccourcis", "plateformes", "reseau"] },
  { en: "The project", fr: "Le projet", pages: ["principes", "contribuer", "glossaire"] },
];

/** Toutes les clés, dans l'ordre de lecture. */
export const ORDRE = SOMMAIRE.flatMap((r) => r.pages);
