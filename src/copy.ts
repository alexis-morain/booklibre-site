/**
 * Every string on the site, in both languages, in one file.
 *
 * Two locales share one layout: `pages/index.astro` renders `en`,
 * `pages/fr/index.astro` renders `fr`. Adding a third means adding an object
 * here and a three-line page, nothing else. Fields typed as `string` may
 * carry inline HTML where the layout renders them with `set:html`; the type
 * comments say which ones.
 */

import maj from "../public/latest.json";

export const config = {
  repo: "https://github.com/alexis-morain/booklibre",
  discussions: "https://github.com/alexis-morain/booklibre/discussions",
  releases: "https://github.com/alexis-morain/booklibre/releases/latest",
  /** Flip to true the day the first release carries binaries. It swaps the
   *  download block from "build it yourself" to real platform buttons. */
  released: true,
  /** Lue dans le fichier de mise à jour de l’app, que le déploiement remplace
   *  par celui de la dernière release : la page ne peut plus retarder. */
  version: maj.version,
};

export interface Copy {
  lang: "en" | "fr";
  dir: "ltr";
  altHref: string;
  altLabel: string;
  altTitle: string;
  /** imageAlt describes the social preview, shared by both languages' pages */
  meta: { title: string; description: string; imageAlt: string };
  nav: { work: string; promise: string; print: string; faq: string };
  hero: {
    /** html: one <em> allowed, it sets the second sentence in muted ink */
    title: string;
    lede: string;
    cta: string;
    ctaAlt: string;
    /** link to the in-browser demo at /demo/ */
    ctaDemo: string;
    note: string;
    /** the property list beside the title, like a Notion page's properties */
    facts: { label: string; value: string; tag?: boolean }[];
  };
  run: {
    kicker: string;
    from: { n: string; label: string };
    to: { n: string; label: string };
    /** html */
    tail: string;
    pipeline: string[];
    caption: string;
    /** alt text of the summary screenshot */
    shot: string;
  };
  promise: { kicker: string; title: string; lede: string; items: string[]; tail: string };
  /** shot: alt text of the Sort view screenshot */
  /** reasons: one row per discard reason, in the order the Sort view shows them */
  sort: { kicker: string; title: string; body: string[]; figure: string; shot: string; reasons: string[]; reasonsHead: [string, string] };
  /** checks: a preflight read-out, tone "qual" warns, "pret" passed */
  print: {
    kicker: string;
    title: string;
    body: string[];
    profiles: string;
    code: string;
    checks: { label: string; value: string; tone: "qual" | "pret" }[];
  };
  /** waiting list for countries where ordering is not open yet */
  waitlist: {
    title: string;
    lede: string;
    country: string;
    countryPlaceholder: string;
    email: string;
    button: string;
    sending: string;
    /** html: one link to the privacy page */
    consent: string;
    ok: string;
    errors: { email: string; pays: string; pays_ouvert: string; retry: string; network: string; other: string };
    noscript: string;
  };
  privacy: { kicker: string; title: string; body: string[] };
  download: {
    kicker: string;
    title: string;
    unreleasedLede: string;
    unreleasedSteps: { code: string; note: string }[];
    releasedLede: string;
    mac: string;
    win: string;
    /** link to the in-browser demo at /demo/ */
    demo: string;
    linux: string;
    source: string;
    note: string;
  };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  foot: {
    title: string;
    /** html */
    body: string;
    links: { label: string; href: string }[];
    legal: string;
    /** crédit du site : « {lead} <lien>{name}</lien> » */
    credit: { lead: string; name: string; href: string };
  };
}

