---
id: account
title: "Gladys Plus account: users and subscription"
description: "Manage your Gladys Plus account: invite family members, give admin rights, remove a user, reset someone's 2FA, and manage your subscription, invoices and payment method."
sidebar_label: Account and subscription
---

A Gladys Plus account is shared by the people of a home. It has one or more **users**, and one **subscription** (see [Lite and Plus plans](/docs/plus/plans)). The price is per home, not per person: inviting the people of your home costs nothing more.

Each user has a role on Gladys Plus:

- **Gladys Plus administrator**: can invite and remove people, reset someone's two-factor authentication and manage the subscription.
- **Gladys Plus user**: can use Gladys remotely, nothing more.

This role is independent from the role the person has in your local Gladys. The person who created the account is an administrator.

## Users

### Invite someone

Only a Gladys Plus administrator can invite. The easiest way is from your local Gladys, because the person is attached to a Gladys user right away:

1. Open your Gladys, then **Settings > Users**.
2. On the card of the Gladys user to invite, in the **"Remote access · Gladys Plus"** section, click on **"Invite to Gladys Plus"**.
3. Enter the email address, choose the **"Role on Gladys Plus"** (administrator or user) and click on **"Send invitation"**.

The person receives an email with a link to create their Gladys Plus account. This account is linked to the Gladys user automatically. The person must create their account from this link: signing up on the [Gladys Plus page](/plus/) instead would create a separate account, with its own subscription.

Once the person has created their account, an administrator of your Gladys must **authorize** their encryption keys, at home: in **Settings > Users**, check that the key fingerprints match the ones displayed on the person's Gladys Plus page, then turn on the **"Authorized"** switch. Until then, the person cannot control your Gladys remotely.

A pending invitation can be cancelled with **"Cancel invitation"**: the link the person received stops working. An email address cannot be invited twice, nor if it already belongs to the account.

### Remove a user

An administrator removes a person from the account with **"Remove from Gladys Plus"** on their card, then **"Confirm"**. The person loses their remote access and leaves the Gladys Plus account. Their Gladys user and its data stay in your Gladys.

When someone is removed, Gladys Plus also:

- disconnects all their logged-in devices;
- revokes their Open API keys;
- generates a new key for the billing links (the links to the subscription portal they received stop working).

You cannot remove yourself from the account.

### Reset someone's two-factor authentication

If a person lost their authenticator app and their recovery codes, another administrator can reset their two-factor authentication, with their own 2FA code. An administrator cannot reset their own. See [Have another admin reset your 2FA](/docs/plus/two-factor-authentication#reset-by-another-admin).

## Subscription

The subscription is managed by the administrators of the account. Billing is handled by Stripe: Gladys never sees your card number.

### Manage it in Stripe

Open **Settings > Billing**, then click on **"Edit subscription in Stripe"**. It opens the Stripe customer portal of your account, to manage your subscription and your invoices. Only the administrators of the account get access to it.

If a payment fails, your subscription is suspended: see [Lite and Plus plans](/docs/plus/plans) for what Gladys does, and update your payment method here.

### Cancel and subscribe again

An administrator can cancel the subscription. The cancellation applies at once: the account is then marked as cancelled, and the Plus features stop working. An administrator can subscribe again later from the same account: it starts a new monthly subscription, you do not lose your users.

### Switch to the yearly plan

An administrator of a **Plus** account on a monthly subscription can switch to the yearly plan. The payment is prorated, based on your current month. The switch is not available on a Lite subscription. The prices are on the [Gladys Plus page](/plus/).

### Invoices

Gladys Plus keeps the list of your successful payments, with a link to view each invoice and its PDF.