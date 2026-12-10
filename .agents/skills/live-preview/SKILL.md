---
name: live-preview
description: Live design panes in a Rex column beside the conversation, a Markdown board rendered by tkmp and a TypeScript/React draft shown by Neovim, updated as you write. Use when designing with the user, such as architecture, flows, data models, comparing options, or React component and hook design.
---

Two scratch files per agent pane, each shown live in a Rex column on the right. Open only the ones the design needs; the second opened stacks below the first.

| Mode    | File   | Viewer | Holds                                                                    |
| ------- | ------ | ------ | ------------------------------------------------------------------------ |
| `board` | `.md`  | tkmp   | Architecture: Mermaid diagrams, flows, decisions, trade-off tables       |
| `code`  | `.tsx` | Neovim | TypeScript/React: components, hooks, types, signatures, with highlighting |

tkmp shows code blocks without highlighting, so code lives in the draft and the board keeps to structure.

## Open a pane

Before the first proposal that needs it, run:

```sh
bash "$HOME/.agents/skills/live-preview/open-preview.sh" board   # or: code
```

It prints the file's path on stdout. Running it again is safe: it reuses the open pane. If it reports that no pane opened (outside Rex, viewer missing), keep writing the file and give the user its path once.

## Keep both current

They are whiteboards: each shows the current state of the design, not its history. At every step where a proposal, a decision or an open question changes, rewrite the whole file.

- **Board**: a `#` title naming what is designed, then sections such as context, proposal, decisions, open questions. Mermaid `flowchart`, `sequenceDiagram`, `classDiagram` or `erDiagram` for structure; tables for options. Point to the draft for code.
- **Draft**: one valid `.tsx` module that parses on its own, so highlighting stays clean. Use comments to mark sections and alternatives.
- Keep the chat to the reasoning and the questions for the user, and point to the panes for the design itself. Write in the user's language; code identifiers stay in English.

Both files are scratch: they live in `/tmp` and stay out of every repository. When the user wants to keep the design, copy it into the spec or source file they name.
