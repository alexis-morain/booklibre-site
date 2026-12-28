---
title: Contribute
description: How to help Booklibre, with or without code. Report a bad spread, add an ornament, fix a bug, and what to know before opening a pull request.
key: contribuer
---

Booklibre is maintained by one person. A precise report is worth as much as a patch.

## Without code

- Report a spread that came out badly. In the Help menu, “Report a bad spread…” prepares everything. It is how the layout rules improve.
- Try it on Windows or Linux and [tell us what happened](https://github.com/alexis-morain/booklibre/issues).
- Give your opinion on a first draft, in the [discussions](https://github.com/alexis-morain/booklibre/discussions): would you have shown it to someone?
- Correct these pages. Each one ends with a link to its source on GitHub.
- [Support the project](/support/) if it saved you an evening.

## With a drawing

An ornament is an SVG file and an entry in `pack.toml`, with no code to write. It has to be in the public domain or under CC0: a licence that asks for credit would follow every book it is printed in. Open an issue first for a sticker, a theme or a layout.

## With code

[Build Booklibre from source](/docs/install/), then run the check:

```bash
./scripts/check.sh
```

It builds the project, runs the tests, composes the reference albums in every page size, passes them through the linter and compares the two geometries. It must be green before your change and after it. The same script runs on macOS, Windows and Linux for each pull request, and there is no other gate.

The issues marked [good first issue](https://github.com/alexis-morain/booklibre/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) do not require knowing the engine. Say in the issue that you are taking it.

### Four things that surprise people

1. The position of the frames is computed twice, in Rust for the PDF and in TypeScript for the screen. Change both in the same commit. The PDF is the one that is right.
2. The linter and the Composer share their thresholds. They are a single setting, in `audit.rs`.
3. `album.origin.json` is never rewritten. It is the reference used to measure corrections.
4. The default typeface is in the repository twice, once for the PDF and once for the screen. Replace both or neither.

### A good pull request

It is small and deals with one subject. If it changes what the Composer produces, it gives the counts of the linter before and after. A new behaviour comes with the test that proves it.

Comments explain why, not what. The words of the project are in [the glossary](/docs/glossary/), and in more detail in [`CONTEXT.md`](https://github.com/alexis-morain/booklibre/blob/main/CONTEXT.md).

Before writing a large feature, open a discussion. Read [what we say no to](/docs/principles/) too: it would be a shame to spend a weekend on something we will decline.

## Licence

The code is under GPL-3.0-or-later. By contributing, you accept that licence for your part, along with the [additional permission](https://github.com/alexis-morain/booklibre/blob/main/LICENSE-APPSTORE.md) that allows distribution on the Mac App Store.

## A security problem

Not in a public issue, please. Write to [security@booklibre.app](mailto:security@booklibre.app). You will get an answer within 48 hours.
