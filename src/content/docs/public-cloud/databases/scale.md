---
title: Change the Plan and Storage
description:
  Move a managed database to another plan or grow its storage in the ZSoftly Cloud console.
sidebar_position: 4
---

A bigger plan gives more CPU and memory. Where the region allows it, storage can grow. Storage never
shrinks.

## Before You Start

- Sign in as an account owner, or with a role that has permission to change databases.
- The account must be eligible for service changes.
- The database must be **Available**. Start a stopped database first. You can only delete a failed
  database.
- To grow storage, check that the regional catalogue offers it. **Versions & plans** shows it as
  **Storage resize**.

:::caution

You cannot undo a storage increase.

:::

## Change the Plan or Grow Storage

1. Select the account and region that contain the database in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Scaling**.
3. Under **Database**, choose the database.
4. Under **Plan and storage**, make the change:
   - To change the plan, choose another plan under **Plan**. Each plan shows its vCPU, memory and
     monthly price.
   - To grow storage, enter a larger whole number of GB under **Storage (GB)**. The hint shows the
     current size, the step size and the plan's largest size.
5. Review the estimate. When you grow storage, the console shows the estimated monthly cost for the
   plan and the new storage, for 720 hours.
6. Select **Save changes**.
7. Wait for the database to return to **Available** before you make another change. Refresh the page
   to confirm the new plan or size.

You can change the plan and grow storage in one save only when the final size fits the selected
plan. You can keep the current size when you change plans.

You can make the same change on the database's **Configuration** tab.

## What to Expect

- Changing the plan restarts the database for about a minute. A database with one node is briefly
  unavailable.
- The database shows **Updating** while the change runs.
- The console checks the extra storage against the account's remaining storage quota in the region.
- ZCP bills the new plan or size from the time the change succeeds.

Growing storage changes only the database's allocated disk size. It does not create or delete a
backup, change access rules or remove the database.

## Troubleshooting

- **Storage size can't be changed in this region.** Keep the current size.
- **Storage can only grow.** Enter a size at least as large as today's.
- **This storage size is outside the plan's range.** Use a size and step the plan allows.
- **This plan is no longer offered in this region.** Choose another plan.
- **This would go over the account's database quota in this region.** Choose less storage, delete a
  database or ask for more quota on the engine's **Dashboard** page.
- **The database is busy with other work.** Wait until it is **Available**, then try again.
- **Someone changed this database first.** The form shows the latest values. Check them and save
  again.

If a save gave no clear result, do not send it again right away. Refresh the page first. If the plan
or size already changed, the console accepted the change.
