---
title: Introduction
sidebar_position: 1
description: What ZSoftly Cloud Platform (ZCP) is, what the new console offers, and where to start.
---

**ZCP** (ZSoftly Cloud Platform) is a Canadian public cloud. You create and manage virtual machines,
networks, storage, Kubernetes clusters and DNS from one console at
[cloud.zsoftly.ca](https://cloud.zsoftly.ca).

These pages describe the new console, which opens to customers on December 26. You find the
documentation for the previous portal under **V1 Legacy CMP**. To move an existing account, read
[Move to the New Console](/public-cloud/getting-started/new-console).

:::note

Throughout these docs:

- **ZCP**: ZSoftly Cloud Platform, the public cloud and its console.
- **ZPCP**: ZSoftly Private Cloud Platform, the dedicated private cloud product.

:::

## What You Can Do in the Console

- **Compute**: create, start, stop, resize and destroy instances (virtual machines), and open their
  console.
- **Networking**: create isolated networks, get public IP addresses, and open ports with firewall
  and port forwarding rules. Some network offerings include a remote access VPN.
- **Block storage**: create volumes, attach them to instances, and take snapshots.
- **Object storage**: create S3-compatible buckets and manage their objects.
- **Backups**: protect instances, back up on a schedule and restore.
- **Kubernetes**: create clusters and connect to them with `kubectl`.
- **DNS and domains**: host DNS zones, and search, register and transfer domain names.
- **SSH keys and images**: create or import SSH key pairs, and register your own templates and ISOs.
- **Account**: see your limits, the activity of your account, billing, usage and your team.

## Access Methods

| Method    | What is available                                                                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Console   | The web console at [cloud.zsoftly.ca](https://cloud.zsoftly.ca).                                                                                                                                                   |
| API       | A personal API token reads your accounts, billing, usage, team, domains, DNS and certificates. A token cannot create or change resources yet. Ask [support](/troubleshooting#contact-support) for the API address. |
| CLI       | Not available yet in the new console. The `zcp` tool works only with the previous portal.                                                                                                                          |
| Terraform | Not available yet in the new console. The ZSoftly Terraform provider works only with the previous portal.                                                                                                          |

## Get Started

1. [Move to the New Console](/public-cloud/getting-started/new-console): dates and first sign-in for
   existing customers.
2. [Create your account](/public-cloud/getting-started/account-signup): sign up and verify your
   email.
3. [Set up your profile](/public-cloud/getting-started/profile-setup): your name, language, sign-in
   methods and account limits.
4. [Regions](/public-cloud/getting-started/regions): choose where your resources run.
5. [Quickstart](/public-cloud/getting-started/quickstart): create your first instance, connect with
   SSH and attach a volume.
