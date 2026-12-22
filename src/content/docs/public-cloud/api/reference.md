---
title: API Reference
sidebar_position: 3
---

:::caution

The `zcp` command line tool, the Terraform provider and the legacy API work with the legacy CMP
only. The new console does not support them. To read this page for the legacy CMP, choose **V1
Legacy CMP** in the version menu. See
[API, CLI and Terraform](/public-cloud/getting-started/new-console#api-cli-and-terraform).

:::

The full interactive API reference is hosted as a Swagger UI:

- **Cloud Platform API**: [Open the Swagger UI](https://api.zcp.zsoftly.ca/api/docs/nimbo)
- **Object Storage API**: [Open the Swagger UI](https://api.zcp.zsoftly.ca/api/docs/ceph)

The Swagger UI provides:

- Complete endpoint listing with request/response schemas
- In-browser request testing (Authorize with your Bearer token)
- OpenAPI spec download

### API Domains

| Domain           | Description                        |
| ---------------- | ---------------------------------- |
| Authentication   | Login, 2FA, password reset         |
| Virtual Machines | VM lifecycle management            |
| Networks         | Public networks and VPCs           |
| Storage          | Volumes, snapshots, object storage |
| Kubernetes       | Cluster management                 |
| Load Balancer    | Traffic distribution               |
| DNS              | Domain and record management       |
| Billing          | Invoices, payments, usage          |
| Support          | Tickets and FAQs                   |

See also: [Authentication](/public-cloud/api/authentication),
[API Quickstart](/public-cloud/api/quickstart/)
