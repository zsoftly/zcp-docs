---
title: Introduction
sidebar_position: 1
description: Welcome to ZSoftly Cloud Platform (ZCP) documentation.
---

**ZCP** (ZSoftly Cloud Platform) is a cloud infrastructure platform that lets you provision and
manage virtual machines, private networks, block storage, object storage, and Kubernetes clusters
from a single portal.

:::note

Throughout these docs:

- **ZCP**: ZSoftly Cloud Platform (this product, the public cloud portal)
- **ZPCP**: ZSoftly Private Cloud Platform (the on-premises / dedicated private cloud product)
- **ZCP CLI**: the `zcp` command-line tool for managing ZCP resources

:::

## Capabilities

- **Compute**: Launch VMs with shared CPU, dedicated CPU, high-frequency, or GPU configurations
- **Networking**: Create public networks or fully isolated VPCs with subnets, ACLs, and VPN gateways
- **Block Storage**: Attach local NVMe SSD, local SATA SSD, or replicated shared-storage volumes to
  your VMs for additional persistent storage
- **Object Storage**: S3-compatible object storage
- **Kubernetes**: Managed Kubernetes clusters with HA and autoscaling support
- **Load Balancer**: Distribute traffic across VM instances with session persistence options
- **DNS**: Manage domains and DNS records from the portal

## Access methods

| Method    | Use case                                                                                           |
| --------- | -------------------------------------------------------------------------------------------------- |
| Console   | Web UI at [console.zcp.zsoftly.ca](https://console.zcp.zsoftly.ca)                                 |
| CLI       | [`zcp`](/public-cloud/cli/installation/): scriptable, cross-platform CLI tool                      |
| API       | Interactive [ZSoftly Cloud API Reference](/public-cloud/api/reference/) (OpenAPI 3.1 on `/v1/*`)   |
| Terraform | [Terraform and OpenTofu provider](/public-cloud/api/terraform-opentofu/) (`zsoftly/zcp`)           |
| AI / MCP  | Ask **Zxtra** in the portal or connect the read-only docs MCP at `https://docs.zcp.zsoftly.ca/mcp` |

## Get started

1. [Create your account](/public-cloud/getting-started/account-signup): sign up, verify email, set
   up billing
2. [Set up your profile](/public-cloud/getting-started/profile-setup): personal info, 2FA, user
   roles
3. [Quickstart](/public-cloud/getting-started/quickstart): deploy your first VM, connect via SSH,
   and submit a block storage volume creation and attachment request
