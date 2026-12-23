# CLAUDE.md — ZCP Docs

AI assistant instructions for this repository (the ZSoftly documentation site).

---

## Project Documentation

- **[README.md](./README.md)** — overview and local setup
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** — workflow, quality checks, commit style, PRs
- **[docs/](./docs/)** — contributor guides: [content-standards](./docs/content-standards.md),
  [release-process](./docs/release-process.md), [launch-checklist](./docs/launch-checklist.md)
- **Internal platform docs** — for product, API, or operations details not documented here, search
  the platform repo ([github.com/zsoftly/zs-platform](https://github.com/zsoftly/zs-platform) →
  `docs/`, typically a sibling checkout at `../platform`) as the source of truth. Do not copy
  internal-only details into these public pages.

---

## Critical AI Policies

### Never Commit or Push

Do NOT run `git commit`, `git push`, `git add`, or any git write operation — ever. The maintainer
personally reviews, commits, and pushes all code. Make the file changes, validate them, and stop.

Read-only git operations (`git status`, `git diff`, `git log`, `git show`) are fine.

### Pull Request Review and Merge

Agents open pull requests under the maintainer's account, so a code owner approval cannot come from
the author. Follow these steps for every pull request:

1. Start a full review in the GitHub UI: tick **Trigger review** in CodeRabbit's comment on the pull
   request, or comment `@coderabbitai full review` if that comment is missing.
2. Wait until CodeRabbit posts a completed review. A rate-limit or "processing" notice is not a
   review. If the review cannot run or finish, stop and tell the maintainer.
3. Evaluate every finding. Reply to each comment. Fix the legitimate findings. Resolve the threads.
4. If the completed review reports no new legitimate findings, go to step 5. Otherwise, wait until
   the fixes are pushed and the pull request shows the new head commit. Then request an incremental
   review (**Trigger review** or `@coderabbitai review`) and repeat steps 2 to 4.
5. Confirm that the last clean review covers the current head commit. If the head changed after that
   review, review the new head first. After every required check passes, ask the maintainer, for
   each pull request, whether to use an administrative merge or the standard code owner approval.
6. An administrative merge needs the maintainer's explicit approval for that pull request. Approval
   for one pull request never applies to another. Just before merging, recheck that the clean review
   and the required checks apply to the current head. Pin the merge to that head:
   `gh pr merge <number> --squash --match-head-commit <sha>` for a standard merge, with `--admin`
   added only for an administrative merge the maintainer approved for that pull request. If the head
   changed, request a review of the new head (**Trigger review** or `@coderabbitai review`), then
   start again from step 2.
7. Never disable branch protection or change repository permissions to merge.

### No AI Attribution

Never add `Co-Authored-By: Claude …`, a "Generated with Claude Code" footer, or any other
Claude/Anthropic/AI reference to commit messages or PR descriptions.

### No Emojis in Code

No emojis in `.astro`, `.ts`, `.css`, `.mjs`, scripts, or GitHub Actions files. Use `[OK]`,
`[ERROR]`, `[WARN]`, `[INFO]` in code. Emojis are fine in `.md`/`.mdx` documentation only.

### Never Hardcode Home Paths

Use `$HOME` or `~/` instead of `/Users/<name>/` or any specific username in docs, scripts, and
config.

### Always Run the Content Review Agent

After every documentation update, before handing back, you MUST run the
**[`content-review-agent`](~/.claude/agents/content-review-agent.md)** on the changed files. Every
engineer in the organization has this agent installed and configured, so it is a required step of
the development flow, not optional.

- Run it on each file you added or modified (diff against `HEAD` for edits; full content for new
  files).
- It detects AI writing patterns (em dashes, banned/hyperbolic words, weak "not just X but Y"
  constructions, filler adjectives, flowery marketing language) and fixes bad sentences.
- Apply its fixes so zero violations remain. Then run the validation commands below.
- Respect the docs constraints while it edits: keep Starlight markdown structure, valid aside types
  (`note`/`tip`/`caution`/`danger`), vendor neutrality, env short forms, and all code/CLI examples
  intact. Markdown is expected in these `.md`/`.mdx` docs — do not strip it.

Invoke it via the Agent tool with `subagent_type: content-review-agent`.

---

## Docs Authoring Conventions

These are Starlight-specific and easy to get wrong:

### Two documentation experiences and screenshots

This site is the documentation for people. The Docs pages inside the console are written for AI
agents first: text only, public, English and French. Both share one source of facts. The rules are
in [content-standards](./docs/content-standards.md#two-documentation-experiences).

- Write every step so it is complete in text. A screenshot adds to a step and never replaces it.
- Never generate or mock up a console screenshot, and never add a placeholder for one. QA engineers
  capture real screenshots during acceptance testing. If a page needs one, say so when you return
  your work.
- A service page covers the steps, API, CLI, Terraform where supported, permissions, prerequisites,
  error codes, clean-up, limits and pricing. Mark what is not available yet.
- If a fact on this site disagrees with the console documentation, flag it. Do not write a second
  version.

### Asides (callouts)

- Valid types are **`note`, `tip`, `caution`, `danger`** only. `:::warning` is NOT valid and renders
  as plain text — use `:::caution`.
- Always use the blank-line block form so Prettier (`proseWrap: always`) can't collapse them:

  ```md
  :::caution

  Your warning text here.

  :::
  ```

  Content on the same line as `:::type`, or a closing `:::` jammed onto a content line, breaks
  rendering.

### MDX vs Markdown

- Use `.mdx` only when you need components (e.g. Starlight `<Tabs>`/`<TabItem>`). Add the import:
  `import { Tabs, TabItem } from '@astrojs/starlight/components';`
- **GFM tables do NOT render in `.mdx`** (they work in `.md`). In `.mdx`, write tables as raw HTML
  (`<table>…</table>`); Starlight styles them the same.

### Code blocks

- Code blocks render as plain boxes with a copy button and no frame chrome or language label, via
  `defaultProps.frame: 'none'` in `ec.config.mjs`. Keep Expressive Code's external stylesheet, which
  is the default. The inline option loads no styles under Astro 7.
- Multi-language examples (API/SDK) go in `<Tabs>` with `syncKey` so the language choice syncs
  across sections. CLI/shell/portal-UI examples stay single-language.
- Use `.ca` for fictional example domains. Preserve real vendor, service, customer, and incident
  domains when they are necessary context. See `docs/content-standards.md`.

### Vendor neutrality (Public vs Private cloud)

- **Public Cloud (ZCP)** pages (`src/content/docs/public-cloud/`) must be vendor-neutral — do NOT
  name internal backends (e.g. "backed by Ceph"). Object storage is "S3-compatible", full stop.
- **Private Cloud (ZPCP)** pages (`src/content/docs/private-cloud/`) intentionally document the
  stack the customer operates (Ceph, CloudStack, etc.) — leave those references in place.
- The `…/api/docs/ceph` and `…/api/docs/nimbo` URLs are real API endpoints; keep the hrefs, but use
  neutral link text.

---

## Environment Names

Always use the short forms:

| Use   | Never use            |
| ----- | -------------------- |
| `dev` | `development`        |
| `stg` | `staging`            |
| `prd` | `prod`, `production` |

---

## Tech Stack Quick Reference

- Framework: **Astro 7.3** + **Starlight 0.42**
- Code blocks: **astro-expressive-code 0.44.2** (configured in `ec.config.mjs`)
- Content: Markdown + MDX via Starlight content collections (`src/content/docs/`)
- Layout overrides: `src/overrides/*.astro`; global styles: `src/styles/custom.css`
- Visual design: follow the ZCP Instrument design system
  ([GitHub](https://github.com/zsoftly/zs-platform/blob/main/docs/architecture/zcp-instrument-design-system.md),
  local `$HOME/zsoftly/platform/docs/architecture/zcp-instrument-design-system.md`). Tokens live in
  `src/styles/tokens.css`.
- Package manager: **pnpm 10**
- Link checking: `starlight-links-validator` (the build fails on broken internal links)

---

## Validating Changes

Before handing back (do not commit afterward), first run the
[`content-review-agent`](~/.claude/agents/content-review-agent.md) on every changed file and apply
its fixes (see [Always Run the Content Review Agent](#always-run-the-content-review-agent)), then
run these to validate:

| Command          | Purpose                                     |
| ---------------- | ------------------------------------------- |
| `pnpm fmt`       | Format with Prettier                        |
| `pnpm fmt:check` | Check formatting (CI gate)                  |
| `pnpm lint`      | ESLint                                      |
| `pnpm typecheck` | `astro sync && tsc --noEmit`                |
| `pnpm build`     | Production build + internal-link validation |
| `pnpm dev`       | Local dev server                            |
| `pnpm preview`   | Serve the production build                  |

Leave `pnpm install` and any dependency version changes to the maintainer — flag them, don't run
them.
