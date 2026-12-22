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

To grow the root disk, see [Block Storage](/public-cloud/compute/settings/block-storage). A root
disk cannot be shrunk.
