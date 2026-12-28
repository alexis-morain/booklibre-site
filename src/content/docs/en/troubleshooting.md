---
title: Troubleshooting
description: Missing photos, a blocked export, an album that will not open, a slow first composition. The usual problems and how to report the others.
key: depannage
---

## Photos are missing from the book

Look in the Sort view (<kbd>⌘2</kbd>): the reason is written there. If a photo is not there either, it was not read. HEIC and RAW are only read on macOS, and the screen after composing says how many files were skipped.

## The book is shorter than I asked

The number of spreads is a target. When the folder does not have enough different photos, Booklibre makes a shorter book rather than fill it with duplicates. Choose a smaller page size if many photos are too small, or rescue some in the Sort view.

## A folder of scanned photos comes out in the wrong order

Scans carry the date they were scanned, not the date they were taken. Move the spreads by hand in the Spreads view, or set the dates in a photo program before composing.

## “Photo folder not found”

The folder was moved or renamed, or the drive is not plugged in. Click “Find the folder…”. Until then you can still edit the album, but not export it at full resolution.

## The export is blocked

Each line in Send says what is wrong and has a button to go there. The two most common cases: the book has too few pages for the binding, or a text you placed crosses the edge of the page. See [check and export](/docs/export/).

## The page looks different in print

Compare with “Leaf through” (<kbd>⇧⌘P</kbd>), which shows the PDF itself. If the defect is there, it is in the file: [report it](https://github.com/alexis-morain/booklibre/issues). If the PDF is right, it is a matter of printing. Paper is always darker than a screen.

## The first composition is slow

Every photo has to be opened and measured once. The next time on the same folder, the measurements are already there and it takes seconds.

## An album takes a lot of space

“File”, “Storage…” shows what each album uses. The thumbnails can be emptied without losing anything, they come back when you open the album.

## The album file is damaged

Every save keeps the version before it, in `album.json.bak`, beside `album.json`. Quit Booklibre, keep a copy of `album.json`, then put the backup in its place. The file is plain text, and [its format is documented](/docs/album-file/).

## Windows shows a warning at install

The installer is not signed yet. See [install](/docs/install/).

## Report a problem

In the Help menu, choose “Report a problem…”, “Report a bad spread…” or “Report a bad crop…”. Booklibre prepares a report and shows it to you. It holds numbers and file names, never a path, a GPS position or a caption. Then it opens a prefilled page on GitHub, and you decide whether to publish it.

Without a GitHub account, copy the report and send it to [hello@booklibre.app](mailto:hello@booklibre.app). For a question or an idea, use the [discussions](https://github.com/alexis-morain/booklibre/discussions).
