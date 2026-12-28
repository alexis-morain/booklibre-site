---
title: Le PDF d’impression
menu: Le PDF
description: Ce que contient le fichier remis à l’imprimeur. Normes, fond perdu, couleurs, polices, résolution, ordre des pages et exports reproductibles.
key: pdf
---

Le PDF fait foi. Quand l’écran et le fichier se contredisent, le fichier a raison et l’écran a un bug.

## En un coup d’œil

<dl>
<dt>Résolution</dt><dd>300 dpi. Une photo qui a moins de pixels n’est pas gonflée : le fichier donne ce qu’elle a.</dd>
<dt>Norme</dt><dd>PDF/X-4, le format d’échange des imprimeurs, et PDF/A-2b.</dd>
<dt>Couleurs</dt><dd>RVB, avec sRGB comme intention de sortie. Une photo dans un autre espace, comme le Display P3 d’un iPhone, garde son profil et n’est pas convertie.</dd>
<dt>Polices</dt><dd>Incorporées en entier. Le texte reste du texte.</dd>
<dt>Fond perdu</dt><dd>3 mm sur les bords extérieurs, ou aucun quand l’imprimeur n’en veut pas.</dd>
<dt>Traits de coupe</dt><dd>Aucun.</dd>
</dl>

Nous mesurons PDF/A-2b avec veraPDF. Aucun outil gratuit ne sait certifier PDF/X-4 : cette partie est déclarée, et le dernier mot revient au contrôle de l’imprimeur.

## Fond perdu et zone sûre

Une lame ne coupe jamais exactement au bon endroit. Une photo qui va jusqu’au bord doit le dépasser, sinon un filet blanc peut apparaître. Et un texte trop près du bord peut perdre une lettre.

<figure>
<svg viewBox="0 0 480 250" role="img" aria-label="Une page vue par l’imprimeur : le fond perdu à l’extérieur, la ligne de coupe, et la zone sûre à l’intérieur.">
<rect class="d-photo" x="110" y="14" width="260" height="220"/>
<rect class="d-sheet" x="122" y="26" width="236" height="196"/>
<rect class="d-mark" x="122" y="26" width="236" height="196"/>
<rect class="d-dash" x="146" y="50" width="188" height="148"/>
<text class="d-onpaper" x="240" y="129" text-anchor="middle">zone sûre</text>
<path class="d-line" d="M116 20H84M122 60H84"/>
<text class="d-small" x="78" y="25" text-anchor="end">fond perdu</text>
<text class="d-small" x="78" y="65" text-anchor="end">coupe</text>
</svg>
<figcaption>Tout ce qui doit survivre à la coupe se mesure depuis la ligne de coupe, pas depuis le bord de la feuille.</figcaption>
</figure>

## Planches ou pages simples

Booklibre compose toujours des planches. Certains imprimeurs relient des planches, d’autres veulent une page de PDF par page du livre. La différence se règle à l’export, par le profil de l’imprimeur.

Pour Peecho, chaque planche est coupée au pli. La couverture vient en tête, la première page de gauche disparaît puisqu’elle est collée à la couverture, et une page blanche ferme le livre. L’album lui-même ne change pas : mêmes planches, même nombre de pages.

## Les photos dans le fichier

Quand un JPEG va dans son cadre sans aucun changement, ses données sont recopiées telles quelles, sans seconde compression. Booklibre vérifie d’abord que le fichier est complet. Une photo réglée, ou trop grande pour son cadre, est décodée, réduite et compressée de nouveau.

## Même album, même fichier

Deux exports du même album donnent les mêmes octets, si vous fixez la date :

```bash
SOURCE_DATE_EPOCH=0 booklibre -o mon-album --print
```

Cela ressemble à un détail. C’est ainsi que nous prouvons qu’un changement dans le code n’a pas modifié une seule page des albums de référence.

## Les profils d’imprimeurs

Tout ce qui dépend d’un imprimeur est une donnée, pas du code : fond perdu, zone sûre, nombre de pages, dos, un ou deux fichiers. En ajouter un, c’est le décrire. Voir [formats et imprimeurs](/fr/docs/formats/).

Aucun imprimeur n’a son mot à dire sur le contenu. Ni filigrane, ni logo, ni code-barres n’est ajouté à votre fichier.
