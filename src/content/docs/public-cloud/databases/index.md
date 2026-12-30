---
title: Managed Databases
description:
  Run PostgreSQL and MySQL databases that ZCP operates for you, from the ZSoftly Cloud console.
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) and the
Console's **Versions & plans** for the selected region. PostgreSQL and MySQL can have different
plan, backup and recovery options.

Managed Databases runs PostgreSQL and MySQL databases for you. ZCP applies minor updates and
encrypts connections. You choose the engine, the plan, the storage and who may connect. You manage
everything from the console at `https://console.zcp.zsoftly.ca`.

## Where to Find It

1. Select the account and region in the console header.
2. In the sidebar, open **Databases**.

The **Databases** section has three entries:

- **Overview**: compares the engines and counts your databases by status. The **Products** tab shows
  each engine with its versions and starting price. The **Compare** tab compares the engines in this
  region.
- **PostgreSQL** and **MySQL**: each engine has the same pages.

| Page                  | What it shows                                                                  |
| --------------------- | ------------------------------------------------------------------------------ |
| **Dashboard**         | The engine's databases by status, the quota in this region, recent operations. |
| **Databases**         | The list of the engine's databases. Open a database here to manage it.         |
| **Access**            | Connection details, the password and who may connect.                          |
| **Scaling**           | The plan and the storage of a database.                                        |
| **Backups & restore** | Backups of a database, and restores into a new database.                       |
| **Monitoring**        | CPU, memory and storage metrics. Shown only where the region offers metrics.   |
| **Operations**        | What was done to the engine's databases, newest first.                         |
| **Versions & plans**  | The versions, plans, prices and features this region offers.                   |

## What the Region Offers

The regional catalogue shows the available engines, versions, plans and storage. It also shows which
features the region offers, such as storage growth, backups, address ranges and password rotation.
Open **Versions & plans** under an engine to see them. If Managed Databases is not offered in the
selected region, the console says so and asks you to choose another region in the header.

## Before You Start

- Your account needs approval for paid services. Until then, the console shows **The account is
  waiting for approval**.
- Sign in as an account owner, or with a role that has permission to manage databases. Other members
  can view databases, connection details, metrics, backups, activity and usage.
- Manage databases in the console. A personal API token cannot read or change databases, and the CLI
  and Terraform cannot manage them.

## Quotas

Quotas apply per account and per region. Each region has its own limit on the number of databases
and on the total storage. Every engine in a region shares the same quota. A stopped database still
counts.

The **Dashboard** page of each engine shows the quota in use for the selected region. When the
account is close to its quota, select **Ask for more quota**.

## Billing

The console shows the price before you confirm a create or a change. Prices exclude taxes. Each
database bills as:

- **Database instance**: node-hours while the database runs. A stopped database bills no instance
  hours.
- **Database storage**: the allocated storage, including while the database is stopped.
- **Backup storage**: a database you delete with a final backup bills its storage as backup storage
  until the date the console shows.

ZCP invoices usage monthly in arrears. Your account credit pays invoices first. You pay any
remainder by bank transfer. ZCP never charges the card on file for invoices.

To see the cost of one database, open it and select the **Usage & pricing** tab.

## Next Steps

- [Create a database](/public-cloud/databases/create-database)
- [Connect to a database](/public-cloud/databases/connect)
- [Control network access](/public-cloud/databases/network-access)
- [Change the plan and storage](/public-cloud/databases/scale)
- [Back up and restore](/public-cloud/databases/backups-restore)
- [Monitor and manage a database](/public-cloud/databases/manage)
- [Delete a database](/public-cloud/databases/delete-database)
