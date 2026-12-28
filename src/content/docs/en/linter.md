---
title: The album linter
menu: The linter
description: Booklibre counts the defects of its own albums, the way a linter reads code. The fifteen counters, their limits, and how to run it.
key: linter
---

A programmer runs a linter to find mistakes in code before anyone reads it. Booklibre does the same with albums. The linter opens a composed book and counts what a careful reader would notice.

It has one purpose: when the layout rules change, we want to know whether the books got better or worse, without relying on the mood of the day.

## Counters with a limit

Past the limit, the album fails.

| Counter | What it finds | Limit |
| --- | --- | --- |
| `visage_coupe` | a face cut by its frame | 0 |
| `orientation_trahie` | a photo forced into a frame of the wrong shape | 0 |
| `doublon_planche` | two near-identical photos on one spread | 0 |
| `ouverture_faible` | a chapter that opens on a weak photo | 0 |
| `legende_manquante` | a chapter without its caption | 0 |
| `legende_sur_photo` | a caption printed over a photo | 0 |
| `sous_resolution` | a photo under 250 pixels per inch | 3 |
| `chapitre_orphelin` | a chapter that holds on a single spread | 1 |
| `rythme_plat` | six spreads or more without a full page | 1 |
| `repetition_gabarit` | the same layout four times in a row | 1 |

## Counters that only inform

These come from things you place yourself, so they are counted without a verdict: `objet_hors_marge` (an object outside the margin), `objet_deborde` (a text that overflows its block), `ornement_sur_photo`, `sticker_sur_photo` and `caractere_absent` (a character the typeface cannot draw).

## Run it on your album

```bash
booklibre -o my-album --audit
```

The answer is JSON, with the spread and the cause of each defect. The command exits with an error when a limit is passed, so it can be used in a script.

An album you edited may fail, and that is fine. The linter judges what the machine proposed. You are allowed to open a chapter with a blurry photo because you love it.

## The other measure: how much you corrected

No counter can say whether a book is good. There is a better clue: what a person changes afterwards.

```bash
booklibre -o my-album --reprise
```

This compares your album with the first proposal, and gives the share of spreads you touched. Under 10 % is good. Over 30 %, the draft was not worth much, and the command fails.

The number stays on your computer. If you want to share it, the Help menu has a report for spreads that came out badly.

## The linter and the Composer share their thresholds

The value of 250 pixels per inch, the factor of 1.4, the distance between duplicates: each is written once, in [`audit.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/audit.rs), and the Composer imports it. Otherwise one of them would end up judging by rules the other does not know.

The three reference sets of photos stay private, since they are holidays. Their measurements are in the repository, with rounded positions, which is enough for anyone to compose the same albums and get the same counts.
