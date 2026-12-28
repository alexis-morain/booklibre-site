---
title: Comment les pages sont composées
menu: La mise en page
description: Pourquoi Booklibre compose des planches et non des pages, comment se construit le rythme du livre, et les règles que la mise en page n’enfreint jamais.
key: composition
---

La partie qui met le livre en page s’appelle le Composer. Il reçoit les photos retenues pour chaque chapitre, dans l’ordre, et répond à deux questions pour chaque planche : combien de photos, et dans quelle disposition.

## L’unité, c’est la planche

Quand vous ouvrez un livre, vous voyez deux pages à la fois. Une page calme à gauche et une page chargée à droite forment une composition, pas deux. Booklibre ne raisonne donc jamais sur une page seule.

<figure>
<svg viewBox="0 0 480 250" role="img" aria-label="Une planche : deux pages en vis-à-vis, le pli au milieu, et trois photos qui restent chacune de leur côté du pli.">
<rect class="d-sheet" x="20" y="16" width="440" height="200"/>
<rect class="d-photo-b" x="36" y="32" width="188" height="168"/>
<rect class="d-photo" x="256" y="32" width="188" height="78"/>
<rect class="d-photo" x="256" y="118" width="188" height="68"/>
<path class="d-dash" d="M240 8V224"/>
<text class="d-onpaper" x="256" y="203">Kyoto, 3 avril</text>
<text class="d-small" x="240" y="242" text-anchor="middle">le pli</text>
</svg>
<figcaption>Une planche. Le pli, c’est de la colle : ce qui s’y trouve disparaît.</figcaption>
</figure>

Aucune photo ne traverse le pli. Une image étalée sur deux pages est superbe à l’écran, puis la reliure en mange une bande au milieu, souvent là où se trouve le visage. C’est un choix du projet, pas une option.

## Le rythme

Un livre avec quatre photos sur chaque planche est une planche-contact. Le nombre de photos change d’une planche à l’autre, en suivant une série :

| Rythme | Photos sur les planches successives |
| --- | --- |
| Aéré | 1, 2, 2, 3, 1, 2, 4, 2, 1, 3 |
| Équilibré | 2, 3, 4, 2, 6, 3, 2, 8, 4, 3 |
| Dense | 3, 4, 6, 3, 8, 4, 6, 8, 4, 6 |

Ces nombres sont un point de départ. Quand une suite dure trop longtemps sans repos, une planche avec une seule grande photo s’intercale : après 3 planches dans un livre aéré, 5 dans un livre équilibré, 6 dans un livre dense.

## Ce qu’il ne fait jamais

- Mettre un portrait dans un cadre en largeur, ou l’inverse. La forme de la photo et celle de son cadre diffèrent au plus d’un facteur 1,4.
- Couper un visage avec le bord d’un cadre. Un visage détecté garde une marge de 4 %.
- Poser deux photos presque identiques sur la même planche.
- Ouvrir un chapitre sur une photo faible. Dans un chapitre de six photos ou plus, la première fait partie du meilleur quart.
- Employer quatre fois de suite la même disposition.

Il vise aussi 250 pixels par pouce dans chaque cadre. C’est un objectif : avec un dossier pauvre, quelques photos peuvent finir en dessous, et [le contrôle avant export](/fr/docs/exporter/) les nomme.

## Choisir la disposition

Pour un nombre de photos donné, il existe des dizaines de dispositions. Le Composer essaie celles qui peuvent porter ces photos sans enfreindre une règle, et compare ce que chacune couperait. Celle qui les respecte le mieux l’emporte.

Les meilleures photos de l’album reçoivent les grands cadres, et une pleine page quand elles ont assez de pixels.

## Trois propositions

Il n’y a pas de bonne réponse à « quelle longueur doit faire ce livre ». Booklibre en compose donc trois, avec les mêmes photos et les mêmes règles, à des rythmes différents. Vous en choisissez un avec vos yeux, ce qui va plus vite que de choisir des réglages.

## Après vous

Dès que vous modifiez une planche, elle est marquée comme la vôtre. Une recomposition la contourne et refait le reste. La première proposition est aussi gardée à part, intacte, dans `album.origin.json` : la comparer à votre livre final dit [combien vous avez dû corriger](/fr/docs/linter/).

Le code se trouve dans [`layout.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/layout.rs).
