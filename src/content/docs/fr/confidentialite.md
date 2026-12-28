---
title: Confidentialité et réseau
description: Toutes les connexions que Booklibre peut ouvrir, ce qu’elles envoient et quand. Ni compte, ni télémétrie, et presque tout marche hors ligne.
key: reseau
---

Booklibre fonctionne réseau coupé. Composer, modifier, contrôler, exporter : rien de cela n’a besoin d’une connexion. Il n’y a ni compte ni télémétrie, même anonyme.

Voici toutes les connexions qu’il peut ouvrir.

## De lui-même : la recherche de mise à jour

Au lancement, l’app demande `booklibre.app/latest.json`, un petit fichier qui donne le numéro de la dernière version. Si le site ne répond pas, elle demande à GitHub. La requête porte votre adresse IP, comme toute requête, et aucun identifiant.

Vous pouvez la couper dans les Préférences. Plus rien ne sort alors tant que vous n’ouvrez pas Envoi.

## Quand vous ouvrez Envoi

L’app demande à `api.booklibre.app` quels livres et quels pays sont ouverts à la commande. Rien de votre album ne figure dans cette demande.

## Quand vous commandez

Chaque choix demande un prix, avec le format, la reliure, le nombre de pages et le pays. Après votre confirmation, le PDF est envoyé, avec le titre du dos. Ce PDF contient votre album, photos comprises.

Peecho vient chercher le fichier une fois le livre payé. Vous saisissez votre nom, votre adresse et votre carte sur sa page, et Booklibre ne les reçoit jamais.

## Quand vous partagez un aperçu

Une image réduite par planche, la couverture et le titre partent vers `share-api.booklibre.app`. Les données de l’appareil et les positions sont retirées. Détails dans [partager un aperçu](/fr/docs/partager-un-apercu/).

## Quand vous demandez à Photos une image d’iCloud

Sur Mac, l’import depuis Photos peut demander à macOS de télécharger ce qui est resté dans iCloud. C’est la connexion d’Apple, à votre demande.

## Quand vous branchez une IA

Le serveur de Booklibre n’ouvre aucune connexion, mais l’IA que vous y branchez, si. Voir [brancher une IA](/fr/docs/ia/).

## Quand vous signalez un problème

L’app prépare le texte et ouvre une page GitHub dans votre navigateur. Elle n’envoie rien elle-même.

## Ne nous croyez pas sur parole

- L’interface ne peut pas atteindre le réseau : sa politique de sécurité le lui interdit. Tous les appels passent par la partie Rust, où il est facile d’en faire la liste.
- Un moniteur réseau comme Little Snitch ou Wireshark vous montrera le reste.
- [SECURITY.md](https://github.com/alexis-morain/booklibre/blob/main/SECURITY.md) décrit chaque appel, champ par champ.

Si vous en trouvez un qui n’est pas dans cette liste, c’est un problème de sécurité. Écrivez à [security@booklibre.app](mailto:security@booklibre.app).

Cette page décrit le logiciel. Pour le site, les commandes et vos droits sur vos données, voyez la [politique de confidentialité](/privacy/).
