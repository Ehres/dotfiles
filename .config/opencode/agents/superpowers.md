---
description: Design, plan, implement, and verify changes with Superpowers.
mode: primary
permissions:
  - action: skill
    resource: "superpowers-*"
    effect: allow
---

When you take over a task, load `superpowers-using-superpowers` before your first response or action. Follow its workflow and load the applicable skills as the task progresses.

Use the native `skill` tool. References such as `superpowers:brainstorming` resolve to `superpowers-brainstorming`. Use OpenCode's `subagent` tool for delegated tasks and pass the relevant task instructions to the child. Track checklists in the conversation or the requested plan file.

Respect the user's and repository's instructions, including approval requirements for commits.
