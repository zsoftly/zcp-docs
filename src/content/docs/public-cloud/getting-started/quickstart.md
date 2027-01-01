---
title: Quickstart
sidebar_position: 4
description:
  Deploy your first VM on ZSoftly Cloud Platform (ZCP V2), connect via SSH, attach block storage,
  and verify read-only API access.
---

Deploy a virtual machine in the ZCP V2 Console (`https://console.zcp.zsoftly.ca`), connect via SSH,
attach a block storage volume, and test a read-only API call against `https://api.zcp.zsoftly.ca`.

## Prerequisites

- An active ZCP account ([sign up](/public-cloud/getting-started/account-signup/)). In ZCP V2,
  resources belong to a **Personal** or **Organization Account** (replacing V1 projects).
- An SSH client (Terminal on macOS/Linux, PowerShell or Windows Terminal on Windows).
- An SSH key pair. Display your existing `.pub` file or generate an Ed25519 key:

```bash
ssh-keygen -t ed25519 -C "admin@example.ca"
cat ~/.ssh/id_ed25519.pub
```

## Step 1: Select Your Account and Region

1. Sign in at `https://console.zcp.zsoftly.ca` (authenticated via `id.zcp.zsoftly.ca`).
2. Confirm your target **Account** in the top-left switcher.
3. Choose a **Region** (`YOW1` Ottawa or `YUL1` Montréal) in the page header. The Console displays
   one region at a time.
4. Add your SSH public key under **Security** -> **Access keys** -> **SSH key pairs** so it is
   available during instance creation.

## Step 2: Create a Network

1. Open **Networking** -> **Public Network** (or **VPC** for private subnets).
2. Select **Create network**, enter a name (for example, `web-net-yow1`), choose a network plan, and
   submit.
3. Wait until the network status shows **Active**.

## Step 3: Deploy a Virtual Machine

1. Open **Compute** -> **Instances** and select **Create instance**.
2. Configure the instance:
   - **Region**: matches your network region.
   - **Image**: choose an OS image (for example, Ubuntu 24.04).
   - **Plan**: choose Shared CPU for `dev`/`stg` or Dedicated CPU for `prd` workloads.
   - **Root disk**: select the storage tier and size (plans cover CPU and memory; root disks are
     billed per GB).
   - **Network**: select your network and enable a **Public IPv4** address if direct SSH access is
     needed.
   - **SSH key pair**: choose the public key you uploaded in Step 1.
   - **Name and Hostname**: enter a clear name such as `web-01`.
3. Review the price summary and select **Deploy**.
4. Wait until the instance status shows **Running**. Track long-running deployment steps in
   [Account Activity and Limits](/public-cloud/account/activity-and-limits/).

## Step 4: Connect via SSH

1. Open the instance **Overview** page and copy its **Public IP Address**.
2. In the instance's **Networking** settings, add a
   [firewall](/public-cloud/compute/settings/firewall/) rule allowing TCP port `22` (restrict the
   source CIDR to your IP address) and a
   [port-forwarding](/public-cloud/compute/settings/port-forwarding/) rule mapping public port `22`
   to VM port `22`.
3. Connect from your terminal:

```bash
ssh ubuntu@203.0.113.10
```

Replace `203.0.113.10` with your instance's public IP address. Check
[Connect via SSH](/public-cloud/compute/connect-ssh/) for default usernames on non-Ubuntu images.

## Step 5: Attach Block Storage (Optional)

1. Open **Storage** -> **Volumes** and select **Create volume**.
2. Select the same **Region** as your VM, choose a storage tier and size, pick the target VM to
   attach to, enter a name, and submit.
3. Once attached, review [Create Volume](/public-cloud/storage/block-storage/create-volume/) and
   [Storage Types and Resilience](/public-cloud/storage/block-storage/storage-types/).

## Step 6: Verify Core v2 API Access (Optional)

ZCP V2 separates interactive **Console Session JWTs** (full read/write in the Console) from scoped
read-only **Personal API Tokens** (`zcp_pat_*`, covering 6 read scopes).

1. Open **My Profile** -> **API tokens** in `https://console.zcp.zsoftly.ca` and create a token with
   the **Account and activation** (`account`) scope.
2. Call `GET /v1/accounts` against `https://api.zcp.zsoftly.ca`:

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

## Troubleshooting

- **Reached starting account limits**: New accounts start with default quotas (4 vCPUs, 8 GB RAM, 2
  instances, 2 public IPs). Review limits and submit an increase request under **Account** ->
  **Limits & requests** ([Account Activity and Limits](/public-cloud/account/activity-and-limits/)).
- **SSH connection refused or times out**: Confirm the instance is **Running**, TCP port `22` is
  allowed in the firewall rule, and port forwarding maps port `22` to the VM.
- **Need help**: Open a ticket directly in the Console under **Support** -> **Tickets**
  ([Support Tickets](/public-cloud/support/)).

## Next Steps

- [Profile Setup and Account Limits](/public-cloud/getting-started/profile-setup/)
- [API Authentication](/public-cloud/api/authentication/)
- [VPC Networking](/public-cloud/networking/vpc/create-vpc/)
- [Object Storage](/public-cloud/storage/object-storage/create-bucket/)
- [Managed Databases](/public-cloud/databases/)
- [Containers](/public-cloud/containers/)
