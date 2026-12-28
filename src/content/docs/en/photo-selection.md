---
title: How photos are chosen
menu: Choosing the photos
description: The rules that set photos aside, with their real thresholds. Bursts, twins, screenshots, score, chapters, and what happens in a small folder.
key: curation
---

The goal is not to find the best photos. It is to remove those that would weaken the book: the second shot of the same smile, the screenshot, the picture too small to print. What remains is ranked, and the book takes what it has room for.

## What leaves first

These go out before any comparison:

- files that cannot be opened;
- photos you rejected in Lightroom or elsewhere;
- photos too small for the smallest frame of the format;
- panoramas wider than 2.8 times their height;
- images without any trace of a camera: screenshots, pictures from a chat.

That last rule turns itself off unless more than half of the folder carries camera data. In a box of scanned prints, the rule would otherwise set aside the whole family.

## Finding duplicates

Each photo gets a fingerprint of 64 bits, which describes how light and dark follow each other in the picture. Two similar images have similar fingerprints, and the number of bits that differ measures the distance.

| Case | Time between shots | Bits that may differ |
| --- | --- | --- |
| Burst | 4 seconds | 12 |
| Same scene | 15 minutes | 11, or up to 22 if the colours are close |
| Twins | no limit | 8, with close colours |

A photo is compared with the last eight that were kept, not only the one before. Portrait, landscape, portrait again is still one moment.

Only one photo of each group stays, the one with the highest score.

## The score

```text
score = ln(1 + sharpness) × (0.5 + 0.5 × exposure)
```

Sharpness counts through a logarithm, so that a very detailed picture of gravel does not beat every portrait. Each star multiplies the score by 1.18, and a detected face by 1.15. A photo without a reliable date loses three quarters of its score: it is often a picture someone sent.

That is all the software knows about beauty, and it is not much. It cannot tell that the blurry one is the only photo with your grandfather. This is why nothing is thrown away, and why the [Sort view](/docs/sorting/) exists.

## Chapters

A gap of eight hours or more between two photos starts a new chapter. In practice, that is a night.

The chapter is named after its dates. If the photos have a position, the nearest town comes first, found in a list that ships with the app.

## Small folders

With fewer than 25 photos, statistics mean nothing: “same scene within fifteen minutes” would remove two photos out of three. Below that number, only the certain rules apply: bursts, twins, unreadable files, photos too small. The book adapts its length to what you gave it.

## Where to read the result

Each photo left out is written to `curation.json`, in the folder of the album, with its reason and the photo preferred to it. The Sort view is that file, with pictures.

The code is in [`pipeline.rs`](https://github.com/alexis-morain/booklibre/blob/main/crates/booklibre-core/src/pipeline.rs).
