---
title: Contribuer
description: Aider Booklibre, avec ou sans code. Signaler une planche ratée, ajouter un ornement, corriger un bug, et ce qu’il faut savoir avant une pull request.
key: contribuer
---

Une seule personne entretient Booklibre. Un signalement précis vaut autant qu’un correctif.

## Sans code

- Signalez une planche ratée. Dans le menu Aide, « Signaler une planche ratée… » prépare tout. C’est ainsi que les règles de mise en page progressent.
- Essayez-le sous Windows ou Linux et [racontez ce qui s’est passé](https://github.com/alexis-morain/booklibre/issues).
- Donnez votre avis sur un premier brouillon, dans les [discussions](https://github.com/alexis-morain/booklibre/discussions) : l’auriez-vous montré à quelqu’un ?
- Corrigez ces pages. Chacune se termine par un lien vers sa source sur GitHub.
- [Soutenez le projet](/fr/soutenir/) s’il vous a fait gagner une soirée.

## Avec un dessin

Un ornement, c’est un fichier SVG et une entrée dans `pack.toml`, sans code à écrire. Il doit être dans le domaine public ou sous CC0 : une licence qui demande une mention suivrait chaque livre où il est imprimé. Pour un sticker, un thème ou une disposition, ouvrez d’abord un ticket.

## Avec du code

[Compilez Booklibre depuis les sources](/fr/docs/installer/), puis lancez le contrôle :

```bash
./scripts/check.sh
```

Il compile le projet, lance les tests, compose les albums de référence dans tous les formats, les passe au linter et compare les deux géométries. Il doit être vert avant votre changement et après. Le même script tourne sur macOS, Windows et Linux pour chaque pull request, et il n’y a pas d’autre barrière.

Les tickets marqués [good first issue](https://github.com/alexis-morain/booklibre/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) ne demandent pas de connaître le moteur. Dites dans le ticket que vous le prenez.

### Quatre choses qui surprennent

1. La position des cadres est calculée deux fois, en Rust pour le PDF et en TypeScript pour l’écran. Changez les deux dans le même commit. C’est le PDF qui a raison.
2. Le linter et le Composer partagent leurs seuils. C’est un seul réglage, dans `audit.rs`.
3. `album.origin.json` n’est jamais réécrit. C’est la référence qui sert à mesurer les corrections.
4. La police de départ est deux fois dans le dépôt, une pour le PDF et une pour l’écran. Remplacez les deux ou aucune.

### Une bonne pull request

Elle est petite et traite un seul sujet. Si elle change ce que produit le Composer, elle donne les comptes du linter avant et après. Un nouveau comportement arrive avec le test qui le prouve.

Les commentaires disent pourquoi, pas quoi, et sont en anglais. Les mots du projet sont dans [le glossaire](/fr/docs/glossaire/), et plus en détail dans [`CONTEXT.md`](https://github.com/alexis-morain/booklibre/blob/main/CONTEXT.md).

Avant d’écrire une grosse fonction, ouvrez une discussion. Lisez aussi [ce que nous refusons](/fr/docs/principes/) : il serait dommage de passer un week-end sur quelque chose que nous déclinerons.

## Licence

Le code est sous GPL-3.0-or-later. En contribuant, vous acceptez cette licence pour votre part, avec la [permission additionnelle](https://github.com/alexis-morain/booklibre/blob/main/LICENSE-APPSTORE.md) qui autorise la distribution sur le Mac App Store.

## Un problème de sécurité

Pas dans un ticket public, s’il vous plaît. Écrivez à [security@booklibre.app](mailto:security@booklibre.app). Vous aurez une réponse sous 48 heures.
