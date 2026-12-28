---
title: Formats et imprimeurs
description: Les onze formats de page et leur identifiant, ceux qui se commandent, les tailles libres, et ce qu’attend chaque profil d’imprimeur.
key: formats
---

## Les formats de page

Ce sont les dimensions d’une page, une fois le livre coupé. Un livre ouvert est deux fois plus large.

| Identifiant | Taille en mm | Se commande |
| --- | --- | --- |
| `carre-21` | 210 × 210 | oui |
| `carre-29` | 294 × 294 | oui |
| `portrait-a4` | 210 × 297 | oui |
| `paysage-a4` | 297 × 210 | oui |
| `portrait-lettre` | 216 × 280 | oui |
| `paysage-lettre` | 280 × 216 | oui |
| `portrait-a5` | 148 × 210 | oui |
| `paysage-a5` | 210 × 148 | oui |
| `carre-30` | 300 × 300 | non |
| `paysage-28x21` | 280 × 210 | non |
| `portrait-20x25` | 203 × 254 | non |

L’éditeur propose les huit formats qui se commandent. Les trois autres, et toute taille libre, passent par la [ligne de commande](/fr/docs/ligne-de-commande/).

## Combien de pixels

À 250 pixels par pouce, le plancher que vise Booklibre, une pleine page demande :

| Page | Pixels |
| --- | --- |
| 148 × 210 mm | 1457 × 2067 |
| 210 × 210 mm | 2067 × 2067 |
| 210 × 297 mm | 2067 × 2923 |
| 294 × 294 mm | 2894 × 2894 |

N’importe quel téléphone des dix dernières années y arrive, si la photo est l’originale. Les messageries réduisent beaucoup les photos, et ce qu’elles envoient tient rarement une pleine page.

## Les profils d’imprimeurs

| Profil | Fichier | Fond perdu | Pages |
| --- | --- | --- | --- |
| `peecho` | un fichier, pages simples, couverture comprise | aucun | 24 à 300, couverture comprise |
| `generique` | un fichier, planches doubles, couverture comprise | 3 mm | 2 à 1000 |
| `lulu` | couverture dans un fichier à part | 3 mm | 32 à 800 |
| `prodigi` | un fichier, pages simples, couverture comprise | aucun | 24 à 500 |

`peecho` est le profil de départ, et celui qui sert à [commander](/fr/docs/commander/). `generique` est fait pour l’imprimeur du coin.

<div class="note">

Aucun livre n’a encore été commandé avec `lulu` ou `prodigi`. `lulu` attend en plus des couleurs CMJN, que Booklibre ne produit pas, et le contrôle le dit. Prenez-les comme des points de départ.

</div>

Si votre imprimeur demande un profil qui n’existe pas, [ouvrez un ticket](https://github.com/alexis-morain/booklibre/issues) avec ses consignes de fichier. Un profil est un tableau de valeurs, et cela fait une bonne première contribution.
