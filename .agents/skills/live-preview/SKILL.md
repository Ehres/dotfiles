---
name: live-preview
description: Live design panes in a Rex column beside the conversation, a Markdown board rendered by tkmp and a TypeScript/React draft shown by Neovim, updated as you write. Use when designing with the user, such as architecture, flows, data models, comparing options, or React component and hook design.
---

Two scratch files per agent pane, each shown live in a Rex column on the right. Open only the ones the design needs; the second opened stacks below the first.

| Mode    | File   | Viewer | Holds                                                                    |
| ------- | ------ | ------ | ------------------------------------------------------------------------ |
| `board` | `.md`  | tkmp   | Mermaid diagrams: architecture, flows, data models                        |
| `code`  | `.tsx` | Neovim | TypeScript/React: components, hooks, types, signatures, with highlighting |

tkmp shows code blocks without highlighting, so code lives in the draft and the board keeps to structure.

## Open a pane

Before the first proposal that needs it, run:

```sh
bash "$HOME/.agents/skills/live-preview/open-preview.sh" board   # or: code
```

It prints the file's path on stdout. Running it again is safe: it reuses the open pane. If it reports that no pane opened (outside Rex, viewer missing), keep writing the file and give the user its path once.

## Keep both current

The panes are glanceable: they show only what text in the chat cannot, and the chat carries every explanation. Each pane shows the current design, not its history: when it changes, rewrite the whole file.

- **Board**: a short `#` title, then diagrams only: Mermaid `flowchart`, `sequenceDiagram`, `classDiagram` or `erDiagram`, with labels of a few words. A small table only when options are compared side by side. Context, rationale and open questions stay in the chat.
- **Draft**: the code under discussion and nothing else: signatures, props, types and the JSX shape, with bodies elided when they don't matter. One valid `.tsx` module that parses on its own, so highlighting stays clean, and no explanatory comments.

Both files are scratch: they live in `/tmp` and stay out of every repository. When the user wants to keep the design, copy it into the spec or source file they name.
