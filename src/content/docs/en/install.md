---
title: Install Booklibre
menu: Install
description: Download Booklibre for macOS or Windows, check the file, get past the SmartScreen warning, or build it from source on Linux.
key: installer
---

Get the installer from the [download page](/#get) or from the [releases on GitHub](https://github.com/alexis-morain/booklibre/releases/latest). There is no account to create.

## macOS

You need macOS 11 or later. Two files are offered: `macos-arm64` for Macs with an Apple chip (M1 and later), `macos-x64` for Intel Macs. If you are not sure, open the Apple menu, then “About This Mac”.

1. Open the `.dmg` file.
2. Drag Booklibre into the Applications folder.
3. Open it from there.

The app is signed and notarized by Apple, so it opens without a warning. Do take the second step: started from the disk image, macOS runs a temporary copy, and [connecting an AI](/docs/ai/) will not work.

## Windows

Download the `.msi` file and open it. The installer is not signed yet, so SmartScreen may say “Windows protected your PC”. Click “More info”, then “Run anyway”.

<div class="note">

The Windows version is built and tested automatically with every change, but it has not been tried much on real machines. If something is off, [tell us](https://github.com/alexis-morain/booklibre/issues): it is the most useful report you can send. HEIC and RAW photos are not read on Windows, see [platforms](/docs/platforms/).

</div>

## Check the file you downloaded

Each installer comes with a `.sha256` file. On macOS, put both files in the same folder and run:

```bash
shasum -a 256 -c Booklibre-1.5.2-macos-arm64.dmg.sha256
```

The answer should end with `OK`.

## Linux, or from source

There is no Linux package yet. The engine, the command line and the editor all build from source, and every change is tested on Linux.

You need a stable Rust toolchain, Node 20 or later, and the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your system.

```bash
git clone https://github.com/alexis-morain/booklibre.git
cd booklibre
cargo build --release
```

The command line is then in `target/release/booklibre`. To start the editor:

```bash
cd crates/booklibre-app
npm install
npm run tauri dev
```

## Updates

When Booklibre starts, it asks its website whether a newer version exists. If there is one, a banner offers to install it. Nothing is downloaded until you click.

You can turn this check off in Preferences, under “Updates”. What the request contains is described in [privacy and network](/docs/privacy/).

## Remove Booklibre

Delete the app, as you would any other. Your albums stay on the disk, in the folder shown by “File”, “Storage…”. Delete them from that screen first if you want nothing left. Your photos are never in there: Booklibre reads them where they are.
