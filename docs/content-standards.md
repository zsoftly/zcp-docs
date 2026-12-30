# Content Standards

How to write and structure documentation in this repo. This is the content equivalent of a code
style guide. The Starlight-specific authoring rules are also summarized in
[CLAUDE.md](../CLAUDE.md). This file is the human reference.

---

## Writing style

Write spartan, direct, technical prose. The reader is configuring infrastructure and wants the
answer, not a narrative.

### Do

- Use clear, simple language and short sentences.
- Use active voice. "The system generates the report", not "the report is generated".
- Address the reader as "you".
- Lead with the action. "Click **Add Domain**", not "You will want to click Add Domain".
- Support claims with concrete values and examples.
- Keep one idea per sentence.

### Avoid

- **Em dashes.** Use a period, comma, colon, or parentheses instead. This is enforced by review.
- Semicolons in prose.
- Marketing and hyperbole: "powerful", "seamless", "robust", "cutting-edge", "game-changer".
- Filler: "simply", "just", "basically", "of course", "in order to".
- Weak setups: "It is important to note that", "In today's world", "At the end of the day".
- Unnecessary adjectives and adverbs.

### Banned words

Avoid these in prose: `leverage`, `utilize`, `delve`, `seamless`, `robust`, `powerful`,
`cutting-edge`, `game-changer`, `unlock`, `revolutionize`, `harness`, `realm`, `landscape`,
`tapestry`, `navigating`, `in conclusion`, `furthermore`, `moreover`.

Prefer the direct form when the sentence reads cleanly without extra qualifiers.

---

## Headings

- Use Title Case for headings, consistent across a page and with sibling pages.
- One `<h1>` per page comes from the `title` frontmatter. Start body headings at `##`.
- Keep headings short and scannable. The right-hand on-page nav is built from them.

---

## Frontmatter

Every page needs at least a `title`. Add a `description` for any page you want to read well in
search results and social previews.

```yaml
---
title: Domains
description: Register, transfer, and manage DNS domains in the ZSoftly Cloud Platform.
---
```

---

## Asides (callouts)

Valid types are **`note`, `tip`, `caution`, `danger`** only. `:::warning` is not valid and renders
as plain text. Use `:::caution`.

Always use the blank-line block form. Prettier (`proseWrap: always`) might otherwise collapse an
inline aside and break rendering:

```md
:::caution

Changing the OS erases all data on the VM. Back up critical data first.

:::
```

Content jammed onto the `:::type` line, or a closing `:::` on a content line, does not render.

---

## Markdown vs MDX

- Use `.md` by default.
- Use `.mdx` only when you need components, such as Starlight `<Tabs>` / `<TabItem>`. Add the import
  at the top:
  ```mdx
  import { Tabs, TabItem } from '@astrojs/starlight/components';
  ```
- **GFM tables do not render in `.mdx`.** They work in `.md`. In `.mdx`, write tables as raw HTML
  (`<table>...</table>`). Starlight styles them the same.

---

## Code blocks

