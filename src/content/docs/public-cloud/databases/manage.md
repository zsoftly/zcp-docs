---
title: Monitor and Manage a Database
description:
  Check status, metrics, activity and cost of a managed database, stop or start it and turn on
  deletion protection.
sidebar_position: 6
---

Each database has its own page. To open it:

1. Select the account and region in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Databases**.
3. Search by name or ID, or filter by **Status**, then open the database.

## Database Tabs

| Tab                 | What it shows                                                                  |
| ------------------- | ------------------------------------------------------------------------------ |
| **Overview**        | Status, engine and version, plan, storage, nodes, region, endpoint and ID.     |
| **Connection**      | Connection details, the CA certificate and the password.                       |
| **Metrics**         | CPU, memory, storage and other metrics. Shown only where the region offers it. |
| **Backups**         | The database's backups. Shown only where the region offers backups.            |
| **Configuration**   | Plan, storage, access, deletion protection and backup settings.                |
| **Usage & pricing** | The cost of this database by month.                                            |
| **Activity**        | What was done to this database, and by whom.                                   |

## Statuses

| Status                    | Meaning                                                         |
| ------------------------- | --------------------------------------------------------------- |
| **Creating**              | The database is being created.                                  |
| **Available**             | The database is ready for connections and changes.              |
| **Updating**              | A change is being applied.                                      |
| **Backing up**            | A backup is running. The database stays available.              |
| **Restoring**             | A backup is being restored into this new database.              |
| **Stopping**, **Stopped** | The database is stopping or stopped. It accepts no connections. |
| **Starting**              | The database is starting.                                       |
| **Deleting**              | The database is being deleted.                                  |
| **Failed**                | Something went wrong. The page shows the reason.                |

Wait for **Available** before you make another change. While another operation runs, the console
refuses new changes.

## Stop and Start a Database

Stopping a database closes every connection. ZCP keeps its storage and still bills it. Instance-hour
charges stop.

1. On the **Overview** tab, under **Actions**, select **Stop**.
2. Select **Stop now**.

To start it again, select **Start** on the **Overview** tab. Start a stopped database before you
change its plan, storage or access settings.

If the account is suspended, ZCP stops its databases. ZCP deletes nothing. The databases start again
when the account is approved.

## Turn On Deletion Protection

While deletion protection is on, nobody can delete the database. Only an account owner can change
it.

1. Open the **Configuration** tab.
2. Select **Deletion protection**.
3. Select **Save changes**.

To delete the database later, clear **Deletion protection** and save first.

## View Metrics

Metrics are available where the region offers them.

1. Open the **Metrics** tab, or open **Monitoring** under the engine and choose the database.
2. Under **Reporting range**, choose **24 hours**, **7 days**, **30 days** or **Custom**. Metrics
   are kept for 30 days, so a custom range must fall within the last 30 days.

The charts show **CPU**, **Memory**, **Storage used**, **Connections**, **Queries per second** and
**Reachable by monitoring**. They also show the last completed backup and the latest backup status.

## View Activity and Operations

- The database's **Activity** tab lists its changes, backups, restores, password reveals and
  rotations, with who made them and when.
- **Operations** under the engine lists the operations on the engine's databases, newest first.
  Select **Load more operations** to see older ones.

## View the Cost

1. Open the **Usage & pricing** tab.
2. Under **Month**, choose this month or one of the two before it.

The tab shows the cost for the month and one line per usage type: **Database instance** in hours,
**Database storage** and **Backup storage** in GB-hours. Amounts exclude taxes. Select **See this
cost in Cost Explorer** to compare it with your other services.
