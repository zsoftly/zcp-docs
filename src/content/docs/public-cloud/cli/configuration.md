---
title: Configuration
sidebar_position: 3
---

## CLI Configuration

:::caution

**Legacy CMP v1 API compatibility**: `zcp-cli` (`v1.3.1`, 46 commands) and `terraform-provider-zcp`
(`v1.3.1`, 47 resources / 14 data sources) currently target the **legacy CMP v1 API** using legacy
bearer tokens from `https://cloud.zcp.zsoftly.ca` (**Account** -> **API Keys**). They do **not** yet
support Core v2 `/v1/*` endpoints, Core v2 personal API tokens (`zcp_pat_*`), Managed Databases,
Containers, Domain Registrar, Certificates, KMS, Secrets Manager, Parameter Store, or Core v2
IAM/Tags. For Core v2 automation, use the [Core v2 REST API](https://api.zcp.zsoftly.ca/v1/docs) or
the [experimental TypeScript SDK](/public-cloud/api/sdks-and-mcp/).

:::

The ZCP CLI uses a YAML configuration file to store legacy CMP v1 credential profiles.

### Config file location

| Platform    | Path                                       |
| ----------- | ------------------------------------------ |
| Linux/macOS | `~/.config/zcp/config.yaml`                |
| Windows     | `%APPDATA%\zcp\config.yaml`                |
| Custom      | Set `XDG_CONFIG_HOME` environment variable |

### Config file structure

```yaml
active_profile: default
profiles:
  - name: default
    bearer_token: 'your-legacy-v1-token-here'
    region: 'yow-1'
    project: 'default-9'
  - name: stg
    bearer_token: 'stg-legacy-v1-token-here'
    region: 'yul-1'
    project: 'default-9'
```

:::note

**Region and project are required for almost every command.** Resources and the catalog are region-
and project-specific. Provide them with `--region`/`--project`, the `ZCP_REGION`/`ZCP_PROJECT`
environment variables, or (recommended) per-profile defaults captured by `zcp profile add` (it
prompts for a default region and project, like `aws configure`). Only account-level commands are
exempt: `dns`, `auth`, `profile`, `region`, `project`, `cloud-provider`, `currency`,
`billing-cycle`, `server`, `support`, `dashboard`, `billing`, `product`, and `store`.

:::

### Profile management

```bash
# Add a new profile interactively
zcp profile add

# List all profiles
zcp profile list

# Switch to a different profile
zcp profile use staging

# Show the active profile
zcp profile show

# Update a profile field
zcp profile update --name default --token new-token

# Delete a profile
zcp profile delete staging
```

### Environment variables

Environment variables override the matching profile values. For bearer tokens, the CLI uses
`ZCP_BEARER_TOKEN` first, then a profile selected with `--profile` or `ZCP_PROFILE`, then the active
profile when neither selector is set. Useful for CI/CD pipelines:

| Variable             | Description                       |
| -------------------- | --------------------------------- |
| `ZCP_BEARER_TOKEN`   | Authentication token              |
| `ZCP_API_URL`        | API base URL                      |
| `ZCP_PROFILE`        | Profile to use                    |
| `ZCP_PROJECT`        | Default project                   |
| `ZCP_REGION`         | Default region                    |
| `ZCP_CLOUD_PROVIDER` | Default cloud provider            |
| `ZCP_OUTPUT`         | Output format (table, json, yaml) |
| `ZCP_DEBUG`          | Enable debug output (true/false)  |

When `--profile` or `ZCP_PROFILE` names a profile, it must exist even if `ZCP_BEARER_TOKEN` is set.
The CLI still loads the configuration file to validate an explicitly selected profile, so malformed
configuration can block authentication.

### Global flags

These flags work on every command:

| Flag             | Short | Default | Description                      |
| ---------------- | ----- | ------- | -------------------------------- |
| `--profile`      |       |         | Config profile to use            |
| `--output`       | `-o`  | `table` | Output format: table, json, yaml |
| `--api-url`      |       |         | Override API base URL            |
| `--timeout`      |       | `30`    | Request timeout in seconds       |
| `--debug`        |       | `false` | Enable debug output to stderr    |
| `--no-color`     |       | `false` | Disable color output             |
| `--pager`        |       | `false` | Pipe table output through less   |
| `--auto-approve` | `-y`  | `false` | Skip confirmation prompts        |

See also: [Installation](/public-cloud/cli/installation), [Quickstart](/public-cloud/cli/quickstart)
