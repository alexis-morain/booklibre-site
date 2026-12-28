---
title: Page sizes and printers
description: The eleven page sizes and their identifiers, which ones can be ordered, custom sizes, and what each printer profile expects.
key: formats
---

## Page sizes

Dimensions of one page, once the book is cut. An open book is twice as wide.

| Identifier | Size in mm | Can be ordered |
| --- | --- | --- |
| `carre-21` | 210 × 210 | yes |
| `carre-29` | 294 × 294 | yes |
| `portrait-a4` | 210 × 297 | yes |
| `paysage-a4` | 297 × 210 | yes |
| `portrait-lettre` | 216 × 280 | yes |
| `paysage-lettre` | 280 × 216 | yes |
| `portrait-a5` | 148 × 210 | yes |
| `paysage-a5` | 210 × 148 | yes |
| `carre-30` | 300 × 300 | no |
| `paysage-28x21` | 280 × 210 | no |
| `portrait-20x25` | 203 × 254 | no |

The editor offers the eight sizes that can be ordered. The other three, and any custom size, are available from the [command line](/docs/command-line/).

## How many pixels

At 250 pixels per inch, the floor Booklibre aims for, a full page needs:

| Page | Pixels |
| --- | --- |
| 148 × 210 mm | 1457 × 2067 |
| 210 × 210 mm | 2067 × 2067 |
| 210 × 297 mm | 2067 × 2923 |
| 294 × 294 mm | 2894 × 2894 |

Any phone of the last ten years reaches this, as long as the photo is the original. Messaging apps reduce photos a lot, and what they send rarely holds a full page.

## Printer profiles

| Profile | File | Bleed | Pages |
| --- | --- | --- | --- |
| `peecho` | one file, single pages, cover included | none | 24 to 300, cover included |
| `generique` | one file, spreads, cover included | 3 mm | 2 to 1000 |
| `lulu` | cover in a separate file | 3 mm | 32 to 800 |
| `prodigi` | one file, single pages, cover included | none | 24 to 500 |

`peecho` is the default, and the one used by [Order](/docs/order/). `generique` is for the print shop near you.

<div class="note">

No book has been ordered with `lulu` or `prodigi` yet. `lulu` also expects CMYK colours, which Booklibre does not produce, and the check says so. Take both as starting points.

</div>

If your printer needs a profile that does not exist, [open an issue](https://github.com/alexis-morain/booklibre/issues) with their file guidelines. A profile is a table of values, and it makes a good first contribution.
