---
title: Terraform and OpenTofu Provider
description:
  Use version 1.3.1 of the ZCP provider for Terraform and OpenTofu against the legacy CMP v1 API,
  and review Core v2 automation options.
---

:::caution

**Legacy CMP v1 API compatibility**: `terraform-provider-zcp` (`v1.3.1`, 47 resources / 14 data
sources) and `zcp-cli` (`v1.3.1`, 46 commands) currently target the **legacy CMP v1 API** using
legacy bearer tokens from `https://cloud.zcp.zsoftly.ca` (**Account** -> **API Keys**). They do
**not** yet support Core v2 `/v1/*` endpoints, Core v2 personal API tokens (`zcp_pat_*`), Managed
Databases, Containers, Domain Registrar, Certificates, KMS, Secrets Manager, Parameter Store, or
Core v2 IAM/Tags. For Core v2 automation, use the
[Core v2 REST API](https://api.zcp.zsoftly.ca/v1/docs) or the
[experimental TypeScript SDK](/public-cloud/api/sdks-and-mcp/).

:::

The ZCP provider lets Terraform and OpenTofu manage legacy CMP v1 IaaS resources (instances,
networks, Kubernetes, v1 DNS zones, block/object storage, and related resources). Release `v1.3.1`
exposes 47 resources and 14 data sources with CLI profile authentication.

## Install the Provider

Provider `v1.3.1` is available from the Terraform Registry and OpenTofu Registry.

```hcl
# OpenTofu
terraform {
  required_providers {
    zcp = {
      source  = "registry.opentofu.org/zsoftly/zcp"
      version = "~> 1.3.1"
    }
  }
}
```

```hcl
# Terraform
terraform {
  required_providers {
    zcp = {
      source  = "registry.terraform.io/zsoftly/zcp"
      version = "~> 1.3.1"
    }
  }
}
```

## Authentication

Generate a legacy bearer token in `https://cloud.zcp.zsoftly.ca` under **Account** -> **API Keys**
and store it outside version control. Core v2 personal API tokens (`zcp_pat_*`) are not accepted by
this provider. The provider reads `ZCP_BEARER_TOKEN`, `ZCP_API_URL`, and `ZCP_PROJECT` from the
environment (`ZCP_API_URL` is optional and defaults to the legacy CMP v1 API endpoint).

```bash
export ZCP_BEARER_TOKEN="your-legacy-v1-token"
export ZCP_PROJECT="your-project-slug"
```

Provider `v1.3.x` also supports a CLI profile. Set `profile` in the provider configuration or
`ZCP_PROFILE` in the environment. Without either selector, the provider uses the active CLI profile.

```hcl
provider "zcp" {
  profile = "dev"
}
```

The provider uses `bearer_token` in provider configuration, then `ZCP_BEARER_TOKEN`, then the
selected CLI profile's token. An explicitly selected profile must exist even when a
higher-precedence token is set. A rejected token returns an error without trying another token.
Unknown provider configuration values return diagnostics instead of falling back to environment or
profile values.

For connection settings, `api_url` uses provider configuration, `ZCP_API_URL`, the selected profile,
then the public default. `default_project` uses provider configuration, `ZCP_PROJECT`, then the
selected profile. A profile fills only values that a provider setting or environment variable has
not set.

## Upgrade Existing Configuration

Update your provider version constraint, then run the matching commands from the directory that
contains your configuration:

```bash
terraform init -upgrade
terraform plan
```

```bash
tofu init -upgrade
tofu plan
```

Review the plan before applying it. The migration notes below identify replacements that version
1.0.0 can propose.

## Named Compute and Root Storage

New instances require a named compute plan, a named root-storage plan, and root-disk capacity. The
provider rejects custom CPU, memory, and disk inputs for new instances. Query plan values available
to your account with the CLI before writing configuration.

Supply the referenced `var.*` values through your variables or module inputs.

```hcl
resource "zcp_instance" "web" {
  name              = "web"
  cloud_provider    = var.cloud_provider_slug
  region            = var.region_slug
  template          = var.template_slug
  plan              = var.compute_plan_slug
  blockstorage_plan = var.root_storage_plan_slug
  root_disk_size    = 100
  billing_cycle     = "hourly"
  network           = var.network_slug
  storage_category  = var.storage_category_slug
}
```

`blockstorage_plan` and `root_disk_size` force replacement when changed. Existing custom-plan state
remains readable and destroyable, but a new or replacement instance must use named plans.

## Kubernetes Cluster Migration

New clusters use separate fixed plans for control-plane nodes, worker nodes, and root storage. The
root-disk size applies to every cluster node.

Supply the `var.*` values for your cluster configuration.

```hcl
resource "zcp_kubernetes_cluster" "main" {
  name               = "main"
  cloud_provider     = var.cloud_provider_slug
  region             = var.region_slug
  version            = var.kubernetes_version
  control_plane_plan = var.control_plane_plan_slug
  worker_plan        = var.worker_plan_slug
  storage_plan       = var.root_storage_plan_slug
  root_disk_size     = 100
  billing_cycle      = "hourly"
  workers            = 3
  storage_category   = var.storage_category_slug
  ssh_key            = var.ssh_key_name
}
```

The legacy `plan` field remains only for existing state. Switching an existing cluster to the
separate plan shape replaces the cluster because the API has no role-specific plan update operation.
Review `terraform plan` or `tofu plan` before applying. Cluster cancellation can leave a network you
must delete separately.

The provider records requested Kubernetes autoscaling bounds. It does not confirm an immediate
worker increase, and automatic scale-out remains unverified.

## VM Backup Schedules

`zcp_vm_backup_schedule` manages a recurring VM backup policy, including its interval, time zone,
retention, and paused state.

```hcl
resource "zcp_vm_backup_schedule" "web" {
  virtual_machine = zcp_instance.web.id
  interval        = "dailyAt"
  at              = "02:00"
  timezone        = "America/Toronto"
  retention       = 7
  paused          = false
  region          = var.region_slug
}
```

Use `hourly`, `dailyAt`, `weeklyOn`, or `monthlyOn`. The provider rejects `everyOtherDay` before
writing a policy because the platform can persist that interval and then report an error.

## Other Version 1.0.0 Changes

- `zcp_volume` accepts a named storage `plan` with `size` for capacity in GB.
- DNS domain lookups retrieve pages until the requested slug is found.
- Updating an instance `name` changes its hostname and can restart a running instance or start a
  stopped instance.
- The provider does not store kubeconfig or cluster credentials.

See the [provider source and generated reference](https://github.com/zsoftly/terraform-provider-zcp)
for the complete schema and import formats. See also: [CLI Reference](/public-cloud/cli/reference),
[API Authentication](/public-cloud/api/authentication).
