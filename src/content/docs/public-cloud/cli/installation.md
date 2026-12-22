---
title: Installation
sidebar_position: 1
---

:::caution

The `zcp` command line tool, the Terraform provider and the legacy API work with the legacy CMP
only. The new console does not support them. To read this page for the legacy CMP, choose **V1
Legacy CMP** in the version menu. See
[API, CLI and Terraform](/public-cloud/getting-started/new-console#api-cli-and-terraform).

:::

## Installing the ZCP CLI

The ZCP CLI (`zcp`) is the official command-line interface for ZSoftly Public Cloud. It lets you
manage VMs, networks, storage, Kubernetes, and more from your terminal.

**Current version:**
<a href="https://github.com/zsoftly/zcp-cli/releases/latest"><img src="https://img.shields.io/github/v/release/zsoftly/zcp-cli?style=flat&label=&color=3b82f6" alt="Latest zcp CLI release" style="display: inline-block; vertical-align: middle;" /></a><br />
<strong>GitHub:</strong> https://github.com/zsoftly/zcp-cli<br /> <strong>Releases:</strong>
https://github.com/zsoftly/zcp-cli/releases

:::note

**v0.0.14 breaking change for Go module consumers.** All API service packages and the HTTP client
moved from `internal/` to `pkg/` so external modules (including the ZCP Terraform provider) can
import them. CLI end users are not affected. Update import paths:

| Old path                                            | New path                                       |
| --------------------------------------------------- | ---------------------------------------------- |
| `github.com/zsoftly/zcp-cli/internal/api/<service>` | `github.com/zsoftly/zcp-cli/pkg/api/<service>` |
| `github.com/zsoftly/zcp-cli/internal/httpclient`    | `github.com/zsoftly/zcp-cli/pkg/httpclient`    |

:::

### Linux and macOS

```bash
curl -fsSL https://github.com/zsoftly/zcp-cli/releases/latest/download/install.sh | bash
```

After installation, verify:

```bash
zcp version
```

### Windows (PowerShell)

```powershell
irm https://github.com/zsoftly/zcp-cli/releases/latest/download/install.ps1 | iex
```

The current release is v1.2.0. See the
[GitHub releases page](https://github.com/zsoftly/zcp-cli/releases). The release installer upgrades
an existing installation in place.

### Manual download

Download the binary for your platform from the
[GitHub releases page](https://github.com/zsoftly/zcp-cli/releases):

| Platform | Architecture          | Binary                  |
| -------- | --------------------- | ----------------------- |
| Linux    | amd64                 | `zcp-linux-amd64`       |
| Linux    | arm64                 | `zcp-linux-arm64`       |
| macOS    | amd64                 | `zcp-darwin-amd64`      |
| macOS    | arm64 (Apple Silicon) | `zcp-darwin-arm64`      |
| Windows  | amd64                 | `zcp-windows-amd64.exe` |

Make the binary executable (Linux/macOS):

```bash
chmod +x zcp-linux-amd64
sudo mv zcp-linux-amd64 /usr/local/bin/zcp
```

### Build from source

Requires Go 1.26.0 or later. The selected toolchain is Go 1.26.9:

```bash
git clone https://github.com/zsoftly/zcp-cli
cd zcp-cli
make build
sudo mv bin/zcp /usr/local/bin/zcp
```

### Shell completions

```bash
# Bash
zcp completion bash > /etc/bash_completion.d/zcp

# Zsh
zcp completion zsh > "${fpath[1]}/_zcp"

# Fish
zcp completion fish > ~/.config/fish/completions/zcp.fish

# PowerShell
zcp completion powershell >> $PROFILE
```

See also: [Quickstart](/public-cloud/cli/quickstart),
[Configuration](/public-cloud/cli/configuration)
