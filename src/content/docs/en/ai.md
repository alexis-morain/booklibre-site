---
title: Work with your own AI
menu: Connect an AI
description: Booklibre includes an MCP server, so Claude, Cursor, Codex and others can review and edit an album. Setup, limits and what your AI sees.
key: ia
---

Booklibre has no AI inside. The sorting and the layout are rules that run on your computer, and [you can read them](/docs/how-it-works/).

But if you already use an AI assistant, you can connect it. It then works on your albums with the same gestures as you: it looks at the pages, corrects the captions, moves a photo, changes a layout.

## What it is good for

Try requests like these:

- “Review my album spread by spread and fix the typos in the captions.”
- “Find the spreads where two photos look too much alike, and suggest replacements.”
- “Write a short text for the back cover, from the places and dates in the book.”
- “Make a 30-spread version of this folder, with the Holidays theme.”

## Connect it

Open the “AI” tab in Booklibre. It has the text to copy for Claude Desktop, Claude Code, Codex, Cursor, VS Code, LM Studio, Gemini CLI, Zed and a few others, with the place to paste it.

With Claude Code on a Mac, it is one command:

```bash
claude mcp add booklibre -- /Applications/Booklibre.app/Contents/MacOS/booklibre-app --mcp
```

For a program configured by a JSON file:

```json
{
  "mcpServers": {
    "booklibre": {
      "command": "/Applications/Booklibre.app/Contents/MacOS/booklibre-app",
      "args": ["--mcp"]
    }
  }
}
```

ChatGPT in a browser and Perplexity cannot start a program on your computer, so they cannot connect.

## Keep an eye on it

You can leave the album open while the AI works. The pages change in front of you, and <kbd>⌘Z</kbd> undoes what it did. When the album is closed, each change is kept in a history of twenty steps that the AI can walk back.

It never touches your photos. By default it can only write in the folder where Booklibre keeps its albums.

## What it cannot do

It cannot order a book, pay for one, or publish a preview. Those stay with you.

## What it sees

The Booklibre server opens no network connection. Your AI does. The images of the pages and the captions it asks for go to the company behind it, under its terms. If that bothers you, use a model that runs on your computer, or do not connect one: nothing in Booklibre depends on it.

The 52 tools and their conventions are described in the [server’s reference](https://github.com/alexis-morain/booklibre/blob/main/docs/mcp.md).
