---
title: Platforms
description: What works on macOS, Windows and Linux, what is missing on each, and why some features exist only on a Mac.
key: plateformes
---

The engine is the same everywhere, and each change is tested on the three systems. The differences come from what the system itself can do.

| | macOS | Windows | Linux |
| --- | --- | --- | --- |
| Installer | `.dmg`, Apple chip and Intel | `.msi`, 64-bit | none, build from source |
| Signed | yes, notarized by Apple | not yet | |
| JPEG, PNG | yes | yes | yes |
| HEIC, RAW | yes | no | no |
| Import from Apple Photos | yes | no | no |
| Compose, edit, export | yes | yes | yes |
| Tried by hand | every day | very little | not yet |

macOS 11 is the oldest version supported.

## Why HEIC and RAW only on a Mac

macOS decodes these formats itself, and Booklibre asks it to. Elsewhere we would have to ship a decoder. Those we looked at have licences that do not suit the project, so for the moment the files are counted, but not opened.

On Windows and Linux, convert them to JPEG at full quality before composing.

## Windows and Linux need you

Automatic tests say that the engine gives the right file. They do not say that a window opens at the right size or that a menu falls off the screen. If you try Booklibre on one of these systems, [a short report](https://github.com/alexis-morain/booklibre/issues) helps, including when everything went well.

## No phone app, no web version

The [demo](/demo/) runs in a browser, on an album that is already composed. The software itself needs access to your folders and works on a computer.
