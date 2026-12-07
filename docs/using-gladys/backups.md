---
id: backups
title: "Backups page of your instance"
description: "The Backups page lists the encrypted Gladys Plus backups of your instance: start a backup now, restore one in a click, and see why your backups are failing."
sidebar_label: Backups
---

The **Backups** page of the settings is where you see the backups of your instance and restore one. Gladys backups are a [Gladys Plus](/docs/plus/intro) feature: this page is the instance side of it. For the plans, the retention and how backups are stored, see [Gladys Plus backups](/docs/plus/backups).

You find it in `Settings / Backups`. Only administrators can open it.

![The list of backups in the settings](../../static/img/docs/en/using-gladys/backups/backups-settings.webp)

## Before you start

- Gladys Plus must be configured on your instance (see [Connect Gladys Plus](/docs/plus/connect-gladys-plus)). Otherwise, the page tells you to configure it in the "Gladys Plus" tab.
- Backups must be included in your Gladys Plus plan. If not, the page asks you to upgrade to a higher plan.

## What Gladys backs up

Gladys creates an encrypted backup of your instance every 24 hours. Only you can decrypt backups, with the backup key set in the "Gladys Plus" tab of the settings. Keep this key safe: without the same key, a backup cannot be restored.

## The list of backups

The page lists each backup with its date and its size.

- "Backup now" starts a backup right away, without waiting for the next one.
- On a phone, each backup is a row: tap it to restore it.

## Restore a backup

1. Click "Restore backup" on the backup you want, then "Confirm". "Cancel" gives up.
2. Gladys restores it and restarts: "Restoring backup in progress..." then "Gladys Assistant is restarting..." are displayed. Gladys goes back to its state of the backup date, and everything changed since then is lost.

The restoration works on this installation, or on any new setup: install Gladys, connect it to the same Gladys Plus account, then restore. If the restoration fails, check that you use the same backup key as the one used during the backup, and set the right one in the "Gladys Plus" tab.

## When backups fail

If no backup has succeeded for a while, the page shows "Your backups are failing", with the date since when no backup has succeeded, the date of the last successful backup, and the last error. Gladys tries again every night and a few minutes after each start-up. Administrators are warned in the [chat](/docs/using-gladys/chat) from the second failed night, then once a week while it keeps failing, and are told as soon as a backup succeeds again. Details of each attempt are in [Background jobs](/docs/using-gladys/background-jobs).

## Related pages

- [Gladys Plus backups](/docs/plus/backups)
- [Connect Gladys Plus](/docs/plus/connect-gladys-plus)
- [System settings](/docs/using-gladys/system-settings)
