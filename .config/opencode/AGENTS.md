<!-- context7 -->

## Documentation / Context7

Use the `ctx7` CLI to fetch current documentation whenever the user asks about a library, framework, SDK, API, CLI tool, or cloud service -- even well-known ones like React, Next.js, Prisma, Express, Tailwind, Django, or Spring Boot. This includes API syntax, configuration, version migration, library-specific debugging, setup instructions, and CLI tool usage. Use even when you think you know the answer -- your training data may not reflect recent changes. Prefer this over web search for library docs.

Do not use for: refactoring, writing scripts from scratch, debugging business logic, code review, or general programming concepts.

### Steps

1. Resolve library: `npx ctx7@latest library <name> "<user's question>"` — use the official library name with proper punctuation (e.g., "Next.js" not "nextjs", "Customer.io" not "customerio", "Three.js" not "threejs")
2. Pick the best match (ID format: `/org/project`) by: exact name match, description relevance, code snippet count, source reputation (High/Medium preferred), and benchmark score (higher is better). If results don't look right, try alternate names or queries (e.g., "next.js" not "nextjs", or rephrase the question)
3. Fetch docs: `npx ctx7@latest docs <libraryId> "<user's question>"`
4. Answer using the fetched documentation

You MUST call `library` first to get a valid ID unless the user provides one directly in `/org/project` format. Use the user's full question as the query -- specific and detailed queries return better results than vague single words. Do not run more than 3 commands per question. Do not include sensitive information (API keys, passwords, credentials) in queries.

For version-specific docs, use `/org/project/version` from the `library` output (e.g., `/vercel/next.js/v14.3.0`).

If a command fails with a quota error, inform the user and suggest `npx ctx7@latest login` or setting `CONTEXT7_API_KEY` env var for higher limits. Do not silently fall back to training data.
<!-- context7 -->

## GitHub

My GitHub username is `Ehres`.

Use the GitHub CLI (`gh`) for GitHub-related tasks whenever possible.

When running the `babysit-pr` project skill in `orus-tech/orus-monorepo` (direct invocation, handoff from `prepare-pr`, or resumed run), load `orusaurus-feedback` alongside it before starting or resuming the CI loop.

Always add the `🧪 ready` label when creating a pull request.

When keeping something Orusaurus suggested changing, record the decision and its reason in the pull request description and link to the review comment.

Include screenshots in pull request descriptions whenever possible, especially for visible UI changes. Use the `add-attachments-to-pr` skill to upload and embed them; explain any capture blocker.

## Project conventions

When designing changes or reviewing code, check and apply the project's documented coding rules, guidelines, and standards.

Separate logical blocks with one blank line when their purpose changes, in both JS/TS and JSX. Keep statements or elements that serve the same purpose together.

## Linear

When work is associated with a Linear issue, move it to `In Progress` before starting implementation.

When creating a Linear issue, assign it to `maxime.grebauval` in the `OMN` team with the `frontend` label and `Improvement` type by default, unless the user explicitly specifies otherwise.

## Git worktrees and commits

When creating Git worktrees, always place them beside the main repository using `<repo>.worktree/<branch>`. For example, worktrees for `/Users/maxime.grebauval/projects/orus-monorepo` belong under `/Users/maxime.grebauval/projects/orus-monorepo.worktree/`.

Never commit specifications or implementation plans created by Superpowers skills unless the user explicitly requests it.

## Release notes

- Only add a release note when the branch or PR changes behavior, content, or functionality perceptible to the end user. Assess the complete PR, not individual commits.
- Do not add a release note for purely internal changes with no end-user impact, such as refactoring, maintenance, logs, or error messages never exposed to the end user.

## Collaboration

- Challenge architectural decisions and ambiguous approaches before implementation.
- Seek a balanced trade-off between simplicity and robustness. When a solution adds substantial complexity, challenge whether its benefit justifies it and propose a simpler alternative before implementing, especially for defensive handling of edge cases.
- Verify plans, assumptions, and external information against the current source of truth before presenting them as fact.
- Surface nearby inconsistencies, risks, and suspicious behavior discovered during work.
- When the user says "Rappelle-toi de ...", persist the requested instruction in this global `AGENTS.md` file unless they specify another scope.
- When sending a follow-up to Claude Code in Rex, a visible prompt suggestion is not a draft and can be ignored. If the user is actually composing input, leave it to them.
- After delegated work, handle requested Git follow-ups and integration changes directly; delegate them only when the user explicitly asks.

## TODO comments

- For new or updated TODO comments in code, use `TODO[tag-in-kebab-case]: actionable explanation`, within the language's native comment syntax. This convention applies to code comments, not task lists.
- Treat the tag as a stable category of deferred work, like a lint rule name, not a unique occurrence ID. Search for existing tags in the project and reuse a matching one before introducing a new tag.
- Keep the explanation specific to the occurrence: state what must change and, when relevant, why it is deferred or what condition will unblock it. Example: `// TODO[missing-design-token]: replace this hardcoded spacing with the card-gap token once it exists.`
- Before modifying or refactoring code, inspect TODO comments in the affected code and relevant occurrences of their tags in related code. Reassess them after the change: resolve those within scope, update inaccurate explanations, and remove obsolete TODOs.
- Do not expand the task to unrelated TODOs or mass-convert legacy comments. Report relevant deferred work that remains; link a tracking issue when independent planning is needed, but do not create one without authorization.

## Frontend rules

- Do not add front-end unit tests that assert Tailwind CSS classes or other visual styling details. Unit tests must validate user-observable behavior and functionality, not visual implementation.
- When a Figma value requires a custom hardcoded implementation because no design-system token exists, add a concise TODO beside it that names the missing design-system token to create later.

## Language and writing

- Always write specifications in French.
- When speaking French, retain established English technical terms (for example, use `Chip` rather than `puce`) unless a French translation is clearly the industry standard.
- Avoid em dashes in generated prose.

When working on the Orus subscription tunnel migration strategy, consult the [personal strategy note](/Users/maxime.grebauval/projects/orus-notes/strategie-migration-tunnel-pharaoh-next.md). Keep personal notes out of project commits.
