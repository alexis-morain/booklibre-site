---
title: Dépannage
description: Photos absentes, export bloqué, album qui ne s’ouvre pas, première composition lente. Les problèmes courants, et comment signaler les autres.
key: depannage
---

## Il manque des photos dans le livre

Regardez dans la vue Tri (<kbd>⌘2</kbd>), la raison y est écrite. Si la photo n’y est pas non plus, c’est qu’elle n’a pas été lue. Le HEIC et le RAW ne se lisent que sur macOS, et l’écran qui suit la composition dit combien de fichiers ont été laissés.

## Le livre est plus court que demandé

Le nombre de planches est un objectif. Quand le dossier n’a pas assez de photos différentes, Booklibre fait un livre plus court plutôt que de le remplir de doublons. Choisissez une page plus petite si beaucoup de photos manquent de pixels, ou repêchez-en dans la vue Tri.

## Un dossier de photos numérisées sort dans le désordre

Une photo numérisée porte la date de la numérisation, pas celle de la prise de vue. Déplacez les planches à la main dans la vue Planches, ou corrigez les dates dans un logiciel photo avant de composer.

## « Dossier photo introuvable »

Le dossier a été déplacé ou renommé, ou le disque n’est pas branché. Cliquez sur « Retrouver le dossier… ». En attendant, vous pouvez modifier l’album, mais pas l’exporter en pleine résolution.

## L’export est bloqué

Dans Envoi, chaque ligne dit ce qui ne va pas et porte un bouton pour y aller. Les deux cas les plus courants : le livre a trop peu de pages pour la reliure, ou un texte que vous avez posé dépasse le bord de la page. Voir [contrôler et exporter](/fr/docs/exporter/).

## La page imprimée est différente

Comparez avec « Feuilleter » (<kbd>⇧⌘P</kbd>), qui montre le PDF lui-même. Si le défaut s’y trouve, il est dans le fichier : [signalez-le](https://github.com/alexis-morain/booklibre/issues). Si le PDF est bon, c’est une question d’impression. Le papier est toujours plus sombre qu’un écran.

## La première composition est lente

Chaque photo doit être ouverte et mesurée une fois. La fois suivante, sur le même dossier, les mesures sont déjà là et quelques secondes suffisent.

## Un album prend beaucoup de place

« Fichier », « Stockage… » montre ce qu’occupe chaque album. Les vignettes peuvent être vidées sans rien perdre, elles reviennent quand vous ouvrez l’album.

## Le fichier de l’album est abîmé

Chaque enregistrement garde la version d’avant dans `album.json.bak`, à côté d’`album.json`. Quittez Booklibre, mettez une copie d’`album.json` à l’abri, puis remplacez-le par la sauvegarde. C’est du texte, et [son format est documenté](/fr/docs/fichier-album/).

## Windows affiche un avertissement à l’installation

L’installateur n’est pas encore signé. Voir [installer](/fr/docs/installer/).

## Signaler un problème

Dans le menu Aide, choisissez « Signaler un problème… », « Signaler une planche ratée… » ou « Signaler un recadrage raté… ». Booklibre prépare un rapport et vous le montre. Il contient des chiffres et des noms de fichiers, jamais un chemin, une position GPS ou une légende. Il ouvre ensuite une page GitHub déjà remplie, et c’est vous qui décidez de la publier.

Sans compte GitHub, copiez le rapport et envoyez-le à [hello@booklibre.app](mailto:hello@booklibre.app). Pour une question ou une idée, passez par les [discussions](https://github.com/alexis-morain/booklibre/discussions).
