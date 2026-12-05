---
id: backups
title: "Gladys Plus backups"
description: "How Gladys Plus backups work: daily encrypted backups, what they contain, the backup key, health alerts, how long they are kept, and how to restore one."
sidebar_label: Backups
---

With the **Plus** plan (see [Lite and Plus plans](/docs/plus/plans)), Gladys backs up your instance every day and stores the backup, encrypted, on Gladys Plus. If your disk dies or you replace your machine, you restore it in a few clicks.

## When backups run

- Gladys creates **one backup per calendar day**, in your timezone. A check runs every night (it starts between 2 AM and 4 AM) and starts the backup after a random delay, so that all the instances don't upload at the same moment.
- The check also runs once in the daytime and a few minutes after each start-up: a day missed for any reason (power cut, no internet) is caught up.
- You can start a backup yourself: go to **Settings > Backups** and click on **"Backup now"**.

Backups only run if your instance is [connected to Gladys Plus](/docs/plus/connect-gladys-plus) and your subscription is active. When it is suspended, backups are paused until it is paid again, see [Lite and Plus plans](/docs/plus/plans).

## What a backup contains

- **The SQLite database**: users, houses and rooms, devices, scenes, dashboards, integration settings...
- **The sensor history**, exported from DuckDB as Parquet files (compressed with ZSTD).

Both are put in a single archive, which is **encrypted with your backup key** before leaving your Gladys. Gladys Plus only stores the encrypted file: it cannot read it.

What is not in the backup: files that live outside the Gladys database, such as your Node-RED flows or the Matterbridge data. See [Move Gladys to a new machine](/docs/installation/migrate) for the list.

## The backup key

Backups are encrypted with a key that you save in your Gladys: **Settings > Gladys Plus**, **"Backup Key"** section. Gladys Plus does not know this key. **Without it, a backup cannot be restored**: write it down somewhere outside of Gladys, in a password manager for example.

Disconnecting Gladys Plus from your instance erases the key from the instance: save it first.

## Backup health and alerts

If no backup succeeds, **Settings > Backups** shows the message **"Your backups are failing"**, with the date of the last successful backup and the last error.

- Gladys retries every night, and a few minutes after each start-up.
- The administrators are warned in the Gladys chat from the **second failed night**, then once a week while it keeps failing.
- Once they were warned, they are told as soon as a backup succeeds again.

More details are in the **"Tasks"** tab of the settings.

## How long backups are kept

Gladys Plus does not keep every backup forever: the **3 most recent backups** are always kept, then it keeps one backup per month for the last 6 months. Older ones are deleted.

## Maximum size

The encrypted backup has a maximum size: Gladys Plus refuses the upload of a file that is too large. The backup then fails and the [health alerts](#backup-health-and-alerts) apply.

## Restore a backup

In an instance connected to Gladys Plus, open **Settings > Backups**, then click on **"Restore backup"** on the backup you want and on **"Confirm"**. Gladys goes back to the state of this backup and restarts: everything changed since then is lost.

On a new installation, click on **"Gladys Plus backup restore"** on the welcome screen, log in with your Gladys Plus account, enter your backup key and choose a backup. The complete procedure is in [Move Gladys to a new machine](/docs/installation/migrate).

During a restore, Gladys replaces the SQLite database, then rebuilds the sensor history from the Parquet files (the restore of this step was fixed in Gladys 5.3.7).

If the restore fails, check that the backup key is the one used when the backup was made: you can change it in **Settings > Gladys Plus**.
