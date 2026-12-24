---
title: Container Registry
description: Store, scan and run your own container images in ZCP.
---

The Container Registry stores your account's container images in the region you select. Jobs and
apps run only images from your own registry in the same region, so push an image here before you use
it.

Open **Container Registry** in the console. The **Registry endpoint** shown there is the address you
use with Docker. Copy it from the page rather than typing it.

## How Images Are Named

An image name has three parts after the registry endpoint:

```text
<registry endpoint>/<project>/<repository>:<tag>
```

- **Project**: your account's own space in the registry, created for you. The repository page shows
  the full name to copy.
- **Repository**: one image, such as `web` or `worker`. All repositories are private to your
  account.
- **Tag**: a version label, such as `1.4.0`. An image without a tag means `latest`.

Each pushed image also has a **digest**, such as `sha256:3f2a…`. A tag can move to a new image, but
a digest always names the same one. To run exactly one version, use the digest:
`<registry endpoint>/<project>/<repository>@sha256:…`.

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
2. Sign in, using the username exactly as the console shows it. Docker reads the secret from
   standard input, so it does not appear in your shell history:

   ```bash
   printf '%s' "$REGISTRY_TOKEN_SECRET" | docker login <registry endpoint> \
     --username '<token username>' --password-stdin
   ```

3. Tag your local image with its full name, then push it:

   ```bash
   docker tag web:1.4.0 <registry endpoint>/<project>/web:1.4.0
   docker push <registry endpoint>/<project>/web:1.4.0
   ```

The repository page shows these commands with your own names filled in.

## Use a Public Image

To run a public image, such as one from Docker Hub, copy it into your registry first:

```bash
docker pull nginx:1.27
docker tag nginx:1.27 <registry endpoint>/<project>/nginx:1.27
docker push <registry endpoint>/<project>/nginx:1.27
```

Then choose `<registry endpoint>/<project>/nginx:1.27` in the job or app form.

## Scanning

The registry scans each image when you push it and lists known vulnerabilities with their severity,
the package and the fixed version. To scan again, open the image and select **Scan image**. You can
turn off scanning on push in **Security & retention**.

A scan reports findings. It does not stop an image from running, so review the findings before you
deploy.

## Retention

In **Security & retention**, a retention rule removes older images for you. By default, the rule
keeps the last 10 images of a repository, removes images older than 30 days and protects tagged
images.

## Storage Quota

Each account has 10 GiB of registry storage per region. **Storage and quotas** shows how much you
use. To change the quota, contact support.
