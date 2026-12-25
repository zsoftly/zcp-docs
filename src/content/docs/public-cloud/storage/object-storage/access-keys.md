---
title: Access Keys
sidebar_position: 2
---

## Object Storage Access Keys

S3 access keys let any S3-compatible tool or SDK reach your buckets. The keys belong to your account
in one region, and each key has access to all of the account's buckets in that region. Only the
account owner can create, replace or remove keys. Other members see the key IDs.

### S3 endpoints

| Region         | Endpoint                             |
| -------------- | ------------------------------------ |
| YUL (Montreal) | `https://objects.yul.zcp.zsoftly.ca` |
| YOW (Ottawa)   | `https://objects.yow.zcp.zsoftly.ca` |

Use the endpoint for the bucket's region. A bucket's **Access** tab shows its full **URL**, which is
the endpoint followed by the bucket name.

### Create an access key

1. Select your region in the console header.
2. In the sidebar, under **Storage**, open **Object storage (S3)**, then **Access keys**.
3. Click **Create access key**.
4. If the console asks you to confirm your identity, click **Sign in again**, complete your second
   factor, then try again. Creating and replacing a key need a second factor from the last 15
   minutes.
5. Copy the **Access key** and the **Secret key**, then click **Done**.

:::caution

The console shows the secret key once. You cannot read it again. If you lose it, replace the key.

:::

A first key can already exist after you create your first bucket. The list marks the key your
buckets use as **Used by your buckets**.

### Replace or remove a key

An account can hold a limited number of keys, five by default.

- **Replace**: click **Replace** on the key's row, then **Replace key**. A new key takes its place
  and the old key stops working at once. Your buckets keep working.
- **Remove**: click **Remove** on the key's row, then **Remove key**. The key stops working at once.
  You cannot remove the only key of the account. Replace it instead.

To rotate a key without an interruption, create a second key, update every application that uses the
old key, then remove the old key.

If a key shows **Rotation incomplete. Contact support.**, do not change any key before you contact
support.

:::caution

The `zcp` CLI and the Terraform provider work with the legacy CMP only. The new console does not
support them. Manage keys in the console.

:::

### Use credentials with AWS CLI

`<ACCESS_KEY_ID>` represents your access key and `<SECRET_ACCESS_KEY>` its secret key. Replace these
values in the examples below.

Configure a named profile for your ZSoftly object storage:

```bash
aws configure --profile zsoftly
# AWS Access Key ID: <ACCESS_KEY_ID>
# AWS Secret Access Key: <SECRET_ACCESS_KEY>
# Default region name: (leave blank)
# Default output format: json
```

Then pass the endpoint when running commands:

```bash
# YUL (Montreal)
aws s3 ls --profile zsoftly --endpoint-url https://objects.yul.zcp.zsoftly.ca

# YOW (Ottawa)
aws s3 ls --profile zsoftly --endpoint-url https://objects.yow.zcp.zsoftly.ca
```

### Use credentials with environment variables

```bash
export AWS_ACCESS_KEY_ID="<ACCESS_KEY_ID>"
export AWS_SECRET_ACCESS_KEY="<SECRET_ACCESS_KEY>"

# Set the endpoint for your region
export AWS_ENDPOINT_URL="https://objects.yul.zcp.zsoftly.ca"
```

See also: [Create Bucket](/public-cloud/storage/object-storage/create-bucket),
[S3 Usage](/public-cloud/storage/object-storage/s3-usage/)
