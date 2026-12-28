---
title: Check and export
menu: Export the PDF
description: What the Send view checks, which defects block the export, how to decide on a blurry photo, and what to tell your print shop.
key: export
---

The Send view (<kbd>⌘4</kbd>) prepares the file and checks it. The PDF is free, at full resolution, with no account and no network.

<figure>
<img src="/images/docs/send-en.webp" width="1720" height="1075" alt="The Send view: the result of the check, and the two ways to get the book." loading="lazy" />
<figcaption>The check runs again by itself each time you come back.</figcaption>
</figure>

## What blocks, what warns

Some defects would ruin the book. They stop the export until they are fixed: a cover without a photo, an object cut by the blade or crossing the fold, a caption that falls off the page, a number of pages the binding does not accept.

Others are only risks. A caption close to the edge or a spine too thin for its title gives a warning, and the decision is yours.

Each line names the spread, says what is wrong in plain words, and has a button that takes you there.

## Photos that are too small

Under 250 pixels per inch, a photo may print blurry. Booklibre avoids those when it composes, but a crop or an exchange can bring one back.

You have four options: put the photo in a smaller frame, replace it, remove it, or keep it. If you keep it, the app names the pages concerned and asks you to confirm. An old family photo that is slightly soft is often better than no photo.

## The first and last pages

Two optional pages frame the book:

- the half-title, at the front: the title, the dates, the towns. Off by default;
- the colophon, at the back: how many photos were kept out of how many, over what period, with which cameras. On by default. It never contains a file name or a GPS position.

Each of them adds two pages.

## Taking the PDF to a print shop

By default the file is made for Peecho. For any other printer, choose “Another printer? A PDF without constraints”. You get one file, cover included, with 3 mm of bleed on the outer edges.

The part named “For printers” gives the technical sheet: page size, number of pages, bleed, colours, resolution. Send it along with the PDF.

Tell the shop three things: it is a photo book, the pages are laid out as spreads, and the file is in RGB. Then ask for a proof, or order one copy before ordering ten.

The colours are always RGB. Booklibre does not produce CMYK files: most photo book printers convert the colours themselves, and they do it for their own paper. For a cover in a separate file, use the [command line](/docs/command-line/). What the PDF contains is described in [the print-ready PDF](/docs/print-ready-pdf/).
