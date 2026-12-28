---
title: Le linter d’albums
menu: Le linter
description: Booklibre compte les défauts de ses propres albums, comme un linter relit du code. Les quinze compteurs, leurs limites, et comment le lancer.
key: linter
---

Un développeur lance un linter pour trouver les erreurs de son code avant que quelqu’un le lise. Booklibre fait la même chose avec les albums. Le linter ouvre un livre composé et compte ce qu’un lecteur attentif remarquerait.

Il a un seul but : quand les règles de mise en page changent, savoir si les livres sont devenus meilleurs ou pires, sans dépendre de l’humeur du jour.

## Les compteurs qui ont une limite

Au-delà de la limite, l’album échoue.

| Compteur | Ce qu’il trouve | Limite |
| --- | --- | --- |
| `visage_coupe` | un visage coupé par son cadre | 0 |
| `orientation_trahie` | une photo forcée dans un cadre de la mauvaise forme | 0 |
| `doublon_planche` | deux photos presque identiques sur une planche | 0 |
| `ouverture_faible` | un chapitre qui s’ouvre sur une photo faible | 0 |
| `legende_manquante` | un chapitre sans son titre | 0 |
| `legende_sur_photo` | une légende imprimée sur une photo | 0 |
| `sous_resolution` | une photo sous 250 pixels par pouce | 3 |
| `chapitre_orphelin` | un chapitre qui tient sur une seule planche | 1 |
| `rythme_plat` | six planches ou plus sans pleine page | 1 |
| `repetition_gabarit` | la même disposition quatre fois de suite | 1 |

## Les compteurs qui informent

Ceux-ci portent sur ce que vous posez vous-même, ils sont donc comptés sans verdict : `objet_hors_marge` (un objet hors de la marge), `objet_deborde` (un texte qui dépasse de son bloc), `ornement_sur_photo`, `sticker_sur_photo` et `caractere_absent` (un caractère que la police ne sait pas dessiner).

## Le lancer sur votre album

```bash
booklibre -o mon-album --audit
```

La réponse est en JSON, avec la planche et la cause de chaque défaut. La commande sort en erreur quand une limite est dépassée, on peut donc l’utiliser dans un script.

Un album que vous avez modifié peut échouer, et ce n’est pas grave. Le linter juge ce que la machine a proposé. Vous avez le droit d’ouvrir un chapitre sur une photo floue parce que vous l’aimez.

## L’autre mesure : ce que vous avez corrigé

Aucun compteur ne dit si un livre est bon. Il y a un meilleur indice : ce qu’une personne change ensuite.

```bash
booklibre -o mon-album --reprise
```

Cette commande compare votre album à la première proposition et donne la part de planches que vous avez touchées. Sous 10 %, c’est bon. Au-delà de 30 %, le brouillon ne valait pas grand-chose, et la commande échoue.

Le chiffre reste sur votre ordinateur. Si vous voulez le partager, le menu Aide propose un rapport pour les planches ratées.

## Le linter et le Composer partagent leurs seuils

Les 250 pixels par pouce, le facteur 1,4, la distance entre doublons : chaque valeur est écrite une seule fois, dans [`audit.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/audit.rs), et le Composer l’importe. Sans cela, l’un finirait par juger selon des règles que l’autre ignore.

Les trois jeux de photos de référence restent privés, ce sont des vacances. Leurs mesures sont dans le dépôt, positions arrondies, et elles suffisent à n’importe qui pour composer les mêmes albums et retrouver les mêmes comptes.
