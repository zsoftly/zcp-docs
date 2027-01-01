---
title: Platform Architecture Overview
description:
  API-first architecture of the ZSoftly Cloud Platform (ZCP), Canadian regions, canonical domains,
  /v1 path stability, and self-hosted documentation services.
---

The ZSoftly Cloud Platform (ZCP) is an API-first Canadian sovereign cloud platform operated in
Ottawa (`YOW1`) and Montréal (`YUL1`). Every customer-facing workflow, from the web console to
automated integrations, targets one versioned OpenAPI 3.1 contract hosted on ZSoftly-operated
infrastructure.

## Canonical Domains

ZCP exposes four primary customer-facing hostnames under `zcp.zsoftly.ca`:

| Hostname                 | Role                                                                           |
| ------------------------ | ------------------------------------------------------------------------------ |
| `console.zcp.zsoftly.ca` | Web console for account, compute, networking, storage, DNS, and billing        |
| `api.zcp.zsoftly.ca`     | Primary HTTPS API endpoint serving `/v1/*` routes and Interactive API Explorer |
| `docs.zcp.zsoftly.ca`    | Unified documentation portal, Zxtra assistant, and read-only Docs MCP          |
| `id.zcp.zsoftly.ca`      | Keycloak OpenID Connect (OIDC) identity provider for interactive logins        |

Legacy aliases such as `cloud.zsoftly.ca` and `cloud.zsoftly.ca/api` remain active for existing
bookmarks and integrations, while new integrations should use the canonical `*.zcp.zsoftly.ca`
hosts.

## Regions and Data Residency

ZCP operates two independent Canadian regions:

- **Ottawa (`YOW1`)**: Regional compute, networking, block storage, object storage, and managed
  services.
- **Montréal (`YUL1`)**: Regional compute, networking, block storage, object storage, and managed
  services.

Account-level services such as IAM, billing, domain registration, and hosted DNS operate across the
account rather than inside a single compute region. Regional resources stay in the region you select
in the console header or API request. See
[Regional Service Availability](/public-cloud/getting-started/regional-service-availability/) for
per-region service status.

## API-First Design and `/v1/*` Stability

The customer API contract is published as an OpenAPI 3.1.0 specification at
`https://api.zcp.zsoftly.ca/v1/openapi.json`, rendered interactively in Scalar at
`https://api.zcp.zsoftly.ca/v1/docs`, and indexed by service at
[/public-cloud/api/reference/](/public-cloud/api/reference/).

- **Path stability**: Every customer API path stays under `/v1/*` independently of ZCP platform
  release numbers. ZCP Core v2.0.0 continues to serve `/v1/*` routes without breaking existing
  clients.
- **Additive evolution**: New optional fields appear in `/v1` responses over time. Clients should
  ignore unknown fields.
- **Generated developer tooling**: SDKs and the customer API MCP server are generated from the
  published customer OpenAPI 3.1 contract so documentation, types, and runtime endpoints remain
  aligned.
- **Strict public boundary**: Staff, administrative, internal, webhook, and privileged workload
  routes are excluded from the published OpenAPI contract and all customer-facing tooling.

## Self-Hosted Documentation and AI Surfaces

All documentation surfaces run on ZSoftly-managed infrastructure with no third-party CDNs or paid
documentation SaaS:

| Address                                                   | Purpose                                                 |
| --------------------------------------------------------- | ------------------------------------------------------- |
| `https://docs.zcp.zsoftly.ca/`                            | Astro Starlight portal in English and Canadian French   |
| `https://docs.zcp.zsoftly.ca/public-cloud/api/reference/` | ZSoftly Cloud API Reference hub and service directory   |
| `https://api.zcp.zsoftly.ca/v1/docs`                      | Standalone Interactive API Explorer (Scalar)            |
| `https://docs.zcp.zsoftly.ca/llms.txt`                    | Structured AI discovery index for current ZCP docs      |
| `https://docs.zcp.zsoftly.ca/llms-full.txt`               | Single-file Markdown export of current English ZCP docs |
| `https://docs.zcp.zsoftly.ca/mcp`                         | Read-only documentation MCP server (no auth required)   |
| `https://api.zcp.zsoftly.ca/v1/openapi.json`              | Machine-readable customer OpenAPI 3.1 specification     |

**Zxtra** provides grounded documentation assistance inside the portal, inside the standalone API
explorer, and over the read-only `/mcp` endpoint. Documentation assistance never asks for customer
infrastructure credentials and stays separate from any authenticated customer API MCP server.

## Next Steps

- [DNS and Edge Architecture](/architecture/dns-and-edge/): authoritative public DNS, internal
  split-DNS, and domain exceptions.
- [Security and Authentication](/architecture/security-and-auth/): Keycloak OIDC, personal API
  tokens, staff token boundaries, and MFA step-up.
- [ZSoftly Cloud API Reference](/public-cloud/api/reference/): review authentication, error codes,
  and launch the standalone Interactive API Explorer at `https://api.zcp.zsoftly.ca/v1/docs`.
