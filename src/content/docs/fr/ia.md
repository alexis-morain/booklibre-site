---
title: Travailler avec votre IA
menu: Brancher une IA
description: Booklibre contient un serveur MCP, pour que Claude, Cursor, Codex et d’autres relisent et corrigent un album. Installation, limites, ce que voit l’IA.
key: ia
---

Il n’y a pas d’IA dans Booklibre. Le tri et la mise en page sont des règles qui tournent sur votre ordinateur, et [vous pouvez les lire](/fr/docs/comment-ca-marche/).

Mais si vous utilisez déjà un assistant, vous pouvez le brancher. Il travaille alors sur vos albums avec les mêmes gestes que vous : il regarde les pages, corrige les légendes, déplace une photo, change une disposition.

## À quoi il sert bien

Essayez des demandes comme celles-ci :

- « Relis mon album planche par planche et corrige les fautes dans les légendes. »
- « Trouve les planches où deux photos se ressemblent trop et propose des remplacements. »
- « Écris un court texte de quatrième de couverture à partir des lieux et des dates du livre. »
- « Fais une version de ce dossier en 30 planches, avec le thème Vacances. »

## Le brancher

Ouvrez l’onglet « IA » dans Booklibre.

1. Choisissez votre IA : Claude Desktop, Claude Code, Codex, Cursor, VS Code, LM Studio, Gemini CLI, Zed ou une autre.
2. Copiez le texte proposé et collez-le dans votre IA. Il contient le réglage exact : elle s’en charge, garde vos autres serveurs et vérifie que Booklibre répond.
3. Relancez votre IA si elle vous le demande, puis faites une première demande.

Claude Desktop et LM Studio ne peuvent pas modifier leurs réglages depuis une conversation : elles vous guident pas à pas.

### À la main

L’onglet donne aussi le réglage à copier vous-même, replié sous le texte.

Avec Claude Code sur Mac, une commande suffit :

```bash
claude mcp add booklibre -- /Applications/Booklibre.app/Contents/MacOS/booklibre-app --mcp
```

Pour un programme qui se règle par un fichier JSON :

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

ChatGPT dans un navigateur et Perplexity ne peuvent pas lancer un programme sur votre ordinateur, ils ne peuvent donc pas se brancher.

## Garder un œil dessus

Vous pouvez laisser l’album ouvert pendant que l’IA travaille. Les pages changent sous vos yeux, et <kbd>⌘Z</kbd> annule ce qu’elle a fait. Quand l’album est fermé, chaque modification entre dans un historique de vingt pas que l’IA peut remonter.

Elle ne touche jamais à vos photos. Par défaut, elle ne peut écrire que dans le dossier où Booklibre range ses albums.

## Ce qu’elle ne peut pas faire

Elle ne peut ni commander un livre, ni le payer, ni publier un aperçu. Cela reste entre vos mains.

## Ce qu’elle voit

Le serveur de Booklibre n’ouvre aucune connexion. Votre IA, si. Les images des pages et les légendes qu’elle demande partent chez l’entreprise qui la fournit, selon ses conditions. Si cela vous gêne, prenez un modèle qui tourne sur votre ordinateur, ou n’en branchez pas : rien dans Booklibre n’en dépend.

Les 52 outils et leurs conventions sont décrits dans la [référence du serveur](https://github.com/alexis-morain/booklibre/blob/main/docs/mcp.md).
