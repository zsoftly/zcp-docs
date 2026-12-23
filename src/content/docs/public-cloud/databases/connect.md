---
title: Connect to a Database
description:
  Find the connection details, download the CA certificate and reveal or rotate the password of a
  managed database.
sidebar_position: 2
---

Connection details appear once the database is **Available**. A database that failed has no
connection details.

## Find the Connection Details

1. Select the account and region in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Databases**.
3. Open the database and select the **Connection** tab.

You can also open **Access** under the engine and choose the database under **Database**.

The **Connection details** section shows:

- **Host** and **Port**. Each database has its own port. Use it instead of 5432 or 3306.
- **Database**: the name of the default database.
- **User**: the database's administrator.
- **SSL mode**: the setting your client needs.
- **Connection string**: select the copy button next to it to copy it.

The password is never part of the connection string. Reveal it separately when you need it.

## Encryption and the CA Certificate

ZCP encrypts every connection. The **SSL mode** line tells you how your client checks the server:

- **verify-full** (PostgreSQL) or **VERIFY_IDENTITY** (MySQL): your client checks the database's
  certificate and the server name. Use it with the CA certificate.
- **verify-ca** (PostgreSQL) or **VERIFY_CA** (MySQL): your client checks the certificate against
  the CA certificate. Your client does not check the server name yet.
- **require** (PostgreSQL) or **REQUIRED** (MySQL): the connection is encrypted, but your client
  does not verify the server. Verification starts once the database's CA certificate is ready.

When the CA certificate is ready, the tab shows **Download the CA certificate**:

1. Select **Download the CA certificate**.
2. Save the file under the name the console shows, where your client can read it. The connection
   string expects that file name.

If the console shows **The certificate isn't ready yet**, try again in a few minutes.

## The Administrator User

The console creates one administrator user for each database.

- On PostgreSQL, it can create databases, roles and tables. It cannot run programs or read files on
  the server.
- On MySQL, it can create schemas, tables and routines. It cannot create users, run programs or read
  files on the server.

## Reveal the Password

Only the account owner can reveal the password, after a multifactor sign-in within the last five
minutes.

1. On the **Connection** tab, select **Reveal password**.
2. If the console asks for a recent sign-in, select **Sign in again**, complete the sign-in with
   your second factor, then select **Reveal password** again.
3. Select **Copy the password**, then store it in a secret manager.
4. Select **Hide** when you are done.

The console shows the password once and never stores it. It hides the password after 60 seconds or
when you leave the tab. You can reveal database passwords up to 10 times an hour across all your
accounts.

:::caution

Do not put the password in source code, tickets or chat.

:::

## Rotate the Password

Password rotation is available where the regional catalogue offers it for the engine. **Versions &
plans** shows it as **Password rotation**. Only the account owner can rotate a managed database's
password, after a recent multifactor sign-in. Custom roles cannot rotate it. The database must be
**Available**.

1. On the **Connection** tab, select **Rotate password**.
2. Read the warning. Applications that use the current password lose access until they use the new
   one.
3. Select **Rotate now**.

The database shows **Updating** while the rotation runs. Once it is **Available** again, select
**Reveal password** to copy the new password. If you reveal the password during the rotation, the
console warns that you see the previous password, which may stop working.

## Troubleshooting

- **Connection details appear once the database is available.** Wait for the status to change to
  **Available**, then select **Try again**.
- **This needs a recent sign-in with your second factor.** Select **Sign in again**, then retry.
- **Only an owner of this account can do this.** Ask an account owner to reveal or rotate the
  password.
- Your client cannot connect: check that its address, network or cluster is allowed. See
  [Control network access](/public-cloud/databases/network-access).
