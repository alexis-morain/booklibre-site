---
title: Plateformes
description: Ce qui marche sur macOS, Windows et Linux, ce qui manque à chacun, et pourquoi certaines fonctions n’existent que sur Mac.
key: plateformes
---

Le moteur est le même partout, et chaque changement est testé sur les trois systèmes. Les différences viennent de ce que le système lui-même sait faire.

| | macOS | Windows | Linux |
| --- | --- | --- | --- |
| Installateur | `.dmg`, puce Apple et Intel | `.msi`, 64 bits | aucun, à compiler |
| Signé | oui, notarié par Apple | pas encore | |
| JPEG, PNG | oui | oui | oui |
| HEIC, RAW | oui | non | non |
| Import depuis Apple Photos | oui | non | non |
| Composer, modifier, exporter | oui | oui | oui |
| Essayé à la main | tous les jours | très peu | pas encore |

macOS 11 est la plus ancienne version prise en charge.

## Pourquoi HEIC et RAW sur Mac seulement

macOS décode ces formats lui-même, et Booklibre le lui demande. Ailleurs, il faudrait livrer un décodeur. Ceux que nous avons regardés ont des licences qui ne conviennent pas au projet : pour l’instant, ces fichiers sont donc comptés, mais pas ouverts.

Sous Windows et Linux, convertissez-les en JPEG de pleine qualité avant de composer.

## Windows et Linux ont besoin de vous

Les tests automatiques disent que le moteur produit le bon fichier. Ils ne disent pas qu’une fenêtre s’ouvre à la bonne taille ou qu’un menu sort de l’écran. Si vous essayez Booklibre sur l’un de ces systèmes, [un court rapport](https://github.com/alexis-morain/booklibre/issues) nous aide, même quand tout s’est bien passé.

## Ni app de téléphone, ni version web

La [démo](/demo/) tourne dans un navigateur, sur un album déjà composé. Le logiciel, lui, a besoin d’accéder à vos dossiers et fonctionne sur un ordinateur.
