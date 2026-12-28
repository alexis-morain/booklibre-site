---
title: Comment les photos sont choisies
menu: Le choix des photos
description: Les règles qui écartent une photo, avec leurs vrais seuils. Rafales, jumelles, captures d’écran, score, chapitres, et le cas des petits dossiers.
key: curation
---

Le but n’est pas de trouver les meilleures photos. C’est de retirer celles qui affaibliraient le livre : la deuxième prise du même sourire, la capture d’écran, l’image trop petite pour l’impression. Ce qui reste est classé, et le livre prend ce qu’il a la place de prendre.

## Ce qui sort d’abord

Ces photos partent avant toute comparaison :

- les fichiers qui ne s’ouvrent pas ;
- celles que vous avez rejetées dans Lightroom ou ailleurs ;
- celles qui sont trop petites pour le plus petit cadre du format ;
- les panoramas plus de 2,8 fois plus larges que hauts ;
- les images sans aucune trace d’appareil photo : captures d’écran, images d’une messagerie.

Cette dernière règle ne s’applique que si plus de la moitié du dossier porte des données d’appareil. Dans une boîte de tirages numérisés, elle écarterait sinon toute la famille.

## Trouver les doublons

Chaque photo reçoit une empreinte de 64 bits, qui décrit comment le clair et le sombre se succèdent dans l’image. Deux images semblables ont des empreintes semblables, et le nombre de bits qui diffèrent mesure la distance.

| Cas | Temps entre les prises | Bits différents admis |
| --- | --- | --- |
| Rafale | 4 secondes | 12 |
| Même scène | 15 minutes | 11, ou jusqu’à 22 si les couleurs sont proches |
| Jumelles | sans limite | 8, avec des couleurs proches |

Une photo est comparée aux huit dernières gardées, pas seulement à la précédente. Portrait, paysage, portrait à nouveau : c’est toujours le même moment.

Il ne reste qu’une photo par groupe, celle qui a le meilleur score.

## Le score

```text
score = ln(1 + netteté) × (0,5 + 0,5 × exposition)
```

La netteté compte à travers un logarithme, pour qu’une photo de gravier très détaillée ne batte pas tous les portraits. Chaque étoile multiplie le score par 1,18, et un visage détecté par 1,15. Une photo sans date fiable perd les trois quarts du sien : c’est souvent une image que quelqu’un vous a envoyée.

Voilà tout ce que le logiciel sait de la beauté, et c’est peu. Il ne peut pas deviner que la photo floue est la seule avec votre grand-père. C’est pour cela que rien n’est jeté, et que la [vue Tri](/fr/docs/tri/) existe.

## Les chapitres

Un trou de huit heures ou plus entre deux photos ouvre un nouveau chapitre. En pratique, c’est une nuit.

Le chapitre porte ses dates comme titre. Si les photos ont une position, la ville la plus proche passe devant, trouvée dans une liste livrée avec l’app.

## Les petits dossiers

En dessous de 25 photos, les statistiques ne veulent rien dire : « même scène en quinze minutes » en retirerait deux sur trois. Seules restent alors les règles certaines : rafales, jumelles, fichiers illisibles, photos trop petites. Le livre adapte sa longueur à ce que vous lui avez donné.

## Où lire le résultat

Chaque photo écartée est notée dans `curation.json`, dans le dossier de l’album, avec sa raison et la photo qui lui a été préférée. La vue Tri, c’est ce fichier en images.

Le code se trouve dans [`pipeline.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/pipeline.rs).
