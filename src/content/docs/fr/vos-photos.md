---
title: Vos photos
description: Les fichiers que lit Booklibre, l’usage qu’il fait de vos étoiles, des dates et des lieux, et comment partir d’Apple Photos ou de Google Takeout.
key: photos
---

Booklibre lit un dossier et tout ce que contiennent ses sous-dossiers. Il n’y a pas de bibliothèque à construire ni d’étape d’import. Il ouvre les photos sur place et n’y écrit jamais.

## Formats

| Format | macOS | Windows, Linux |
| --- | --- | --- |
| JPEG, PNG | lu | lu |
| HEIC, HEIF | lu | compté, pas lu |
| RAW (CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2…) | lu | compté, pas lu |

Sur macOS, le HEIC et le RAW passent par le décodeur du système. Un fichier RAW contient en général un JPEG fabriqué par l’appareil, avec ses couleurs. Booklibre prend celui-là, et ne va chercher les données du capteur que si un cadre demande plus de pixels.

Là où le HEIC et le RAW ne se lisent pas, l’écran dit combien de fichiers ont été laissés. Convertissez-les d’abord en JPEG si vous en avez besoin.

## Vos étoiles comptent

Si vous avez déjà trié vos photos dans Lightroom, digiKam, darktable ou un autre logiciel, Booklibre lit le résultat : fichiers XMP à côté des photos, XMP dans la photo, ou note Windows.

- Une photo rejetée n’entre jamais dans le livre.
- Une étoile augmente le score de la photo. Cinq étoiles le doublent à peu près : votre préférée passe devant une voisine plus nette.

## Dates et lieux

La date vient des données de l’appareil. Elle décide de l’ordre du livre et du début des chapitres. Quand un dossier n’a aucune donnée d’appareil, des tirages numérisés par exemple, Booklibre se rabat sur la date des fichiers et le dit.

Si la photo porte une position GPS, le nom de la ville est cherché dans une liste livrée avec l’app. Rien n’est demandé en ligne.

Un export Google Takeout fonctionne tel quel : les fichiers `.json` posés à côté des photos rendent les dates et les lieux que Google en a retirés.

## Depuis Apple Photos

Sur Mac, cliquez sur « Importer un album de Photos » à l’accueil. macOS vous demande l’accès la première fois. Choisissez un album : ses photos sont copiées dans un dossier que vous pouvez voir, puis composées comme les autres. Rien n’est jamais écrit dans votre photothèque.

Les photos restées dans iCloud sont comptées et nommées. Booklibre ne les télécharge que si vous le demandez.

## Si le dossier change de place

Un album garde l’adresse de ses photos, pas les photos. Si le dossier est renommé ou le disque débranché, l’album s’ouvre quand même, sur ses vignettes, mais ne peut pas s’exporter en pleine résolution. Cliquez sur « Retrouver le dossier… » et montrez-lui le nouvel emplacement. Booklibre vérifie que ce sont bien les mêmes photos.

## Conseils

Donnez-lui le dossier brut, ratées comprises. Le ménage préalable est un travail que le logiciel fait bien, et vous verrez ce qu’il a retiré.

Un voyage ou une année par dossier donne un meilleur livre que dix ans d’un coup. Le nombre de pages est limité, et trop d’événements, c’est une photo chacun.
