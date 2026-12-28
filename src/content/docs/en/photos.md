---
title: Your photos
description: Which files Booklibre reads, how it uses your ratings, dates and places, and how to start from Apple Photos or Google Takeout.
key: photos
---

Booklibre reads a folder, and everything in its subfolders. There is no library to build and no import step. It opens the photos in place and never writes to them.

## Formats

| Format | macOS | Windows, Linux |
| --- | --- | --- |
| JPEG, PNG | read | read |
| HEIC, HEIF | read | counted, not read |
| RAW (CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2…) | read | counted, not read |

On macOS, HEIC and RAW go through the decoder of the system. A RAW file usually carries a JPEG made by the camera, with its colours. Booklibre uses that one, and only goes to the sensor data when a frame needs more pixels.

Where HEIC and RAW cannot be read, the screen says how many files were skipped. Convert them to JPEG first if you need them.

## Your ratings count

If you already sorted your photos in Lightroom, digiKam, darktable or another program, Booklibre reads the result: XMP files beside the photos, XMP inside them, or the Windows rating.

- A photo you rejected never enters the book.
- A star raises the score of a photo. Five stars roughly double it, so your favourite wins over a sharper neighbour.

## Dates and places

The date comes from the camera data. It decides the order of the book and where the chapters start. When a folder has no camera data at all, scanned prints for instance, Booklibre falls back on the file dates and says so.

If the photo has a GPS position, the name of the town is found in a list that ships with the app. Nothing is looked up online.

A Google Takeout works as it is: the `.json` files beside the photos give back the dates and places that Google removed from them.

## From Apple Photos

On a Mac, click “Import an album from Photos” on the home screen. macOS asks you for access the first time. Pick an album: its photos are copied to a folder you can see, which is then composed like any other. Nothing is ever written to your library.

Photos that stayed in iCloud are counted and named. Booklibre downloads them only if you ask.

## If the folder moves

An album keeps the address of its photos, not the photos themselves. When the folder is renamed or the drive is unplugged, the album still opens, on its thumbnails, but it cannot export at full resolution. Click “Find the folder…” and show it the new location. Booklibre checks that the photos are the right ones.

## Tips

Give it the raw folder, misses included. Cleaning up first is work the software does well, and you will see what it removed.

One trip or one year per folder makes a better book than ten years at once. The number of pages is limited, and too many events means one photo each.
