---
title: The print-ready PDF
menu: The PDF
description: What is inside the file Booklibre gives to the printer. Standards, bleed, colours, typefaces, resolution, page order and reproducible exports.
key: pdf
---

The PDF is the reference. When the screen and the file disagree, the file is right and the screen has a bug.

## At a glance

<dl>
<dt>Resolution</dt><dd>300 dpi. A photo with fewer pixels is not inflated: the file says what it has.</dd>
<dt>Standard</dt><dd>PDF/X-4, the exchange format of printers, and PDF/A-2b.</dd>
<dt>Colours</dt><dd>RGB, sRGB as output intent. A photo in another space, such as Display P3 from an iPhone, keeps its own profile and is not converted.</dd>
<dt>Typefaces</dt><dd>Embedded whole. Text stays text.</dd>
<dt>Bleed</dt><dd>3 mm on the outer edges, or none when the printer does not want any.</dd>
<dt>Crop marks</dt><dd>None.</dd>
</dl>

We measure PDF/A-2b with veraPDF. No free tool can certify PDF/X-4, so that part is declared, and the last word belongs to the printer’s own check.

## Bleed and safe area

A blade never cuts exactly where it should. A photo that reaches the edge has to go past it, or a white line may show. And a text too close to the edge may lose a letter.

<figure>
<svg viewBox="0 0 480 250" role="img" aria-label="A page seen by the printer: the bleed outside, the cut line, and the safe area inside.">
<rect class="d-photo" x="110" y="14" width="260" height="220"/>
<rect class="d-sheet" x="122" y="26" width="236" height="196"/>
<rect class="d-mark" x="122" y="26" width="236" height="196"/>
<rect class="d-dash" x="146" y="50" width="188" height="148"/>
<text class="d-onpaper" x="240" y="129" text-anchor="middle">safe area</text>
<path class="d-line" d="M116 20H84M122 60H84"/>
<text class="d-small" x="78" y="25" text-anchor="end">bleed</text>
<text class="d-small" x="78" y="65" text-anchor="end">cut</text>
</svg>
<figcaption>Everything that must survive the cut is measured from the cut line, not from the edge of the sheet.</figcaption>
</figure>

## Spreads or single pages

Booklibre always composes spreads. Some printers bind spreads, others want one page of PDF per page of the book. The difference is settled at export, by the profile of the printer.

For Peecho, each spread is cut at the fold. The cover comes first, the first left page is dropped since it is glued to the cover, and a blank page closes the book. The album itself does not change: same spreads, same number of pages.

## The photos inside

When a JPEG fits its frame without any change, its data is copied as it is, without a second compression. Booklibre first checks that the file is complete. A photo you adjusted, or one too large for its frame, is decoded, resized and compressed again.

## Same album, same file

Two exports of the same album give the same bytes, if you fix the date:

```bash
SOURCE_DATE_EPOCH=0 booklibre -o my-album --print
```

It sounds like a detail. It is how we prove that a change in the code did not alter a single page of the reference albums.

## Printer profiles

Everything that depends on a printer is data, not code: bleed, safe area, number of pages, spine, one or two files. Adding one means describing it. See [page sizes and printers](/docs/page-sizes/).

No printer has any say in the content. There is no watermark, logo or barcode added to your file.
