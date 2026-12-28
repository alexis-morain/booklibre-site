---
title: How pages are laid out
menu: Laying out the pages
description: Why Booklibre composes spreads and not pages, how the pace of the book is built, and the rules the layout never breaks.
key: composition
---

The part that lays out the book is called the Composer. It receives the photos chosen for each chapter, in order, and has to answer two questions for every spread: how many photos, and in which layout.

## The spread is the unit

When you open a book, you see two pages at once. A calm left page with a busy right page is one composition, not two. So Booklibre never reasons about a single page.

<figure>
<svg viewBox="0 0 480 250" role="img" aria-label="A spread: two facing pages, the fold in the middle, and three photos that all stay on their own side of the fold.">
<rect class="d-sheet" x="20" y="16" width="440" height="200"/>
<rect class="d-photo-b" x="36" y="32" width="188" height="168"/>
<rect class="d-photo" x="256" y="32" width="188" height="78"/>
<rect class="d-photo" x="256" y="118" width="188" height="68"/>
<path class="d-dash" d="M240 8V224"/>
<text class="d-onpaper" x="256" y="203">Kyoto, 3 April</text>
<text class="d-small" x="240" y="242" text-anchor="middle">the fold</text>
</svg>
<figcaption>A spread. The fold is glue: whatever sits there disappears.</figcaption>
</figure>

No photo crosses the fold. A picture spread over two pages looks superb on a screen, then the binding eats a strip in the middle, often where the face is. This is a decision of the project, and it is not an option.

## The pace

A book with four photos on every spread is a contact sheet. The number of photos changes from one spread to the next, following a sequence:

| Pace | Photos on successive spreads |
| --- | --- |
| Airy | 1, 2, 2, 3, 1, 2, 4, 2, 1, 3 |
| Balanced | 2, 3, 4, 2, 6, 3, 2, 8, 4, 3 |
| Dense | 3, 4, 6, 3, 8, 4, 6, 8, 4, 6 |

These numbers are a starting point. When a run goes on too long without a rest, a spread with a single large photo is inserted: after 3 spreads in an airy book, 5 in a balanced one, 6 in a dense one.

## What it never does

- Put a portrait photo in a landscape frame, or the opposite. The shape of the photo and that of its frame may differ by a factor of 1.4 at most.
- Cut a face with the edge of a frame. A detected face keeps a clearance of 4 %.
- Put two near-identical photos on the same spread.
- Open a chapter on a weak photo. In a chapter of six photos or more, the first belongs to the best quarter.
- Use the same layout four times in a row.

It also aims for 250 pixels per inch in every frame. That one is a target: with a poor folder, a few photos can end up below, and [the check before export](/docs/export/) names them.

## Choosing the layout

For a given number of photos, dozens of layouts exist. The Composer tries the ones that can hold these photos without breaking a rule, and compares how much of each photo would be cropped away. The one that respects them best wins.

The best photos of the album get the large frames, and a full page when they have the pixels for it.

## Three proposals

There is no correct answer to “how long should this book be”. So Booklibre composes three books, with the same photos and the same rules, at different paces. You pick one with your eyes, which is faster than choosing settings.

## After you

As soon as you edit a spread, it is marked as yours. A recomposition goes around it and lays out the rest. The first proposal is also kept aside, untouched, in `album.origin.json`: comparing it with your final book tells us [how much you had to correct](/docs/linter/).

The code is in [`layout.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/layout.rs).
