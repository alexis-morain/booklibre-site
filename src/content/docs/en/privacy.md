---
title: Privacy and network
description: Every network connection Booklibre can make, what it sends, and when. No account, no telemetry, and most of the app works offline.
key: reseau
---

Booklibre works with the network switched off. Compose, edit, check, export: nothing in there needs a connection. There is no account and no telemetry, not even anonymous.

These are all the connections it can make.

## On its own: the update check

At launch, the app asks for `booklibre.app/latest.json`, a small file with the number of the latest version. If the site does not answer, it asks GitHub. The request carries your IP address, like any request, and no identifier.

You can turn it off in Preferences. Then nothing goes out until you open Send.

## When you open Send

The app asks `api.booklibre.app` which books and countries are open for orders. Nothing about your album is in that request.

## When you order

Each choice asks for a price with the format, the binding, the number of pages and the country. After you confirm, the PDF is sent, with the title of the spine. The PDF holds your album, photos included.

Peecho fetches the file once the book is paid. You type your name, address and card on their page, and Booklibre never receives them.

## When you share a preview

One reduced image per spread, the cover and the title go to `share-api.booklibre.app`. Camera data and positions are removed. Details in [share a preview](/docs/preview/).

## When you ask Photos for an iCloud picture

On a Mac, importing from Photos can ask macOS to download what stayed in iCloud. It is Apple’s connection, on your request.

## When you connect an AI

The Booklibre server opens no connection, but the AI you connect to it does. See [connect an AI](/docs/ai/).

## When you report a problem

The app prepares the text and opens a GitHub page in your browser. It sends nothing itself.

## Do not take our word for it

- The interface cannot reach the network at all: its security policy forbids it. Every call goes through the Rust part, where they are easy to list.
- A network monitor such as Little Snitch or Wireshark will show you the rest.
- [SECURITY.md](https://github.com/alexis-morain/booklibre/blob/main/SECURITY.md) describes each call down to the field.

If you find one that is not listed, it is a security problem. Write to [security@booklibre.app](mailto:security@booklibre.app).

This page describes the software. For the website, orders and your rights over your data, see the [privacy policy](/privacy/).
