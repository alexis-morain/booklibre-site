---
title: What Booklibre is
menu: Introduction
description: Booklibre turns a folder of photos into a photo book you can print anywhere. What it does, what it refuses to do, and who it is for.
key: presentation
---

You have six hundred photos from a trip. You will never spend three weekends placing them one by one in an online editor. So the book does not get made.

Booklibre starts from that folder. It reads the photos, sets aside the duplicates and the misses, lays out every spread, and hands you a finished draft in about a minute. You argue with the draft instead of facing a blank page. When it looks right, you get a PDF that any print shop can take.

It runs on your computer, with no account. It is free software, under the GPL-3.0 licence.

<figure>
<img src="/images/docs/book-en.webp" width="1720" height="1075" alt="The Book view: a spread with two photos of Kyoto, the chapters on the left, the properties of the spread on the right." />
<figcaption>The Book view, where most of the work happens. Photos in these pages: Basile Morin, CC BY-SA 4.0.</figcaption>
</figure>

## What happens to your photos

<ol class="path">
<li><b>Read</b><span>Every photo in the folder, with its date, its place and the stars you gave it elsewhere. The files are never modified.</span></li>
<li><b>Sort</b><span>Bursts, duplicates, screenshots and photos too small to print are set aside, each with its reason.</span></li>
<li><b>Compose</b><span>What remains is cut into chapters, then placed on spreads at the pace you chose.</span></li>
<li><b>Correct</b><span>You move, replace, crop, write. Anything the software decided can be undone by hand.</span></li>
<li><b>Print</b><span>A 300 dpi PDF, checked before it leaves. Take it to the shop of your choice, or have it delivered.</span></li>
</ol>

## What makes it different

It tells you why. Every photo left out of the book is in the Sort view, next to the one that was kept instead of it. A double-click brings it back.

It judges its own work. A linter counts the defects a person would notice, such as a face cut by the edge of a frame or two near-identical photos side by side. The same linter decides whether a new version of Booklibre can ship.

It leaves you the file. An album is a folder with a readable `album.json` in it. The PDF is yours at full resolution, without a watermark, and no feature is held back for a paid version.

## Who it is for, and who it is not for

Booklibre is for someone with a lot of photos and little time, who still wants the last word on each page.

It is not a layout program. If you want to design every spread from nothing, Scribus or InDesign will serve you better. It is not a photo editor either: it adjusts exposure and contrast, and stops there. And it does not work together with others: one album, one person, one computer.

## Where to go next

If you want a book, [install Booklibre](/docs/install/) and follow [your first album](/docs/first-album/). It takes about ten minutes.

If you want to know how the software decides, start with [how it works](/docs/how-it-works/). If you want to know why it is built this way, read [the principles](/docs/principles/).

You can also [try the editor in your browser](/demo/), on an album that is already composed.
