---
title: Resize Plan
sidebar_position: 2
---

## Change the Instance Type

Resizing changes the vCPU and memory of an instance. It does not change the root disk or its price.
The instance must be stopped.

1. Open the instance and click **Stop**.
2. Click **Actions**, then **Resize**. This opens the **Settings** tab.
3. Click **Resize instance**.
4. In **New compute offering**, choose the plan.
5. Click **Review resize** and check the current and new offering.
6. Click **Resize this instance**.
7. Click **Start**.

Compute charges and quotas follow the new plan. Custom CPU and memory sizes are not offered.

:::note

A stopped instance can move to another plan. The root disk never shrinks.

:::

## Grow the Root Disk

Before you start, check that the volume is Ready.

1. Go to **Storage → Block storage → Volumes** and open the root disk of the instance.
2. Click **Actions**, then **Resize**.
3. In **New size (GiB)**, enter a whole number larger than the current size.
4. Click **Review resize** and check the current and new sizes.
5. Click **Resize this volume**.
6. Extend the file system from inside the instance. The console grows the disk only.

You cannot shrink a root disk.
