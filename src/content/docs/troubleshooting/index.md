---
title: Troubleshooting
description:
  Diagnose common issues across ZSoftly products, jump to service troubleshooting guides, and open
  support tickets in the Console or Core v2 API.
---

This section covers known issues across ZCP (Public Cloud), ZPCP (Private Cloud), and ZCS (Cloud
Storage), along with direct links to service-level troubleshooting and support ticketing.

## Known Issues

- [Detach or Delete Blocked by a Snapshot Error](/troubleshooting/detach-blocked-by-snapshot/)

## Service Troubleshooting Guides

- **API and Auth**: [API Authentication](/public-cloud/api/authentication/),
  [API Quickstart](/public-cloud/api/quickstart/),
  [SDKs and MCP Servers](/public-cloud/api/sdks-and-mcp/),
  [Native Compute API Access](/public-cloud/api/native-access/)
- **Compute and Containers**: [Compute Overview](/public-cloud/compute/),
  [Containers](/public-cloud/containers/), [Managed Kubernetes](/public-cloud/kubernetes/),
  [Container Registry](/public-cloud/registry/)
- **Networking and DNS**: [Networking Overview](/public-cloud/networking/),
  [DNS Troubleshooting](/public-cloud/dns/troubleshooting/), [Domains](/public-cloud/dns/domains/)
- **Storage and Databases**: [Storage Overview](/public-cloud/storage/),
  [Managed Databases](/public-cloud/databases/)
- **Security**: [Certificates](/public-cloud/security/certificates/),
  [KMS](/public-cloud/security/kms/), [Secrets Manager](/public-cloud/security/secrets/),
  [Parameter Store](/public-cloud/security/parameters/)
- **Account and Billing**:
  [Account Activity and Limits](/public-cloud/account/activity-and-limits/),
  [Resource Tags](/public-cloud/account/tags/),
  [Cost Management](/public-cloud/billing/cost-management/)

## Contact Support

Support tickets are built directly into the ZCP V2 Console (`https://console.zcp.zsoftly.ca`) and
the Core v2 API (`https://api.zcp.zsoftly.ca/v1/docs#tag/support`).

- **Console Support Tickets (recommended)**: sign in to `https://console.zcp.zsoftly.ca`, select
  your account, and open **Support** -> **Tickets** to create, track, and reply to tickets. See the
  [Support Tickets guide](/public-cloud/support/) for Console and Core v2 API workflows.
- **Quota or plan requests**: submit structured quota increases or plan changes under **Account** ->
  **Limits & requests** ([Account Activity and Limits](/public-cloud/account/activity-and-limits/)).
- **Email**: if you cannot sign in, write to [support@zsoftly.ca](mailto:support@zsoftly.ca).
- **Contact form**: use the [contact form](https://zsoftly.ca/contact?source=docs&topic=support) and
  choose **Help with an existing service**.

Every account includes Basic Support at no cost. Compare Basic, Pro, and Enterprise plans on the
[pricing page](https://zsoftly.ca/pricing#support).

Include the following in every ticket so our team can resolve it without back-and-forth:

1. Your account ID and the affected resource name and type.
2. The region (`YOW1` or `YUL1`).
3. The exact HTTP status code, error code (for example, `token_not_permitted` or
   `recent_auth_required`), or terminal output.
4. What action you attempted and the approximate UTC timestamp.

## Contact by Email

You do not need to sign in to reach us:

- **Sign-in problems or technical support**: [support@zsoftly.ca](mailto:support@zsoftly.ca)
- **Security vulnerability**: [security@zsoftly.ca](mailto:security@zsoftly.ca)
- **Abuse from a ZSoftly IP address**: [abuse@zsoftly.ca](mailto:abuse@zsoftly.ca)
- **General questions**: [hello@zsoftly.ca](mailto:hello@zsoftly.ca)
