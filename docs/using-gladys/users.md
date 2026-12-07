---
id: users
title: "Users and remote access"
description: "Manage the people who can sign in to Gladys: create users, choose administrator or user role, reset a password, and authorize remote access through Gladys Plus."
sidebar_label: Users
---

The **Users** page lists the people who can sign in to your Gladys, and, if you use [Gladys Plus](/docs/plus/intro), their remote access. Since Gladys 5.3.1, a single page covers both Gladys users and Gladys Plus users.

You find it in `Settings / Users`.

![The users in the settings, with Gladys Plus remote access](../../static/img/docs/en/using-gladys/users/users-settings.webp)

## Roles

Each user is either an **Administrator** or a **User**.

- An administrator has all rights on the instance.
- A user can edit their own dashboard, talk to Gladys, see their calendars and the map. They cannot create scenes, edit settings or change the configuration of an integration.

Only administrators can create, edit and delete users. You cannot change your own role: another administrator can do it for you.

## The list of users

Each user has a card with their name, their role, and "you" next to your own card. Use "Search users" to filter the list.

## Create a user

1. Click "New".
2. Fill in the form: first name, last name, email, language, birthdate, temperature and distance units, profile picture, and a password of at least 8 characters entered twice. Choose the "Role".
3. Click "Create user".

The email is only an identifier to sign in, and it is saved locally. Two users cannot share the same email or the same first name (the first name builds the user's selector, used in the API).

## Edit a user

Click "Edit" on a user's card. You can change the same information as at creation, and the "Role". To set a new password for a user who forgot theirs, use "Reset password" at the bottom of the form.

## Delete a user

Click "Delete", then "Confirm delete?". Deleting a user also deletes all data associated with them: dashboard, location, preferences. This cannot be undone.

## Remote access with Gladys Plus

When your instance is connected to Gladys Plus, each user's card also shows a "Remote access · Gladys Plus" block. To control Gladys from outside the home, a person needs a Gladys Plus account linked to their Gladys user (included in your subscription, at no extra cost per person), and an administrator must authorize their encryption keys, here, at home. Each Gladys Plus user has their own encryption keys: validating them locally protects your home against man-in-the-middle attacks. Nobody, not even the Gladys Plus servers, can grant access to your instance without this validation.

The statuses are:

- "No remote access": no Gladys Plus account, the user can only use Gladys from home.
- "Invitation sent": waiting for the person to create their account.
- "Waiting for your authorization": their account is ready. Compare "Encryption key fingerprints" with the ones displayed on their Gladys Plus page, then turn on the "Authorized" switch.
- "Authorized": they can control Gladys from anywhere through Gladys Plus.
- "Keys changed": their keys changed (for instance after a Gladys Plus password reset), so their access was revoked. Check the new fingerprints and authorize them again.

Actions available on a user's card:

- "Invite to Gladys Plus": send an invitation by email, and choose the role on Gladys Plus ("Gladys Plus administrator" or "Gladys Plus user", independent from the role on Gladys). The account is linked to this Gladys user automatically. "Cancel invitation" stops the invitation link from working.
- "Link": attach an existing Gladys Plus account that is not linked to a Gladys user yet. These accounts are listed in "Gladys Plus accounts not linked to a user".
- "Recovery codes": for a person who lost their two-factor app and their recovery codes, generate a new set of single-use recovery codes, displayed once. You confirm with your own Gladys password.
- "Reset two-factor authentication": the person signs in with their password and sets up a new authenticator app. You confirm with the code of your own authenticator app.
- "Remove from Gladys Plus": the person loses remote access and is removed from the Gladys Plus account. Their Gladys user and its data stay.

See [Two-factor authentication](/docs/plus/two-factor-authentication) and [Gladys Plus account](/docs/plus/account).

## Related pages

- [Profile](/docs/using-gladys/profile)
- [Sessions](/docs/using-gladys/sessions)
- [Connect Gladys Plus](/docs/plus/connect-gladys-plus)
