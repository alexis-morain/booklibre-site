---
title: Comment ça marche
menu: Vue d’ensemble
description: Le chemin d’une photo, de votre dossier à la page imprimée, les quatre parties du code et les idées qui les tiennent ensemble.
key: fonctionnement
---

Aucun modèle ne décide dans Booklibre, et rien ne se passe sur un serveur. Le moteur est une chaîne de cinq étapes, écrite en Rust, qui donne chaque fois le même résultat pour le même dossier.

## Les cinq étapes

<ol class="path">
<li><b>Lire</b><span>Parcourt le dossier et ses sous-dossiers, relève les dates, les positions, les notes et les dimensions. Compte ce qu’il ne sait pas ouvrir au lieu de le passer sous silence.</span></li>
<li><b>Analyser</b><span>Fabrique une vignette de 1600 pixels par photo et la mesure : deux empreintes visuelles, netteté, exposition, couleurs, visages. Le résultat est gardé, ce travail ne se fait qu’une fois.</span></li>
<li><b>Trier</b><span>Écarte ce qui affaiblirait le livre et range le reste en chapitres. Voir <a href="/fr/docs/choix-des-photos/">le choix des photos</a>.</span></li>
<li><b>Composer</b><span>Donne à chaque planche ses photos et sa disposition, selon quelques règles qu’il n’enfreint jamais. Voir <a href="/fr/docs/composition/">la mise en page</a>.</span></li>
<li><b>Exporter</b><span>Dessine le PDF. C’est la seule étape qui a besoin des fichiers d’origine, ouverts un par un. Voir <a href="/fr/docs/pdf-impression/">le PDF d’impression</a>.</span></li>
</ol>

Travailler sur des vignettes, c’est ce qui garde le premier brouillon sous la minute et la mémoire basse. Un album de 600 photos n’a jamais 600 photos ouvertes.

## Un seul fichier décrit l’album

La composition ne produit pas un PDF, mais un fichier texte, [`album.json`](/fr/docs/fichier-album/). Il dit quelles photos vont sur quelle planche, avec quelle disposition et quel cadrage. Il ne dit pas où tombe chaque cadre au millimètre : cela se calcule à partir du nom de la disposition et de la taille de la page.

L’éditeur modifie ce fichier. La ligne de commande et le [serveur pour l’IA](/fr/docs/ia/) aussi, avec les mêmes fonctions. Le PDF est toujours redessiné à partir de lui, il n’existe donc pas de deuxième version de l’album qui pourrait contredire la première.

## Deux dessins de la même page

Ce que vous voyez dans l’éditeur est dessiné par TypeScript, et le PDF par Rust. Deux programmes qui dessinent la même page finissent tôt ou tard par diverger.

La géométrie est donc testée. À chaque changement, le côté Rust note la position de chaque objet dans des albums de référence, et le côté TypeScript doit retrouver les mêmes nombres. S’ils diffèrent, c’est le PDF qui a raison et l’écran qu’on corrige.

« Feuilleter » va un cran plus loin : il vous montre les pages du PDF, pas un dessin qui leur ressemble.

## Les parties du code

| Dossier | Rôle |
| --- | --- |
| `crates/booklibre-core` | le moteur : tout ce que décrit cette rubrique |
| `crates/booklibre-cli` | la [ligne de commande](/fr/docs/ligne-de-commande/) |
| `crates/booklibre-app` | l’éditeur : React pour l’interface, Tauri pour la fenêtre |
| `crates/booklibre-mcp` | le serveur qui laisse [votre IA](/fr/docs/ia/) travailler sur un album |

Le moteur ne sait rien des trois autres. On peut composer, contrôler et imprimer un livre sans jamais ouvrir une fenêtre.

## Comment on sait que c’est mieux

Un changement dans les règles de mise en page peut améliorer un album et en abîmer un autre sans que personne le voie. Avant chaque fusion, trois vrais jeux de photos sont donc recomposés dans tous les formats, et [le linter](/fr/docs/linter/) compte les défauts. Si un compte dépasse sa limite, le changement n’entre pas.
