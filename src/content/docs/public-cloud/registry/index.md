---
title: Container Registry
description: Store, scan and run your own container images in ZCP.
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) and
confirm the registry endpoint for your account in the selected region before pushing an image.

The Container Registry stores your account's container images in the region you select. Jobs and
apps run only images from your own registry in the same region, so push an image here before you use
it. Jobs and apps don't start an image that runs as root.

Open **Container Registry** in the console. The **Registry endpoint** shown there is the address you
use with Docker. Copy it from the page rather than typing it.

## How Images Are Named

The registry endpoint has two parts: the registry host, and your account's project after the first
`/`, such as `registry.example.ca/zcp-0123456789abcdef`. An image name adds a repository and a tag
to the endpoint:

```text
<registry endpoint>/<repository>:<tag>
```

- **Project**: the last part of the endpoint, your account's own space in the registry. ZCP creates
  it for you.
- **Repository**: one image, such as `web` or `worker`. All repositories are private to your
  account.
- **Tag**: a version label, such as `1.4.0`. If you name an image without a tag, `latest` is used.

Each pushed image also has a **digest**, such as `sha256:3f2a…`. A tag can move to a new image, but
a digest always names the same one, and an image without a tag is named only by its digest. To run
exactly one version, use the digest: `<registry endpoint>/<repository>@sha256:…`.

## What an Image Needs

- **A non-root user, set as a number.** Set it in the Dockerfile, for example `USER 65532`. An image
  that runs as root doesn't start, and a user name such as `USER app` is refused, because ZCP can't
  check what it maps to.
- **Port 8080 for an app.** An app answers HTTP on port 8080. A job needs no port.
- **x86.** Build or pull images for `linux/amd64`.

## Create an Access Token

Docker signs in with a registry access token, not with your personal API token.

1. In **Container Registry**, open **Access tokens** and select **Create access token**.
2. Choose the permission: pull only, or pull and push.
3. Choose when it expires, from 1 to 365 days.
4. Copy the username and the secret. Store the secret somewhere safe.

A token covers every repository of your account in that region. An account can have up to 20 active
tokens. Revoke a token you no longer use from the same page.

## Sign In and Push an Image

1. Create a repository: open **Repositories** and select **Create repository**.
2. Sign in to the registry host, the part of the endpoint before the first `/`. Use the username
   exactly as the console shows it. Paste the secret at the hidden prompt. Docker reads it from
   standard input, so it does not appear on screen or in your shell history:

   ```sh
   printf 'Token secret: '; stty -echo; read -r REGISTRY_TOKEN_SECRET; stty echo; echo
   printf '%s' "$REGISTRY_TOKEN_SECRET" | docker login <registry host> \
     --username '<token username>' --password-stdin
   unset REGISTRY_TOKEN_SECRET
   ```

3. Build the image for `linux/amd64`, because ZCP servers use x86 processors. This matters on a Mac
   with an Apple chip, where Docker builds ARM images by default:

   ```bash
   docker build --platform linux/amd64 -t <registry endpoint>/web:1.4.0 .
   ```

4. Push it:

   ```bash
   docker push <registry endpoint>/web:1.4.0
   ```

The repository page shows these commands with your own names filled in.

## Use a Public Image

To run a public image, such as one from Docker Hub, copy it into your registry first. Pull the
`linux/amd64` version, so you get the x86 image even on a Mac with an Apple chip:

```bash
docker pull --platform linux/amd64 <image>:<tag>
docker tag <image>:<tag> <registry endpoint>/<repository>:<tag>
docker push <registry endpoint>/<repository>:<tag>
```

Then choose `<registry endpoint>/<repository>:<tag>` in the job or app form. Check that the image
doesn't run as root.

## Scanning

The registry scans each image when you push it and lists known vulnerabilities with their severity,
the package and the fixed version. To scan again, open the image and select **Scan image**. You can
turn off scanning on push in **Security & retention**.

A scan reports findings. It does not stop an image from running, so review the findings before you
deploy.

## Retention

In **Security & retention**, a retention rule removes old images for you. By default, the registry
removes an image only if it has no tag, is older than 30 days and is not one of the last 10 in its
repository.

## Storage Quota

By default, each account has 10 GiB of registry storage per region. **Storage and quotas** shows how
much you use. To change the quota, submit a quota request under
[Account Activity and Limits](/public-cloud/account/activity-and-limits/) or open a
[Support Ticket](/public-cloud/support/).

## API Workflow

Manage registry workspaces, repositories, robot tokens, scans, and retention policies through the
[Core v2 Containers API](https://api.zcp.zsoftly.ca/v1/docs#tag/containers) with a Console Session
JWT (`zcp_pat_*` tokens, `zcp-cli`, and `terraform-provider-zcp` do not cover Container Registry).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Inspect Container Registry workspace and policy
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/registry"

# Trigger an on-demand vulnerability scan on an image artifact
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/registry/artifacts/$ARTIFACT_ID/scan"
```

## Troubleshooting

- **Container fails to start as root**: Set a numeric non-root user such as `USER 65532` in your
  Dockerfile (`USER app` is rejected).
- **Exec format error on deploy**: Rebuild or re-pull the image with `--platform linux/amd64`.
- **`unauthorized` during `docker login` or `docker push`**: Use a registry access token created
  under **Container Registry** -> **Access tokens** (not a `zcp_pat_*` API token) and confirm it has
  **pull and push** permission.
- **`403 token_not_permitted` on `/registry/*` API routes**: Use a Console Session JWT.

See also: [Containers](/public-cloud/containers/),
[Interactive API Explorer: Containers](https://api.zcp.zsoftly.ca/v1/docs#tag/containers).
