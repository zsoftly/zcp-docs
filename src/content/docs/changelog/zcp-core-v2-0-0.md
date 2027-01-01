---
title: ZCP Core v2.0.0 Release Notes
description:
  Unified documentation portal, standalone Scalar Interactive API Explorer, Zstra AI documentation
  assistant, read-only Docs MCP, and clean OpenAPI 3.1 service grouping.
---

**Release date**: January 2027

ZCP Core v2.0.0 unifies the customer documentation and developer experience around
`docs.zcp.zsoftly.ca` while keeping every `/v1/*` API route backwards-compatible.

## What Is New

### Unified Documentation Portal and Information Architecture

- `docs.zcp.zsoftly.ca` is now the single customer-facing documentation portal in English and
  Canadian French (`fr-CA`).
- Top-level navigation is organized into seven canonical sections: **Getting Started**,
  **Products**, **Developers**, **Architecture**, **Tutorials**, **Troubleshooting**, and **Release
  Notes**.
- A new [Architecture](/architecture/overview/) section documents canonical ZCP domains, Ottawa
  (`YOW1`) and Montréal (`YUL1`) regions, DNS planes
  ([PowerDNS behind `dnsdist` vs internal Unbound vs external Cloudflare](/architecture/dns-and-edge/)),
  and [authentication boundaries](/architecture/security-and-auth/).
- Product overview pages include direct **Open in Console** deep links and consistent quick-access
  strips covering Console, CLI, API, Terraform, SDK, and AI (Zstra and MCP).
- Existing bookmarks to `/docs/en/...` and `/docs/fr/...` redirect directly to their canonical
  Starlight documentation pages.

### Standalone Scalar Interactive API Explorer

- Replaced the legacy Swagger UI with the standalone **Interactive API Explorer** powered by Scalar
  at [`https://api.zcp.zsoftly.ca/v1/docs`](https://api.zcp.zsoftly.ca/v1/docs), linked directly
  from the API hub at [/public-cloud/api/reference/](/public-cloud/api/reference/).
- Audited all 377 customer-facing operations across 290 `/v1/*` paths in the OpenAPI 3.1.0 contract
  and eliminated the generic `default` tag in favour of 34 service groups.
- Primary API server is standardized on `https://api.zcp.zsoftly.ca` with `/v1/*` paths preserved
  independently of the ZCP Core release number.
- Automated checks confirm zero `/v1/staff/*`, `/v1/internal/*`, or webhook routes enter the
  published customer contract.

### Zstra AI Assistant and Read-Only Documentation MCP

- **Ask Zstra** is integrated across the header, table of contents, homepage, and standalone API
  explorer to answer documentation and endpoint questions in English and French with clickable
  citations.
- A read-only documentation MCP server is published at `https://docs.zcp.zsoftly.ca/mcp` with no
  customer credentials required.
- Updated `/llms.txt`, `/fr/llms.txt`, and `/llms-full.txt` exclude legacy V1 archive pages and
  internal Hub changelogs so AI tools index current ZCP documentation only.

### V1 Legacy Archive Isolation

- Legacy CMP documentation remains available under `/v1/` and `/fr/v1/` with a persistent archive
  banner linking back to current V2 documentation.
- V1 archive pages emit `<meta name="robots" content="noindex, follow">` and omit Markdown alternate
  links so default search and AI answers stay focused on current V2 documentation.

## Upgrade and Compatibility Notes

- No breaking changes to `/v1/*` API paths. Existing clients targeting
  `https://api.zcp.zsoftly.ca/v1/...` continue to work without modification.
- Update any saved bookmarks pointing to `https://api.zcp.zsoftly.ca/api/docs/nimbo` or
  `https://api.zcp.zsoftly.ca/api/docs/ceph` to
  [https://docs.zcp.zsoftly.ca/public-cloud/api/reference/](/public-cloud/api/reference/).

See also: [Full Changelog](/changelog/),
[ZSoftly Cloud API Reference](/public-cloud/api/reference/).
