---
title: Installer Booklibre
menu: Installer
description: Télécharger Booklibre pour macOS ou Windows, vérifier le fichier, passer l’avertissement SmartScreen, ou le compiler soi-même sous Linux.
key: installer
---

Prenez l’installateur sur la [page de téléchargement](/fr/#get) ou dans les [versions publiées sur GitHub](https://github.com/alexis-morain/booklibre/releases/latest). Il n’y a pas de compte à créer.

## macOS

Il faut macOS 11 ou plus récent. Deux fichiers sont proposés : `macos-arm64` pour les Mac à puce Apple (M1 et suivants), `macos-x64` pour les Mac Intel. En cas de doute, ouvrez le menu Pomme, puis « À propos de ce Mac ».

1. Ouvrez le fichier `.dmg`.
2. Glissez Booklibre dans le dossier Applications.
3. Lancez-le depuis ce dossier.

L’app est signée et notariée par Apple, elle s’ouvre donc sans avertissement. Ne sautez pas la deuxième étape : lancée depuis l’image disque, macOS en exécute une copie temporaire, et [brancher une IA](/fr/docs/ia/) ne marchera pas.

## Windows

Téléchargez le fichier `.msi` et ouvrez-le. L’installateur n’est pas encore signé, SmartScreen peut donc afficher « Windows a protégé votre ordinateur ». Cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ».

<div class="note">

La version Windows est construite et testée automatiquement à chaque changement, mais elle a peu servi sur de vraies machines. Si quelque chose cloche, [dites-le-nous](https://github.com/alexis-morain/booklibre/issues) : c’est le signalement le plus utile que vous puissiez envoyer. Les photos HEIC et RAW ne sont pas lues sous Windows, voir [les plateformes](/fr/docs/plateformes/).

</div>

## Vérifier le fichier téléchargé

Chaque installateur est accompagné d’un fichier `.sha256`. Sur macOS, mettez les deux dans le même dossier et lancez :

```bash
shasum -a 256 -c Booklibre-1.5.1-macos-arm64.dmg.sha256
```

La réponse doit se terminer par `OK`.

## Linux, ou depuis les sources

Il n’y a pas encore de paquet Linux. Le moteur, la ligne de commande et l’éditeur se compilent depuis les sources, et chaque changement est testé sous Linux.

Il vous faut une version stable de Rust, Node 20 ou plus récent, et les [prérequis de Tauri](https://tauri.app/start/prerequisites/) pour votre système.

```bash
git clone https://github.com/alexis-morain/booklibre.git
cd booklibre
cargo build --release
```

La ligne de commande se trouve alors dans `target/release/booklibre`. Pour lancer l’éditeur :

```bash
cd crates/booklibre-app
npm install
npm run tauri dev
```

## Mises à jour

Au lancement, Booklibre demande à son site s’il existe une version plus récente. Si c’est le cas, un bandeau propose de l’installer. Rien ne se télécharge avant votre clic.

Cette vérification se désactive dans les Préférences, sous « Mises à jour ». Le contenu de la demande est décrit dans [confidentialité et réseau](/fr/docs/confidentialite/).

## Désinstaller

Supprimez l’app comme n’importe quelle autre. Vos albums restent sur le disque, dans le dossier indiqué par « Fichier », « Stockage… ». Supprimez-les d’abord depuis cet écran si vous ne voulez rien laisser. Vos photos n’y sont jamais : Booklibre les lit là où elles sont.
