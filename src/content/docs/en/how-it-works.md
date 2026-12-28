---
title: How it works
menu: Overview
description: The path of a photo from your folder to the printed page, the four parts of the code, and the ideas that hold them together.
key: fonctionnement
---

There is no model deciding in Booklibre, and nothing happens on a server. The engine is a chain of five steps, written in Rust, that gives the same result each time for the same folder.

## The five steps

<ol class="path">
<li><b>Scan</b><span>Walks the folder and its subfolders, reads the dates, positions, ratings and dimensions. Counts what it cannot open instead of skipping it in silence.</span></li>
<li><b>Analyze</b><span>Makes a thumbnail of 1600 pixels per photo and measures it: two visual fingerprints, sharpness, exposure, colours, faces. Kept in a cache, so it is done once.</span></li>
<li><b>Curate</b><span>Sets aside what would weaken the book and groups the rest into chapters. See <a href="/docs/photo-selection/">choosing the photos</a>.</span></li>
<li><b>Compose</b><span>Gives each spread its photos and its layout, under a few rules it never breaks. See <a href="/docs/composition/">laying out the pages</a>.</span></li>
<li><b>Export</b><span>Draws the PDF. This is the only step that needs the original files, opened one at a time. See <a href="/docs/print-ready-pdf/">the print-ready PDF</a>.</span></li>
</ol>

Working on thumbnails is what keeps the first draft under a minute and the memory low. An album of 600 photos never has 600 photos open.

## One file describes the album

The result of the composition is not a PDF, it is a text file, [`album.json`](/docs/album-file/). It says which photos go on which spread, with which layout and which crop. It does not say where each frame sits in millimetres: that is computed from the name of the layout and the size of the page.

The editor changes this file. The command line and the [AI server](/docs/ai/) change it too, with the same functions. The PDF is always redrawn from it, so there is no second version of the album that could disagree with the first.

## Two drawings of the same page

What you see in the editor is drawn by TypeScript, and the PDF is drawn by Rust. Two programs that draw the same page will drift apart sooner or later.

So the geometry is tested. At each change, the Rust side writes out the position of every object in reference albums, and the TypeScript side has to find the same numbers. When they differ, the PDF is right and the screen is corrected.

“Leaf through” goes one step further: it shows you the pages of the PDF, not a drawing that resembles them.

## The parts of the code

| Folder | Role |
| --- | --- |
| `crates/booklibre-core` | the engine: everything described in this section |
| `crates/booklibre-cli` | the [command line](/docs/command-line/) |
| `crates/booklibre-app` | the editor: React for the interface, Tauri for the window |
| `crates/booklibre-mcp` | the server that lets [your own AI](/docs/ai/) work on an album |

The engine knows nothing about the other three. You can compose, check and print a book without ever opening a window.

## How we know it got better

A change to the layout rules can improve one album and spoil another without anyone noticing. Before each merge, three real sets of photos are composed again in every page size, and [the linter](/docs/linter/) counts the defects. If a count goes past its limit, the change does not go in.
