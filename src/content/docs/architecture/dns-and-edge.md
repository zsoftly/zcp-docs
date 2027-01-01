---
title: DNS and Edge Architecture
description:
  How ZCP separates public authoritative DNS (PowerDNS behind dnsdist), internal split-DNS (OPNsense
  Unbound), and external Cloudflare zones.
---

ZSoftly operates three separate DNS planes with distinct responsibilities. Keeping these planes
explicit avoids confusion between customer hosted zones, platform infrastructure records, and
external corporate domains.

## The Three DNS Planes

| DNS Plane                               | Software / Provider       | Scope                                                         |
| --------------------------------------- | ------------------------- | ------------------------------------------------------------- |
| Public authoritative DNS (`zsoftly.ca`) | PowerDNS behind `dnsdist` | `zsoftly.ca`, `zcp.zsoftly.ca`, and all ZCP customer zones    |
| Internal split-DNS                      | OPNsense Unbound          | Private management endpoints and VPN-only internal resolution |
| External legacy domain (`zsoftly.com`)  | Cloudflare                | Explicitly configured external corporate records only         |

### 1. Public Authoritative DNS (PowerDNS behind `dnsdist`)

ZSoftly hosts its own public authoritative DNS infrastructure using **PowerDNS** behind
**`dnsdist`**, published on `ns1.zsoftly.ca` and `ns2.zsoftly.ca`.

- Serves all public records for `zsoftly.ca` and `zcp.zsoftly.ca` (`console.zcp.zsoftly.ca`,
  `api.zcp.zsoftly.ca`, `docs.zcp.zsoftly.ca`, `id.zcp.zsoftly.ca`).
- Serves every customer DNS zone created in ZCP Hosted DNS, including DNSSEC signing and DS record
  generation.
- Operates independently of Cloudflare. Changes to ZCP customer zones and `zsoftly.ca` records are
  served directly from ZSoftly's authoritative name servers.

### 2. Internal Split-DNS (OPNsense Unbound)

Private platform services and operator-only endpoints resolve through regional **OPNsense Unbound**
instances rather than public DNS.

- VPN-connected operators receive private addresses for internal management hosts.
- Internal hostnames and staff-only services never appear in public authoritative zones.

### 3. External Domain Exception (`zsoftly.com` on Cloudflare)

**Cloudflare** is used only where explicitly configured for external domains such as `zsoftly.com`.
Cloudflare is not the authoritative DNS provider for `zsoftly.ca`, `zcp.zsoftly.ca`, or customer
zones hosted on ZCP.

## Delegating Domains Registered at Cloudflare Registrar

If you hold a customer domain at **Cloudflare Registrar** and want to host its DNS on ZCP, note a
registrar-level restriction: Cloudflare Registrar does not allow third-party name servers at the
domain apex.

You have two options:

1. **Delegate a subdomain** (for example `app.example.ca`): create the subdomain zone in ZCP and add
   `NS` records pointing to `ns1.zsoftly.ca` and `ns2.zsoftly.ca` in Cloudflare DNS.
2. **Transfer the domain** to ZCP or another registrar that supports custom apex name servers, then
   delegate the apex to `ns1.zsoftly.ca` and `ns2.zsoftly.ca`.

## Related Documentation

- [DNS Overview](/public-cloud/dns/overview/): create zones, verify ownership, and enable DNSSEC.
- [Domains](/public-cloud/dns/domains/): register, transfer, and connect domains.
- [Platform Architecture Overview](/architecture/overview/): canonical domains and regional layout.
