---
title: Command line
description: Compose, check and export an album without opening the editor. The useful options of the booklibre command, with examples.
key: cli
---

The `booklibre` command has the same engine as the editor. It is not in the installers: [build it from source](/docs/install/), it takes one command.

## Compose an album

```bash
booklibre ~/Pictures/kyoto -o kyoto --title "Kyoto" --langue en
```

The folder `kyoto` then holds the [album file](/docs/album-file/) and a preview in PDF. You can open it in the editor.

| Option | Role | Default |
| --- | --- | --- |
| `-o`, `--out` | folder of the album | `album-out` |
| `-t`, `--title` | title | name of the photo folder |
| `-s`, `--spreads` | number of spreads aimed at | `48` |
| `-f`, `--format` | [page size](/docs/page-sizes/), or width×height in millimetres, such as `240x180` | `carre-21` |
| `--densite` | pace: `aeree`, `equilibree`, `dense` | `equilibree` |
| `--langue` | language of the words written in the book: `fr`, `en` | `fr` |
| `--legendes` | under the photos: `date`, `lieu`, `date-lieu` | nothing |
| `--theme` | `mariage`, `anniversaire`, `vacances`, `naissance`, `famille` | none |
| `--garde` | adds a half-title page | off |
| `--variantes` | also writes the two other proposals | off |

## Export

```bash
booklibre -o kyoto --print
```

This writes `album-print.pdf` at 300 dpi. The photo folder must be available. Add `--profil` to choose the printer:

```bash
booklibre -o kyoto --print --profil generique
```

With a printer that wants the cover in a separate file, such as `lulu`, `--cover` writes `album-cover.pdf`. For `peecho` and `lulu`, `--preparer` gathers what they expect in one folder, with the technical sheet, and checks it:

```bash
booklibre -o kyoto --preparer to-print --profil peecho
```

## Check

| Option | Role | Fails when |
| --- | --- | --- |
| `--prevol` | checks the album against the rules of the printer | a defect blocks printing |
| `--audit` | runs [the linter](/docs/linter/) | a counter passes its limit |
| `--reprise` | measures how much you corrected | over 30 % of the spreads |

All three print JSON and return an error code, so they fit in a script.

## Change the page size

```bash
booklibre -o kyoto --bascule portrait-a4 --essai
```

With `--essai`, the command says what would change and writes nothing. Remove it to apply.

## Lists

`--formats` lists the page sizes, `--profils` the printers, `--help` everything else, including options meant for the tests of the project.

Many option names are in French, because the code started that way.
