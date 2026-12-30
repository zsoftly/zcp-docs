---
title: Create Bucket
sidebar_position: 1
---

Check the [region reference](/public-cloud/getting-started/regional-service-availability/) before
creating a bucket. The Console shows the classes and prices offered for your account in the selected
region. Changing the region selector does not move an existing bucket.

ZSoftly Public Cloud object storage is S3-compatible. Use it for files, backups, static assets, or
any unstructured data.

You create buckets directly. There is no storage instance or package to buy. Each bucket has its own
storage class and quota. You pay for what it stores at the price of that class. Object storage is
not part of the free plan.

## Create a Bucket

1. Select your region in the console header. The console creates the bucket in that region.
2. In the sidebar, under **Storage**, open **Object storage (S3)**, then **Buckets**.
3. Click **Create bucket**.
4. Enter a **Bucket name**. Use 3 to 63 lowercase letters, digits, dots and hyphens. Start and end
   with a letter or digit. Dots cannot follow each other or sit next to a hyphen. The name cannot
   look like an IP address or use a prefix or suffix that S3 reserves. The name must be unique on
   the storage endpoint and you cannot change it later.
5. Enter a **Quota (GiB)**, a whole number of at least 1. The default is 100. The storage refuses
   writes beyond the quota.
6. Choose a **Storage class**. The console lists the classes of your region (**Standard**,
   **Performance** and **Premium**) with their price per GB-month, or the reason a class is not
   offered. You cannot change the class later.
7. Under **Options**, select what you need. All are off by default.
   - **Keep previous versions of objects**.
   - **Object locking**: protects objects from deletion for a retention period. It turns versioning
     on.
8. Under **Access policy**, choose one option.
   - **Private** (default): only requests signed with your account's keys can read and write.
   - **Public**: anyone with an object's URL can read it. Writing still needs the keys.
9. Click **Create bucket**.

The console returns to the bucket list. A new bucket can show **Allocating** before it shows
**Ready**.

:::caution

You cannot turn off **Object locking** after you create the bucket. The console does not set
retention periods yet.

:::

If the page says **Object storage is not available in this region yet.**, choose another region or
try again later.

A bucket created in the old portal has a numeric suffix in its S3 name, such as `my-bucket-001024`.
Use the full name that the **Name** column shows.

## Connect to a Bucket

Open a bucket from the list. To work with objects or lifecycle rules in the console, enter an
**Access key** and **Secret key** at the top of the page, then click **Connect to S3**. Create a key
on the [Access keys page](/public-cloud/storage/object-storage/access-keys) if you do not have one.

The keys stay in the page's memory. Click **Disconnect from S3** or leave the page to clear them.

## Upload and Manage Objects

Open the **Objects** tab.

- **Browse**: select a folder to open it. Use the path above the list to go back up. Click **Load
  more** to list more objects. Select an object's name to see its key, size, content type, last
  change and ETag.
- **Upload**: drop files on the upload area, or click **Choose files**. Files go into the open
  folder one at a time. Large files upload in parts. You can cancel a running upload.
- **Replace**: when the folder already holds an object with the same name, the console asks you to
  choose **Replace** or **Skip**.
- **Download**: click **Download** on the object's row. The signed link works for 5 minutes.
- **Delete**: click **Delete** on the object's row, then confirm. You cannot undo this. With
  versioning on, earlier versions stay in the bucket and count toward its usage.

## Share an Object

To let anyone read an object, set the bucket's **Access** to **Public**. The object's URL is the
bucket **URL** from the **Access** tab, followed by `/` and the object's key. Anyone with the URL of
an object in a public bucket can read it.

:::caution

The new console does not offer these yet:

- A button to create an empty folder. Folders appear from object keys, such as `photos/cat.jpg`. Use
  an [S3 tool](/public-cloud/storage/object-storage/s3-usage/) to upload objects under a new folder.
- Share links with an expiry date.
- Automatic quota increases. Change the quota yourself on the **Settings** tab.

:::

## Change Bucket Settings

1. Open the bucket, then the **Settings** tab.
2. Change **Versioning**, **Quota (GiB)** or **Access**. Versioning stays on while object locking is
   on.
3. Click **Review changes**.
4. Check the summary, then click **Apply changes**.

## Set Lifecycle Rules

Lifecycle rules delete old objects and unfinished uploads for every object in the bucket. You need
to [connect to the bucket](#connect-to-a-bucket) first.

1. Open the **Settings** tab and find **Lifecycle rules**.
2. Fill in at least one of **Delete objects after (days)**, **Delete old versions after (days)** and
   **Cancel unfinished uploads after (days)**.
3. Click **Save rules**.

Rules run once a night, between midnight and 6 a.m. UTC. A saved or removed rule takes effect at the
next nightly run. To remove your rule, click **Remove rules**. If the bucket has rules set outside
the console, the console cannot show or edit them. Click **Replace them with a console rule** to
overwrite them.

## Delete a Bucket

You can delete only an empty bucket.

1. Delete the objects in the bucket. The console does not delete earlier versions, so remove those
   with an S3 tool.
2. Open the **Settings** tab and click **Delete bucket**.
3. Click **Delete this bucket** to confirm. You cannot undo this.

See also: [Access Keys](/public-cloud/storage/object-storage/access-keys),
[S3 Usage](/public-cloud/storage/object-storage/s3-usage/)

:::tip

This is ZSoftly Public Cloud's **managed, multi-tenant** object storage. Need a **dedicated,
single-tenant storage cluster with root access** you administer yourself? See
[ZSoftly Cloud Storage](/cloud-storage/overview).

:::