- Always tag the language: ` ```bash `, ` ```python `, ` ```json `.
- Blocks render as flat boxes (no frame chrome) by design, via `defaultProps.frame: 'none'` in
  `ec.config.mjs`. Do not re-enable frames.
- For multi-language API or SDK examples, use `<Tabs syncKey="lang">` so the language choice syncs
  across the page. Keep CLI, shell, and portal-UI examples single-language.
- Do not put real credentials, internal IPs, or hostnames in examples. Use placeholders such as
  `your-token`, `<access-key>`, `example.ca`.
- Use `.ca` for fictional example domains. Preserve real vendor, service, customer, and incident
  domains when they are necessary context.

---

## Vendor neutrality

- **Public Cloud (ZCP)** pages under `src/content/docs/public-cloud/` must be vendor-neutral. Do not
  name internal backends. Object storage is "S3-compatible", full stop.
- **Private Cloud (ZPCP)** pages under `src/content/docs/private-cloud/` intentionally document the
  stack the customer operates (CloudStack, Ceph, and so on). Leave those references in place.
- The `.../api/docs/ceph` and `.../api/docs/nimbo` URLs are real endpoints. Keep the hrefs, but use
  neutral link text.

---

## Regional Service Availability

Update both languages in [the regional catalogue data](../src/data/zcp-regional-availability.json).
The availability reference renders that file and publishes the same data at
`/data/regional-service-availability.v1.json`. The marketing site refreshes its regional comparison
from this versioned data. Confirm that the rendered statuses and customer-facing notes match when
reviewing changes across the sites.

Set a regional status only when the current offer is confirmed. Use `null` when customers need to
check the Console for availability. Keep proposed restrictions and provider capability separate from
verified offers. Set `coming-soon` only for an approved commitment. The Console's live account
catalogue determines which plans, prices and actions each customer can use.

## Two documentation experiences

ZSoftly Cloud Platform has two documentation experiences. They describe the same platform and share
one source of facts.

- **This site** (docs.zcp.zsoftly.ca) is the documentation for people: getting started, visual
  tutorials, complete workflows, product explanations, architecture diagrams where they help, the
  API, CLI and Terraform references, and troubleshooting and best practices.
- **The console documentation** (the Docs pages inside the console) is written for AI agents first
  and people second. It is text only, public, and in English and French.

Rules that follow from this:

- **A page is complete without its screenshots.** Every step names the page, the field and the value
  in text. A screenshot adds to a step and never replaces it. Pages from this site are a source for
  the console documentation. The console documentation has no images.
- **Cover what an agent needs.** A service page gives the steps, API requests and responses, and CLI
  commands. It also gives Terraform where it is supported, and the authentication and permissions
  the task needs. It lists prerequisites, configuration examples, error codes, troubleshooting,
  clean-up, limits and pricing considerations. Where something does not apply, say so in one
  sentence.
- **Describe what exists today.** Mark a service or capability that is not available yet. Do not
  describe a planned feature as present.
- **Keep one version of each fact.** A disagreement between this site and the console documentation
  is a defect. Fix the source first, then fix both.

---

## Screenshots

- Screenshots are real. ZSoftly's QA engineers capture them in the running console during acceptance
  testing. Most screenshot-based documentation is completed then, in final QA and release
  preparation.
- Never generate or mock up a console screenshot, and do not add a placeholder for one.
- A real screenshot may be cropped, and a value may be masked to remove a secret or personal
  information. Nothing else in it is changed.
- Do not spend time documenting an interface that is still changing. That covers its screenshots and
  its visual tutorials. Write them once the interface is stable.
- A screenshot must not show a credential, secret, personal information or internal infrastructure
  detail.
- Give every image alt text that states what the image shows.

---

## Content structure

```
src/content/docs/
├── public-cloud/     # ZCP: portal, CLI, API
└── private-cloud/    # ZPCP
```

- One logical topic per page.
- Cross-link related pages with a "See also" line or a "Next steps" list using relative links.
- Internal links are validated at build time. A broken link fails CI, so run `pnpm build` before you
  open a PR.

---

## Languages (English + French)

The docs are **fully bilingual**: every page exists in English (`src/content/docs/**`, no locale
prefix) and French (`src/content/docs/fr/**`). Starlight is configured with `en` (default/root) and
`fr` locales. Missing French pages fall back to English content for the same URL, so nothing 404s.

**English is the source of truth.** Author and update pages in English first.

Translation workflow:

1. Write or change the English page.
2. Machine-translate it to French (AI) into the matching `fr/` path.
3. A **dedicated native bilingual reviewer** reviews the French for accuracy and tone, then commits
   it. French ships **reviewed**, not raw machine output, and is kept in sync with English.

Rules for the French copy:

- **Code blocks are identical** to the English source. Only prose is translated. Never let a command
  or flag diverge between languages.
- Internal links use the `/fr/…` prefix.
- Frontmatter `title`/`description` values are translated. Keys are not.
- Keep the same page structure and headings so the two versions stay diffable.

When you change an English page, flag the French counterpart for re-translation and review. The
reviewer keeps them aligned. Do not commit raw machine translation, and do not hand-edit French
prose without the reviewer.

---

## Before you open a PR

```bash
pnpm fmt && pnpm lint && pnpm typecheck && pnpm build
```

All four must pass. `pnpm fmt` rewraps prose to 100 columns and normalizes formatting. Run it last
so the diff is clean.
