---
title: Ligne de commande
description: Composer, contrôler et exporter un album sans ouvrir l’éditeur. Les options utiles de la commande booklibre, avec des exemples.
key: cli
---

La commande `booklibre` a le même moteur que l’éditeur. Elle n’est pas dans les installateurs : [compilez-la depuis les sources](/fr/docs/installer/), une commande suffit.

## Composer un album

```bash
booklibre ~/Pictures/kyoto -o kyoto --title "Kyoto" --langue fr
```

Le dossier `kyoto` contient alors le [fichier de l’album](/fr/docs/fichier-album/) et un aperçu en PDF. Il s’ouvre dans l’éditeur.

| Option | Rôle | Valeur de départ |
| --- | --- | --- |
| `-o`, `--out` | dossier de l’album | `album-out` |
| `-t`, `--title` | titre | nom du dossier de photos |
| `-s`, `--spreads` | nombre de planches visé | `48` |
| `-f`, `--format` | [format de page](/fr/docs/formats/), ou largeur×hauteur en millimètres, comme `240x180` | `carre-21` |
| `--densite` | rythme : `aeree`, `equilibree`, `dense` | `equilibree` |
| `--langue` | langue des mots écrits dans le livre : `fr`, `en` | `fr` |
| `--legendes` | sous les photos : `date`, `lieu`, `date-lieu` | rien |
| `--theme` | `mariage`, `anniversaire`, `vacances`, `naissance`, `famille` | aucun |
| `--garde` | ajoute une page de garde | non |
| `--variantes` | écrit aussi les deux autres propositions | non |

## Exporter

```bash
booklibre -o kyoto --print
```

Cette commande écrit `album-print.pdf` à 300 dpi. Le dossier de photos doit être accessible. Ajoutez `--profil` pour choisir l’imprimeur :

```bash
booklibre -o kyoto --print --profil generique
```

Pour un imprimeur qui veut la couverture à part, comme `lulu`, `--cover` écrit `album-cover.pdf`. Pour `peecho` et `lulu`, `--preparer` réunit ce qu’ils attendent dans un dossier, avec la fiche technique, et le contrôle :

```bash
booklibre -o kyoto --preparer a-imprimer --profil peecho
```

## Contrôler

| Option | Rôle | Échoue quand |
| --- | --- | --- |
| `--prevol` | contrôle l’album selon les règles de l’imprimeur | un défaut empêche l’impression |
| `--audit` | lance [le linter](/fr/docs/linter/) | un compteur dépasse sa limite |
| `--reprise` | mesure ce que vous avez corrigé | plus de 30 % des planches |

Les trois écrivent du JSON et rendent un code d’erreur, elles ont donc leur place dans un script.

## Changer de format

```bash
booklibre -o kyoto --bascule portrait-a4 --essai
```

Avec `--essai`, la commande dit ce qui changerait et n’écrit rien. Retirez-le pour appliquer.

## Les listes

`--formats` donne les formats de page, `--profils` les imprimeurs, `--help` tout le reste, y compris des options qui servent aux tests du projet.
