---
title: The album file
description: What is in an album folder, the structure of album.json, what can be edited by hand, and how to move an album to another computer.
key: album
---

An album is a folder. In it, `album.json` describes the whole book, in plain text. If Booklibre vanished tomorrow, you could still open this file and understand it.

## The folder

```text
my-album/
├── album.json          the book
├── album.json.bak      the version before the last save
├── album.origin.json   the first proposal, never rewritten
├── curation.json       the photos left out, with the reason
├── lieu.json           where the photos are, on this computer
├── empreintes.json     cache of photo hashes, on this computer
├── album.pdf           preview made from thumbnails
└── .cache/             thumbnails
```

Your photos are not in it. If you chose a typeface or two, they are there as `.ttf` or `.otf` files.

## Inside album.json

A shortened example:

```json
{
  "version": 8,
  "album_id": "acee4b57-f9fb-4588-bbeb-c6f40e5de3e1",
  "title": "Kyoto",
  "trim_mm": { "w": 210.0, "h": 210.0 },
  "bleed_mm": 3.0,
  "spreads": [
    {
      "template": "duo",
      "slots": [
        { "src": "day-1/0071.jpg", "focal": [0.34, 0.42], "caption": "The first morning" },
        { "src": "day-1/0074.jpg", "focal": [0.5, 0.42], "zoom": 1.2 }
      ]
    }
  ],
  "cover": { "title": "Kyoto", "photo": { "src": "day-1/0071.jpg", "focal": [0.34, 0.42] } },
  "photos": { "day-1/0071.jpg": "e387b522…" }
}
```

| Field | Meaning |
| --- | --- |
| `version` | the version of the format, 8 in Booklibre 1.5 |
| `trim_mm` | the size of one page once cut, in millimetres |
| `spreads` | the book, in order |
| `template` | the name of the layout |
| `slots` | the photos, in the order of the frames |
| `focal` | the point of the photo that stays in the middle, from 0 to 1 |
| `zoom` | above 1, closer than what fills the frame |
| `edited`, `locked` | the spread is yours, a recomposition will not touch it |
| `objets` | text blocks, ornaments and stickers |
| `reglages` | exposure, contrast and black and white, per photo |
| `photos` | the SHA-256 of each photo, to find them again |

`focal` belongs to the photo, not to the frame. That is what allows a crop to survive a change of page size.

## Editing by hand

You can. Quit Booklibre first, keep a copy, then change what you like: a title, a caption, the order of the spreads. A field at its default value is simply absent, so do not be surprised if your file has fewer of them.

If the photos of a spread and its layout no longer match, Booklibre opens the album and shows the empty frame.

## Older and newer versions

An album from an older version is converted when it opens. An album from a newer version is refused, with a message, instead of being opened and saved with parts missing.

## Moving to another computer

Copy the album folder and the photo folder. You can leave out `lieu.json`, `empreintes.json` and `.cache/`, which only make sense on the first computer.

When it opens, Booklibre looks for the photos near the album. If it cannot find them, click “Find the folder…”. Photos are recognised by their content, not by their name, so a wrong folder is refused even if the file names match.
