---
title: CLI & Advanced Features
sidebar_position: 4
---

:::caution

**Legacy CMP v1 API compatibility**: `zcp-cli` (`v1.3.1`, 46 commands) targets the **legacy CMP v1
API** using legacy bearer tokens from `https://cloud.zcp.zsoftly.ca` (**Account** -> **API Keys**)
for control-plane lookups, and performs bucket/object operations against the S3 endpoint. It does
**not** yet support Core v2 `/v1/*` endpoints or Core v2 personal API tokens (`zcp_pat_*`). For Core
v2 object storage management (`object-storage` keys and scoped identities), use the
[Core v2 REST API](https://api.zcp.zsoftly.ca/v1/docs#tag/object-storage) or direct S3 tools (`aws`
CLI / S3 SDKs).

:::

The `zcp` CLI manages object-storage instances through the legacy control plane and performs bucket
and object operations against the S3 endpoint. Released CLI commands still look up the control-plane
instance and validate its access-key metadata. Encryption commands also resolve the control-plane
bucket slug.

Direct S3 access needs only the regional endpoint, access key, secret key, and literal bucket name.
It does not require importing or mapping a bucket into ZCP. Use the AWS CLI or an S3 SDK for this
workflow. See [S3 API Usage](/public-cloud/storage/object-storage/s3-usage/).

Manage encryption through APIs and command-line tools. The portal UI has no encryption controls.

Install and configure the CLI first; see [Installation](/public-cloud/cli/installation) and
[Configuration](/public-cloud/cli/configuration). The cloud provider for object storage is selected
automatically; you only choose a **region** and **project**.

## Where each feature is available

| Capability                                               | Portal UI | `zcp` CLI | S3 API / SDK |
| -------------------------------------------------------- | :-------: | :-------: | :----------: |
| Create / list / resize / delete instance                 |    ✅     |    ✅     |      —       |
| Manage S3 access keys                                    |    ✅     |    ✅     |      —       |
| Auto-scaling toggle                                      |    ✅     |     —     |      —       |
| Create / list / delete bucket                            |    ✅     |    ✅     |      ✅      |
| Upload / download / delete objects                       |    ✅     |    ✅     |      ✅      |
| Folders (key prefixes)                                   |    ✅     |    ✅     |      ✅      |
| Make a bucket public                                     |    ✅     |    ✅     |      ✅      |
| Versioning enable / suspend / status                     |    ✅     |    ✅     |      ✅      |
| **Object Lock (WORM) at bucket creation**                |    ✅     | planned¹  |      ✅      |
| **List / download / delete / restore object _versions_** |     —     |    ✅     |      ✅      |
| **Presigned download URL** (`object url`)                |     —     |    ✅     |      ✅      |
| **Presigned upload URL** (`object put-url`)              |     —     |    ✅     |      ✅      |
| **Server-side copy / move**                              |     —     |    ✅     |      ✅      |
| **Object stat** (HEAD: size, type, ETag, user metadata)  |     —     |    ✅     |      ✅      |
| **Content-type & user metadata on upload**               |     —     |    ✅     |      ✅      |
| **Bucket & object tagging**                              |     —     |    ✅     |      ✅      |
| **Default encryption (SSE-S3 / SSE-KMS)**                |     —     |    ✅²    |      ✅      |
| **Customer-provided encryption (SSE-C)**                 |     —     |     —     |      ✅      |
| **Raw bucket policy** (get/set/delete)                   |     —     |    ✅     |      ✅      |
| **Lifecycle / expiration rules**                         |     —     |    ✅     |      ✅      |
| **CORS rules**                                           |     —     |    ✅     |      ✅      |
| **Incomplete multipart upload cleanup**                  |     —     |    ✅     |      ✅      |
| **Empty bucket / purge all versions**                    |     —     |    ✅     |      ✅      |

¹ Object Lock can only be enabled when a bucket is created. The portal supports this today; CLI
support is planned (see the note at the end of this page). You can also enable it directly against
the S3 endpoint with an SDK at bucket creation.