export const en: Copy = {
  lang: "en",
  dir: "ltr",
  altHref: "/fr/",
  altLabel: "Français",
  altTitle: "Lire cette page en français",
  meta: {
    title: "Booklibre, a photo book from a folder of photos",
    description:
      "Free desktop software that turns a folder of photographs into a print-ready album in under a minute. Offline, no account, and you print it wherever you like.",
    imageAlt: "An open spread on cream paper, a manuscript and a stone ruin from Mauritania, next to the name Booklibre and the line: a folder of photographs goes in, a book you would show someone comes out.",
  },
  nav: { work: "How it works", promise: "What it guarantees", print: "Printing", faq: "Questions" },
  hero: {
    title: "A folder of photographs goes in. <em>A book you would show someone comes out.</em>",
    lede: "Booklibre reads the folder, drops what would weaken the album, lays out every spread, and hands you a draft you can argue with. It runs on your machine, it has no account, and the finished PDF goes to whichever print shop you like.",
    cta: "Get Booklibre",
    ctaAlt: "Read the source",
    ctaDemo: "Try it in your browser",
    note: "Free and open source, GPL-3.0. For macOS and Windows.",
    facts: [
      { label: "Price", value: "Free, export included" },
      { label: "Account", value: "None" },
      { label: "Network", value: "Not needed" },
      { label: "Licence", value: "GPL-3.0", tag: true },
      { label: "Runs on", value: "macOS, Windows" },
    ],
  },
  run: {
    kicker: "One run",
    from: { n: "572", label: "photographs in the folder" },
    to: { n: "98", label: "in the finished book" },
    tail:
      "on <b>50 spreads</b> across <b>8 chapters</b>, in under a minute, with every discarded frame listed and explained.",
    pipeline: ["scan", "analyse", "curate", "compose", "export"],
    caption: "Mauritania 2019, a 21 × 21 cm album composed from a travel folder, untouched by hand. The interface is shown in French.",
    shot: "Booklibre’s Book view: the chapters in a sidebar, a spread of two photographs of stone walls on cream paper, and the spread’s properties beside it, chapter, layout, moment, quality, and the selected photo with its adjustments.",
  },
  promise: {
    kicker: "What it guarantees",
    title: "An auto-layout is judged on its worst spread.",
    lede:
      "So the constraints are written as code and checked by a linter that fails the build, rather than left as good intentions. The composer will never:",
    items: [
      "put a portrait photograph in a landscape cell, or the reverse",
      "let a detected face touch a cropped edge, closer than 4 % of the frame",
      "place two near-duplicates, or two shots of the same scene, on one spread",
      "open a chapter on a weak frame, or run past the pace you chose without a breathing page",
      "repeat the same template four times in a row",
      "retouch a single pixel of your photograph",
    ],
    tail:
      "Fourteen counters check the finished album. Ten judge the composer and fail the audit past their tolerance; four count what a hand placed or what the typeface cannot draw, and only warn. When a correction keeps coming back, it becomes a new counter.",
  },
  sort: {
    kicker: "The Sort view",
    title: "It tells you what it dropped, and why.",
    body: [
      "Every discarded photograph is shown, grouped by the reason it lost its place: no room left in the book, near-duplicate, another shot of the same scene, too small to print at this size, panorama that does not fit the page.",
      "When it lost to another frame, that frame sits next to it. A double-click puts it back in the book.",
      "This is the part nobody else shows you, and it is the part that makes automatic curation something you can trust rather than something you have to check.",
    ],
    figure: "A spread is drawn at its trimmed size. The bleed sits behind the cut, where the guillotine will take it.",
    shot: "The Sort view, in French: 209 photos out of the album, each with its reason, starting with the good photos that did not fit the book, and the button to review them one by one.",
    reasonsHead: ["Reason", "Examples"],
    reasons: [
      "Good photos, the book is full",
      "Burst or same scene",
      "Same moment, almost the same photo",
      "Panorama too wide for the page",
      "Resolution too low for this size",
    ],
  },
  print: {
    kicker: "Printing",
    title: "A plain PDF, at 300 dpi, that any print shop accepts.",
    body: [
      "No partner you have to use, no watermark, no logo, no barcode of ours on your book. Fonts are embedded, the bleed follows the shop’s own profile, and the preview shows the page at its trimmed size rather than promising a margin the guillotine will take.",
      "Before you send anything, a preflight check runs: pagination, bleed on each edge, colour space, embedded fonts, effective resolution cell by cell, safe zone. Every message names the spread and the cause in plain language and tells you the gesture that fixes it.",
      "Nothing ever fails silently, least of all on the last screen of the journey.",
    ],
    profiles:
      "In the app, Order prepares the file Peecho prints from, and Send writes one PDF without constraints for any other printer. The command line carries four profiles, and they disagree on almost every field: bleed, one file or two, colour space, who calculates the spine. That is exactly why a profile is data, and never a rule buried in the code.",
    code: "booklibre --prevol --profil generique -o my-album",
    checks: [
      { label: "Spread 12", value: "1 photo at 214 ppi", tone: "qual" },
      { label: "Spread 31", value: "face 2 % from the edge", tone: "qual" },
      { label: "Bleed", value: "3 mm on all four edges", tone: "pret" },
      { label: "Fonts", value: "embedded", tone: "pret" },
      { label: "Pages", value: "96, a multiple of 4", tone: "pret" },
    ],
  },
  waitlist: {
    title: "Not in France?",
    lede: "Ordering the printed album is open in France only for now. Leave your country and your address, and we write once, when delivery opens where you live.",
    country: "Country",
    countryPlaceholder: "Choose your country",
    email: "E-mail address",
    button: "Tell me",
    sending: "Sending…",
    consent: "We keep the address and the country, send one e-mail when ordering opens in your country, then delete the address. <a href=\"/privacy/\">Privacy</a>.",
    ok: "Noted.",
    errors: {
      email: "This e-mail address does not look right.",
      pays: "Choose a country in the list.",
      pays_ouvert: "Ordering is already open in this country.",
      retry: "The list cannot take your address right now. Try again later.",
      network: "No connection to the server. Try again later.",
      other: "Something went wrong. Try again later.",
    },
    noscript: "To be told when delivery opens in your country, write to <a href=\"mailto:hello@booklibre.app\">hello@booklibre.app</a> with your country.",
  },
  privacy: {
    kicker: "What it does not do",
    title: "No account, no cloud, no telemetry, ever.",
    body: [
      "Your photographs stay on your machine. Pull the network cable and everything still works, the export included. At launch, Booklibre asks booklibre.app, then GitHub, whether a newer version exists; the question carries nothing of your photographs or your album, and Preferences turns it off.",
      "Anything else happens only when you ask for it. If you ask what the printed book costs, the app sends our relay the country, the format, the finish and the page count. If you order it, the album goes to the relay as PDF. Peecho, which sells and delivers the book, is given it at the time of payment, not when the payment page is simply opened, and the relay deletes it within 30 days. The spine text, if there is one, reaches Peecho earlier, when the payment page opens. The privacy page lists every request.",
      "The album is a folder on your disk with a readable JSON file in it, which you can repair in a text editor. Your original photographs are read and never modified.",
      "Nothing here expires, reports on you, or holds a project hostage behind a login. The absence is the product.",
    ],
  },
  download: {
    kicker: "Get it",
    title: "Two commands, today.",
    unreleasedLede:
      "Binaries are not published yet. Building from source takes a Rust toolchain, Node 20, and a couple of minutes.",
    unreleasedSteps: [
      { code: "cargo build --release", note: "Builds the engine and the command line." },
      {
        code: "./target/release/booklibre ~/Pictures/holidays -o album --format carre-21",
        note: "Composes the album, then writes album.json and a preview PDF next to it.",
      },
    ],
    releasedLede:
      "Download, open, point it at a folder. No account. The macOS app is signed and notarized by Apple, so it opens like any other. The Windows installer is not signed yet: SmartScreen asks once, as the README shows.",
    mac: "Download for macOS",
    win: "Download for Windows",
    demo: "Try it in your browser first",
    linux: "Linux should build from source, but nobody has checked the app there yet.",
    source: "Build from source",
    note: "Requirements and the full walkthrough are in the repository’s README.",
  },
  faq: {
    kicker: "Questions",
    title: "The ones people actually ask.",
    items: [
      {
        q: "Can I print it wherever I want?",
        a: "Yes. The output is a standard PDF at 300 dpi and there is no printing partner this software needs you to use. Print it at a shop, at a lab, or at home: in Send, choose “Another printer?” to get the version with bleed.",
      },
      {
        q: "Do my photographs go into a cloud?",
        a: "Only when you ask. If you order the printed book from the app, the album goes to our relay as PDF, and on to Peecho, which sells the book, at the time of payment. The relay deletes it within 30 days; Peecho keeps its own copy for a while, as the privacy page explains. If you share a preview, images of the pages go online for 30 days, and you can delete them sooner. If you connect your own AI assistant, what it reads goes through its service. Otherwise your photographs stay on your machine. Booklibre works with the network switched off, and it will keep working the day this project stops being maintained.",
      },
      {
        q: "Is this AI?",
        a: "Not the composition: no language model, no prompt, no cloud inference. Perceptual hashes for duplicates, a sharpness measure, exposure, and face detection so heads do not get sliced. All local, all explained, all overridable. An optional AI page lets you connect an assistant you already use, such as Claude or Codex, to edit an album on request. Nothing happens until you connect it; the pages and captions it reads then go through its service, and it cannot order or pay.",
      },
      {
        q: "Why not just use InDesign or Scribus?",
        a: "Because they start from an empty page, and the empty page is not the hard part. Choosing 150 photographs out of 600 and placing them so the book reads is the hard part. If you would rather design every spread by hand, InDesign is the better tool and this one is not trying to replace it.",
      },
      {
        q: "What about my HEIC files?",
        a: "On macOS, read natively through the system decoder, ImageIO. Nothing to install. On Windows and Linux they are not decoded yet: counted and named on screen, never silently dropped.",
      },
      {
        q: "How do you make money?",
        a: "The software is free and stays free, and so does the full-resolution PDF export, offline and without an account. If you order the printed album from inside the app (France only for now), Peecho sells it to you, takes the payment and pays the project a small margin, included in the price. Nothing makes you: the PDF goes to whichever print shop you like.",
      },
      {
        q: "Windows? Linux?",
        a: "The release chain builds a Windows installer, but nobody has run the app on a real Windows machine yet, and HEIC, RAW and the Apple Photos import stay on macOS. Linux has no installer: it should build from source, but nobody has checked the app there yet.",
      },
      {
        q: "CMYK, layflat, hard or soft covers?",
        a: "Not CMYK: colour space lives in the printer profile, and it will arrive when a real print shop asks for it. For the cover and the binding, the app shows the finishes you can order for your album’s size, page count and delivery country.",
      },
    ],
  },
  foot: {
    title: "Booklibre",
    body:
      "Set in your system’s own typeface. Built with Astro, no cookie, no advertising, no font served from someone else’s server; visits are counted by Umami, hosted on our own server. Inside the app, the album’s default typeface is Source Sans 3, and the one the album uses is embedded in every PDF it exports.",
    links: [
      { label: "Source code", href: config.repo },
      { label: "Report a problem", href: `${config.repo}/issues/new/choose` },
      { label: "Discussions", href: config.discussions },
      { label: "Support", href: "/support/" },
      { label: "Privacy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
      { label: "Legal notice", href: "/legal/" },
    ],
    legal: "GPL-3.0-or-later. Your photographs are yours, and so is the file.",
    credit: { lead: "Website by", name: "Alexis Morain", href: "https://alexis.morain.fr/creation-site-internet/" },
  },
};

export const fr: Copy = {
  lang: "fr",
  dir: "ltr",
  altHref: "/",
  altLabel: "English",
  altTitle: "Read this page in English",
  meta: {
    title: "Booklibre, un album photo depuis un dossier de photos",
    description:
      "Logiciel libre qui transforme un dossier de photos en album prêt à imprimer en moins d’une minute. Hors ligne, sans compte, et vous imprimez où vous voulez.",
    imageAlt: "Une planche ouverte sur papier crème, un manuscrit et une ruine de pierre de Mauritanie, à côté du nom Booklibre et de la phrase, en anglais : un dossier de photos entre, un livre qu’on montre en sort.",
  },
  nav: { work: "Comment ça marche", promise: "Ce qui est garanti", print: "Impression", faq: "Questions" },
  hero: {
    title: "Un dossier de photos entre. <em>Un livre qu’on montre en sort.</em>",
    lede: "Booklibre lit le dossier, écarte ce qui affaiblirait l’album, compose toutes les planches, et vous rend un brouillon avec lequel vous pouvez discuter. Tout tourne sur votre machine, sans compte, et le PDF part chez l’imprimeur de votre choix.",
    cta: "Obtenir Booklibre",
    ctaAlt: "Lire le code",
    ctaDemo: "Essayer dans le navigateur",
    note: "Libre et gratuit, GPL-3.0. Pour macOS et Windows.",
    facts: [
      { label: "Prix", value: "Gratuit, export compris" },
      { label: "Compte", value: "Aucun" },
      { label: "Réseau", value: "Inutile" },
      { label: "Licence", value: "GPL-3.0", tag: true },
      { label: "Systèmes", value: "macOS, Windows" },
    ],
  },
  run: {
    kicker: "Une composition",
    from: { n: "572", label: "photos dans le dossier" },
    to: { n: "98", label: "dans le livre fini" },
    tail:
      "sur <b>50 planches</b> et <b>8 chapitres</b>, en moins d’une minute, chaque photo écartée étant listée et expliquée.",
    pipeline: ["lecture", "analyse", "curation", "composition", "export"],
    caption: "Mauritanie 2019, un album 21 × 21 cm composé depuis un dossier de voyage, sans une retouche à la main.",
    shot: "La vue Livre de Booklibre : les chapitres dans une barre latérale, une planche de deux photos de murs de pierre sur papier crème, et à côté ses propriétés, chapitre, disposition, moment, qualité, puis la photo choisie et ses réglages.",
  },
  promise: {
    kicker: "Ce qui est garanti",
    title: "Une mise en page automatique se juge sur sa pire planche.",
    lede:
      "Les contraintes sont donc écrites en dur et vérifiées par un linter qui fait échouer la compilation, au lieu de rester des intentions. Le Composer ne fera jamais :",
    items: [
      "une photo portrait dans une case paysage, ni l’inverse",
      "un visage détecté qui touche un bord recadré, à moins de 4 % de l’image",
      "deux quasi-doublons, ou deux prises de la même scène, sur une même planche",
      "une ouverture de chapitre sur une photo faible, ni plus de planches sans respiration que le rythme choisi n’en permet",
      "quatre fois le même gabarit d’affilée",
      "la moindre retouche d’un pixel de votre photo",
    ],
    tail:
      "Quatorze compteurs vérifient l’album fini. Dix jugent le Composer et font échouer l’audit au-delà de leur tolérance ; quatre comptent ce qu’une main a posé ou ce que la police ne dessine pas, et ne font qu’avertir. Quand une correction revient, elle devient un compteur de plus.",
  },
  sort: {
    kicker: "La vue Tri",
    title: "Il dit ce qu’il a écarté, et pourquoi.",
    body: [
      "Chaque photo écartée est montrée, groupée par la raison qui lui a coûté sa place : plus de place dans l’album, quasi-doublon, autre prise de la même scène, définition trop faible pour ce format, panorama qui ne tient pas dans la page.",
      "Quand une autre photo l’a emporté, elle est montrée à côté. Un double-clic la remet dans le livre.",
      "C’est la partie que personne d’autre ne montre, et c’est elle qui fait la différence entre une curation automatique à laquelle on se fie et une curation qu’il faut vérifier.",
    ],
    figure: "Une planche s’affiche à sa taille rognée. Le fond perdu reste derrière la coupe, là où le massicot le prendra.",
    shot: "La vue Tri : 209 photos hors de l’album, chacune avec sa raison, à commencer par les bonnes photos qui n’ont pas trouvé de place dans le livre, et le bouton pour les revoir une à une.",
    reasonsHead: ["Raison", "Exemples"],
    reasons: [
      "Bonnes photos, album plein",
      "Rafale, même scène",
      "Même moment, presque la même photo",
      "Panorama trop large pour la page",
      "Définition trop faible pour ce format",
    ],
  },
  print: {
    kicker: "Impression",
    title: "Un PDF ordinaire, à 300 dpi, que n’importe quel imprimeur accepte.",
    body: [
      "Aucun partenaire imposé, aucun filigrane, aucun logo, aucun code-barres de notre part sur votre livre. Les polices sont incorporées, le fond perdu suit le profil de l’imprimeur, et l’aperçu montre la page à sa taille rognée plutôt que de promettre une marge que le massicot emportera.",
      "Avant tout envoi, un prévol passe : pagination, fond perdu par bord, espace colorimétrique, polices incorporées, résolution effective case par case, zone sûre. Chaque message nomme la planche et la cause en toutes lettres, et donne le geste qui répare.",
      "Rien n’échoue jamais en silence, surtout pas au dernier écran du parcours.",
    ],
    profiles:
      "Dans l’app, Commander prépare le fichier que Peecho imprime, et Envoi écrit un seul PDF sans contrainte pour tout autre imprimeur. La ligne de commande porte quatre profils, et ils divergent sur presque chaque champ : fond perdu, un fichier ou deux, espace colorimétrique, qui calcule le dos. C’est exactement pour ça qu’un profil est une donnée, et jamais une règle enfouie dans le code.",
    code: "booklibre --prevol --profil generique -o mon-album",
    checks: [
      { label: "Planche 12", value: "1 photo à 214 ppi", tone: "qual" },
      { label: "Planche 31", value: "visage à 2 % du bord", tone: "qual" },
      { label: "Fond perdu", value: "3 mm sur les quatre bords", tone: "pret" },
      { label: "Polices", value: "incorporées", tone: "pret" },
      { label: "Pages", value: "96, un multiple de 4", tone: "pret" },
    ],
  },
  waitlist: {
    title: "Pas en France ?",
    lede: "La commande de l’album imprimé n’est ouverte qu’en France pour l’instant. Laissez votre pays et votre adresse : on vous écrit une fois, quand la livraison ouvre chez vous.",
    country: "Pays",
    countryPlaceholder: "Choisissez votre pays",
    email: "Adresse e-mail",
    button: "Prévenez-moi",
    sending: "Envoi…",
    consent: "On garde l’adresse et le pays, on envoie un seul e-mail quand la commande ouvre dans votre pays, puis on efface l’adresse. <a href=\"/privacy/\">Confidentialité</a>.",
    ok: "C’est noté.",
    errors: {
      email: "Cette adresse e-mail ne semble pas correcte.",
      pays: "Choisissez un pays dans la liste.",
      pays_ouvert: "On peut déjà commander dans ce pays.",
      retry: "La liste ne peut pas prendre votre adresse pour le moment. Réessayez plus tard.",
      network: "Pas de connexion au serveur. Réessayez plus tard.",
      other: "Un problème est survenu. Réessayez plus tard.",
    },
    noscript: "Pour être prévenu quand la livraison ouvre dans votre pays, écrivez à <a href=\"mailto:hello@booklibre.app\">hello@booklibre.app</a> en indiquant votre pays.",
  },
  privacy: {
    kicker: "Ce qu’il ne fait pas",
    title: "Aucun compte, aucun cloud, aucune télémétrie, jamais.",
    body: [
      "Vos photos restent sur votre machine. Débranchez le réseau, tout continue de fonctionner, export compris. Au lancement, Booklibre demande à booklibre.app, puis à GitHub, s’il existe une version plus récente ; la question n’emporte rien de vos photos ni de votre album, et les Préférences la coupent.",
      "Le reste n’arrive que si vous le demandez. Si vous demandez le prix du livre imprimé, l’app envoie à notre relais le pays, le format, la finition et le nombre de pages. Si vous le commandez, l’album part en PDF au relais. Peecho, qui vend et livre le livre, le reçoit au moment du paiement, pas à la simple ouverture de la page de paiement, et le relais l’efface sous 30 jours. Le texte du dos, s’il y en a un, lui parvient plus tôt, à l’ouverture de la page de paiement. La page de confidentialité liste chaque requête.",
      "L’album est un dossier sur votre disque avec un JSON lisible dedans, réparable dans un éditeur de texte. Vos photos d’origine sont lues et jamais modifiées.",
      "Rien ici n’expire, ne vous surveille, ni ne retient un projet derrière un identifiant. L’absence est le produit.",
    ],
  },
  download: {
    kicker: "Installer",
    title: "Deux commandes, aujourd’hui.",
    unreleasedLede:
      "Les binaires ne sont pas encore publiés. Compiler depuis les sources demande une chaîne Rust, Node 20, et deux minutes.",
    unreleasedSteps: [
      { code: "cargo build --release", note: "Compile le moteur et la ligne de commande." },
      {
        code: "./target/release/booklibre ~/Pictures/vacances -o album --format carre-21",
        note: "Compose l’album, puis écrit album.json et un PDF d’aperçu à côté.",
      },
    ],
    releasedLede:
      "Téléchargez, ouvrez, désignez un dossier. Aucun compte. L’app macOS est signée et notarisée par Apple, elle s’ouvre comme n’importe quelle autre. L’installeur Windows n’est pas encore signé : SmartScreen pose la question une fois, comme le montre le README.",
    mac: "Télécharger pour macOS",
    win: "Télécharger pour Windows",
    demo: "L’essayer d’abord dans le navigateur",
    linux: "Linux devrait compiler depuis les sources, mais personne n’y a encore vérifié l’app.",
    source: "Compiler depuis les sources",
    note: "Les prérequis et la marche complète sont dans le README du dépôt.",
  },
  faq: {
    kicker: "Questions",
    title: "Celles qu’on pose vraiment.",
    items: [
      {
        q: "Je peux imprimer où je veux ?",
        a: "Oui. La sortie est un PDF standard à 300 dpi et ce logiciel n’a aucun imprimeur partenaire à vous imposer. Chez un imprimeur, dans un labo, ou chez vous : dans Envoi, choisissez « Un autre imprimeur ? » pour avoir la version avec fond perdu.",
      },
      {
        q: "Mes photos partent dans un cloud ?",
        a: "Seulement si vous le demandez. Si vous commandez le livre imprimé depuis l’app, l’album part en PDF à notre relais, puis chez Peecho, qui vend le livre, au moment du paiement. Le relais l’efface sous 30 jours ; Peecho garde sa copie un temps, la page de confidentialité le détaille. Si vous partagez un aperçu, les images des pages sont en ligne 30 jours, et vous pouvez les supprimer avant. Si vous branchez votre propre assistant IA, ce qu’il lit passe par son service. Sinon, vos photos restent sur votre machine. Booklibre fonctionne réseau coupé, et continuera de fonctionner le jour où ce projet cessera d’être maintenu.",
      },
      {
        q: "C’est de l’IA ?",
        a: "Pas pour la composition : aucun modèle de langage, aucun prompt, aucun appel réseau. Des hashs perceptuels pour les doublons, une mesure de netteté, l’exposition, et de la détection de visages pour ne pas couper les têtes. Tout est local, tout est expliqué, tout se corrige. Une page IA, facultative, permet de brancher un assistant que vous utilisez déjà, comme Claude ou Codex, pour modifier un album à votre demande. Rien ne se passe tant que vous ne l’avez pas branché ; les pages et les légendes qu’il lit passent alors par son service, et il ne peut ni commander ni payer.",
      },
      {
        q: "Pourquoi pas InDesign ou Scribus ?",
        a: "Parce qu’ils partent d’une page blanche, et que la page blanche n’est pas le problème. Le problème, c’est de choisir 150 photos sur 600 et de les poser pour que le livre se lise. Pour composer chaque planche à la main, InDesign reste meilleur, et ce logiciel ne cherche pas à le remplacer.",
      },
      {
        q: "Et mes fichiers HEIC ?",
        a: "Sur macOS, lus nativement par le décodeur système, ImageIO. Rien à installer. Sur Windows et Linux, ils ne sont pas encore décodés : comptés et nommés à l’écran, jamais écartés en silence.",
      },
      {
        q: "Vous gagnez de l’argent comment ?",
        a: "Le logiciel est gratuit et le restera, l’export PDF pleine résolution aussi, hors ligne et sans compte. Si vous commandez l’album imprimé depuis l’app (en France pour l’instant), c’est Peecho qui vous le vend, encaisse, et reverse au projet une petite marge, comprise dans le prix. Rien ne vous y oblige : le PDF part chez l’imprimeur de votre choix.",
      },
      {
        q: "Windows ? Linux ?",
        a: "La chaîne de publication fabrique un installeur Windows, mais personne n’a encore lancé l’app sur une vraie machine Windows, et le HEIC, le RAW et l’import depuis Photos restent sur macOS. Linux n’a pas d’installeur : l’app devrait compiler depuis les sources, mais personne ne l’y a encore vérifiée.",
      },
      {
        q: "CMJN, layflat, couverture rigide ou souple ?",
        a: "Pas de CMJN : l’espace colorimétrique vit dans le profil d’imprimeur, et il arrivera quand un vrai imprimeur le réclamera. Pour la couverture et la reliure, l’app affiche les finitions que vous pouvez commander selon le format de l’album, son nombre de pages et le pays de livraison.",
      },
    ],
  },
  foot: {
    title: "Booklibre",
    body:
      "Composé dans la police de votre système. Fabriqué avec Astro, sans cookie, sans publicité, sans police servie depuis le serveur de quelqu’un d’autre ; les visites sont comptées par Umami, hébergé sur notre propre serveur. Dans l’app, la police de l’album est par défaut Source Sans 3, et celle que l’album porte est incorporée dans chaque PDF exporté.",
    links: [
      { label: "Code source", href: config.repo },
      { label: "Signaler un problème", href: `${config.repo}/issues/new/choose` },
      { label: "Discussions", href: config.discussions },
      { label: "Soutenir", href: "/fr/soutenir/" },
      { label: "Confidentialité", href: "/privacy/" },
      { label: "Conditions", href: "/terms/" },
      { label: "Mentions légales", href: "/legal/" },
    ],
    legal: "GPL-3.0-or-later. Vos photos sont à vous, le fichier aussi.",
    credit: { lead: "Site réalisé par", name: "Alexis Morain", href: "https://alexis.morain.fr/creation-site-internet/" },
  },
};
