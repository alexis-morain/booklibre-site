---
title: Le fichier de l’album
description: Ce que contient le dossier d’un album, la structure d’album.json, ce qui se modifie à la main, et comment changer d’ordinateur.
key: album
---

Un album est un dossier. Dedans, `album.json` décrit tout le livre, en texte. Si Booklibre disparaissait demain, vous pourriez encore ouvrir ce fichier et le comprendre.

## Le dossier

```text
mon-album/
├── album.json          le livre
├── album.json.bak      la version d’avant le dernier enregistrement
├── album.origin.json   la première proposition, jamais réécrite
├── curation.json       les photos écartées, avec la raison
├── lieu.json           où sont les photos, sur cet ordinateur
├── empreintes.json     empreintes des photos gardées en cache
├── album.pdf           aperçu fait avec les vignettes
└── .cache/             les vignettes
```

Vos photos n’y sont pas. Si vous avez choisi une ou deux polices, elles s’y trouvent en `.ttf` ou en `.otf`.

## Dans album.json

Un exemple raccourci :

```json
{
  "version": 8,
  "album_id": "acee4b57-f9fb-4588-bbeb-c6f40e5de3e1",
  "title": "Kyoto",
  "trim_mm": { "w": 210.0, "h": 210.0 },
  "bleed_mm": 3.0,
  "spreads": [
    {
      "template": "duo",
      "slots": [
        { "src": "jour-1/0071.jpg", "focal": [0.34, 0.42], "caption": "Le premier matin" },
        { "src": "jour-1/0074.jpg", "focal": [0.5, 0.42], "zoom": 1.2 }
      ]
    }
  ],
  "cover": { "title": "Kyoto", "photo": { "src": "jour-1/0071.jpg", "focal": [0.34, 0.42] } },
  "photos": { "jour-1/0071.jpg": "e387b522…" }
}
```

| Champ | Sens |
| --- | --- |
| `version` | la version du format, 8 dans Booklibre 1.5 |
| `trim_mm` | la taille d’une page une fois coupée, en millimètres |
| `spreads` | le livre, dans l’ordre |
| `template` | le nom de la disposition |
| `slots` | les photos, dans l’ordre des cadres |
| `focal` | le point de la photo qui reste au milieu, de 0 à 1 |
| `zoom` | au-dessus de 1, plus serré que ce qui remplit le cadre |
| `edited`, `locked` | la planche est à vous, une recomposition n’y touchera pas |
| `objets` | blocs de texte, ornements et stickers |
| `reglages` | exposition, contraste et noir et blanc, par photo |
| `photos` | le SHA-256 de chaque photo, pour la retrouver |

`focal` appartient à la photo, pas au cadre. C’est ce qui permet à un cadrage de survivre à un changement de format.

## Le modifier à la main

C’est possible. Quittez d’abord Booklibre, gardez une copie, puis changez ce que vous voulez : un titre, une légende, l’ordre des planches. Un champ resté à sa valeur de départ est simplement absent, ne vous étonnez donc pas si votre fichier en a moins.

Si les photos d’une planche et sa disposition ne correspondent plus, Booklibre ouvre l’album et montre le cadre vide.

## Versions plus anciennes, plus récentes

Un album d’une version plus ancienne est converti à l’ouverture. Un album d’une version plus récente est refusé, avec un message, au lieu d’être ouvert puis enregistré avec des morceaux en moins.

## Changer d’ordinateur

Copiez le dossier de l’album et celui des photos. Vous pouvez laisser `lieu.json`, `empreintes.json` et `.cache/`, qui n’ont de sens que sur le premier ordinateur.

À l’ouverture, Booklibre cherche les photos près de l’album. S’il ne les trouve pas, cliquez sur « Retrouver le dossier… ». Les photos sont reconnues à leur contenu, pas à leur nom : un mauvais dossier est refusé même si les noms correspondent.