² Released ZCP CLI encryption commands require a control-plane bucket record. Direct AWS CLI and S3
SDK requests do not. See [Optional server-side encryption](#optional-server-side-encryption).

Anything marked **CLI / S3 API only** is also available through any S3-compatible SDK. See
[S3 API Usage](/public-cloud/storage/object-storage/s3-usage/) for language examples.

## Command reference

`<storage>` is the object-storage instance slug, `<key>` an object key. `<bucket>` is the bucket
**name** for every command that reaches the S3 gateway, and the bucket slug only for `bucket delete`
and `bucket encryption`. Print both with `zcp object-storage bucket list <storage>`. The platform
appends a numeric suffix at creation, so neither is the name you originally typed. See
[S3 API Usage](/public-cloud/storage/object-storage/s3-usage/#find-your-bucket-name). Add `-o json`
(or `-o yaml`) to any command for machine-readable output, and `-y` to skip confirmation prompts.

:::note

Object-storage commands require a **region** and a **project**. Object storage uses its own regions:
`os-yul` / `os-yow` (not the compute `yul-1`/`yow-1`). Set them with `--region`/`--project`,
`ZCP_REGION`/`ZCP_PROJECT`, or a profile default (`zcp profile add`). For example:
`export ZCP_REGION=os-yow ZCP_PROJECT=default-9` before the commands below.

:::

### Instance

```bash
zcp object-storage list                       # list instances
zcp object-storage get <storage>              # details + S3 endpoint
zcp object-storage keys list <storage>        # access-key metadata
zcp object-storage keys create <storage>      # copy the secret within five minutes
zcp object-storage keys delete <storage> <key-id> -y  # revoke a non-final active key
zcp object-storage resize <storage> --size 200
zcp object-storage delete <storage> -y

# Create — pick an object-storage region (os-yul / os-yow) and a plan slug
zcp plan object-storage                        # list plan slugs + sizes + prices
zcp object-storage create \
  --name my-store --project default \
  --region os-yow --billing-cycle hourly --plan o2100g
```

| Flag (`create`)      | Description                                                                    |
| -------------------- | ------------------------------------------------------------------------------ |
| `--name`             | Instance name (required)                                                       |
| `--region`           | Object-storage region: `os-yul` or `os-yow` (required)                         |
| `--billing-cycle`    | e.g. `hourly`, `monthly` (required)                                            |
| `--project`          | Project slug (or `ZCP_PROJECT`)                                                |
| `--plan`             | Plan slug from `zcp plan object-storage` (storage category is derived from it) |
| `--storage-gb`       | Custom size in GB (alternative to `--plan`; min 60)                            |
| `--storage-category` | Override the storage category (rarely needed)                                  |

### Bucket

```bash
zcp object-storage bucket list <storage>
zcp object-storage bucket get <storage> <bucket>
zcp object-storage bucket create <storage> --name my-bucket
zcp object-storage bucket empty <storage> <bucket> -y           # delete all objects + versions
zcp object-storage bucket delete <storage> <bucket> --purge -y  # --purge empties versions first

# Public / private (applies an S3 bucket policy)
zcp object-storage bucket set-acl <storage> <bucket> --acl public-read
zcp object-storage bucket set-acl <storage> <bucket> --acl private

# Versioning
zcp object-storage bucket versioning enable  <storage> <bucket>
zcp object-storage bucket versioning suspend <storage> <bucket>
zcp object-storage bucket versioning status  <storage> <bucket>

# Raw S3 bucket policy (fine-grained access)
zcp object-storage bucket policy get    <storage> <bucket>            # -o yaml supported
zcp object-storage bucket policy set    <storage> <bucket> --file policy.json
zcp object-storage bucket policy delete <storage> <bucket>

# Tags
zcp object-storage bucket tag set    <storage> <bucket> --tag env=prod --tag team=data
zcp object-storage bucket tag get    <storage> <bucket>
zcp object-storage bucket tag delete <storage> <bucket>

# Default encryption (bucket argument is the control-plane slug)
zcp object-storage bucket encryption enable  <storage> <bucket> --sse AES256
zcp object-storage bucket encryption enable  <storage> <bucket> --sse aws:kms --sse-kms-key-id <service-managed-key-id>
zcp object-storage bucket encryption status  <storage> <bucket>
zcp object-storage bucket encryption disable <storage> <bucket>

# Lifecycle (auto-expire)
zcp object-storage bucket lifecycle expire <storage> <bucket> --days 30 [--prefix logs/]
zcp object-storage bucket lifecycle expire <storage> <bucket> --noncurrent-days 7 --abort-multipart-days 3
zcp object-storage bucket lifecycle get    <storage> <bucket>          # -o yaml supported
zcp object-storage bucket lifecycle delete <storage> <bucket>

# CORS (browser apps)
zcp object-storage bucket cors set    <storage> <bucket> --origin '*' --method GET --method PUT --max-age 3600
zcp object-storage bucket cors get    <storage> <bucket>
zcp object-storage bucket cors delete <storage> <bucket>

# Incomplete multipart uploads (storage held by failed large uploads)
zcp object-storage bucket uploads list  <storage> <bucket>
zcp object-storage bucket uploads abort <storage> <bucket> <key>
```

`set-acl` values: `private`, `public-read`, `public-read-write`. Lifecycle accepts `--days` (current
versions), `--noncurrent-days` (old versions), and `--abort-multipart-days`; combine with `--prefix`
to scope to a key prefix.

### Object

```bash
zcp object-storage object list  <storage> <bucket>
zcp object-storage object stat  <storage> <bucket> <key>          # size, content-type, ETag, metadata
zcp object-storage object put   <storage> <bucket> ./file.bin --key data/file.bin \
    --content-type application/octet-stream --metadata owner=alice
zcp object-storage object download <storage> <bucket> <key> --dest ./file.bin
zcp object-storage object delete   <storage> <bucket> <key> -y

# Shareable URLs (no credentials needed by the recipient)
zcp object-storage object url     <storage> <bucket> <key> --expires 24h   # download link
zcp object-storage object put-url <storage> <bucket> <key> --expires 30m   # upload link (curl -T)

# Server-side copy / move (no download/upload round-trip)
zcp object-storage object copy <storage> <src-bucket> <src-key> <dst-bucket> <dst-key>
zcp object-storage object move <storage> <src-bucket> <src-key> <dst-bucket> <dst-key>

# Tags
zcp object-storage object tag set <storage> <bucket> <key> --tag kind=report

# Versioning workflows (require: bucket versioning enable)
zcp object-storage object versions <storage> <bucket> [--prefix p/]        # list versions + delete markers
zcp object-storage object download <storage> <bucket> <key> --version-id <id>
zcp object-storage object delete   <storage> <bucket> <key> --version-id <id>
zcp object-storage object restore  <storage> <bucket> <key>                # undelete (remove latest delete marker)
```

| Flag             | Commands                     | Description                                            |
| ---------------- | ---------------------------- | ------------------------------------------------------ |
| `--key`          | `put`                        | Remote object key (defaults to the local filename)     |
| `--content-type` | `put`                        | Content-Type (auto-detected from extension if omitted) |
| `--metadata k=v` | `put`                        | User metadata (`x-amz-meta-*`), repeatable             |
| `--dest`         | `download`                   | Local file or directory                                |
| `--version-id`   | `download`, `delete`, `stat` | Target a specific object version                       |
| `--expires`      | `url`, `put-url`             | Link lifetime (e.g. `30m`, `24h`; max `168h`/7 days)   |
| `--prefix`       | `versions`                   | Restrict to a key prefix                               |

:::tip

Presigned URLs (`object url` / `object put-url`) let you hand a single object to someone without
sharing credentials or making the whole bucket public. The link works until it expires (max 7 days),
even on a private bucket.

:::

## Optional server-side encryption

Optional SSE-S3 and service-managed SSE-KMS are available in YUL and YOW for new and existing
buckets. Prefer bucket defaults for subsequent uploads. Changing or removing a default leaves
existing objects and versions unchanged.

With CLI v1.3.1, set a bucket default, upload without an encryption override, then verify metadata
and matching downloads. Both SSE-S3 and service-managed SSE-KMS support this workflow. Follow
[Encrypt Object Storage with the CLI](/tutorials/encrypt-object-storage/) for credentials, commands,
and cleanup. Set `ZCP_S3_ACCESS_KEY` and `ZCP_S3_SECRET_KEY` to an active key pair for the selected
store. The account bearer token authorizes control-plane requests.

Released ZCP CLI commands still resolve the store and bucket through the control plane. The CLI does
not expose a direct endpoint mode. For direct S3 access, use the AWS CLI or an S3 SDK with your
endpoint, access key, secret key, and bucket name. See
[Optional Server-Side Encryption](/public-cloud/storage/object-storage/s3-usage/#optional-server-side-encryption)
for AWS CLI examples and multipart/copy limitations. No portal UI step is required.

## Not yet in the CLI

- **Object Lock (WORM)**: enable it when creating a bucket in the portal, or directly against the S3
  endpoint with an SDK. CLI support is planned.
- **Auto-scaling** the instance: use the portal.
- **Direct endpoint access** without a control-plane instance or bucket record: use the AWS CLI or
  an S3 SDK.
- **Customer-provided encryption (SSE-C)**: use the AWS CLI or an S3 SDK. See
  [Customer-Provided Encryption](/public-cloud/storage/object-storage/s3-usage/#customer-provided-encryption-sse-c).

Everything else listed in the matrix above is fully supported in `zcp` today.
