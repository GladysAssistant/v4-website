---
id: plans
title: "Gladys Plus plans: Lite and Plus"
description: "Gladys Plus comes in two plans, Lite and Plus. See which features each one includes, and what Gladys does when a Plus feature is refused or the subscription is suspended."
sidebar_label: Plans (Lite and Plus)
---

Gladys Plus comes in two plans: **Lite** and **Plus**. Plus includes everything in Lite, and adds the features that need more resources on our side (backups, AI, cameras...). For the prices, which depend on your region, see the [Gladys Plus page](/plus/).

## What each plan includes

### Lite

- [End-to-end encrypted remote access](/docs/plus/intro).
- An email alert when your Gladys is offline.
- [Google Home](/docs/integrations/google-home) and Amazon Alexa.
- The [Open API](/docs/plus/open-api).
- The [MCP server](/docs/integrations/mcp).
- Accounts for the whole family: [invite the people of your home](/docs/plus/account).

### Plus

Everything in Lite, plus:

- [Daily encrypted backups](/docs/plus/backups).
- Remote camera streaming.
- The [AI](/docs/integrations/openai) of Gladys Plus: the chat, the voice assistant and the weekly digest.
- Text-to-speech (voice of Gladys Plus) and speech-to-text.
- The Enedis integration (electricity consumption, France).

An AI or text-to-speech integration installed from the integrations catalog works locally: it does not need a Gladys Plus subscription.

## When a Plus feature is called

Every Plus feature goes through a check on the Gladys Plus side. There are two different refusals:

- **Your account is on the Lite plan**: the feature is simply not part of your plan. Gladys Plus refuses the request with a 403 error. Nothing is suspended, and your Lite features keep working. To get it, you need the Plus plan: see the [Gladys Plus page](/plus/).
- **Your Plus subscription is not active** (payment failed, subscription cancelled): Gladys Plus answers with a 402 error, "payment required". Accounts in a trial period are treated as active.

## What happens in Gladys when the subscription is suspended

When Gladys Plus answers 402 to a Plus feature, your instance marks the subscription as suspended, and remembers since when (the `GLADYS_GATEWAY_PAYMENT_REQUIRED_SINCE` system variable). From then on:

- Gladys refuses the Plus calls locally with a 402 error, without contacting Gladys Plus again. For example the chat voice input and the voice assistant widget show "Your Gladys Plus subscription is suspended: a payment is required. The voice assistant is paused until it is paid."
- The backups, the Enedis synchronization and the AI features are paused. Nothing is lost.
- A notice "Gladys Plus suspended" is displayed, with the buttons "Update my payment method" and "Check the subscription". The administrators of your Gladys also receive a message.

The lock is lifted automatically: your instance checks again once a day, and you can click on "Check again" (or "Check the subscription") yourself. Once the payment is received, it can take a few minutes before it is taken into account. When the subscription is active again, the administrators are notified and everything resumes.

To fix a payment problem, see [Account and subscription](/docs/plus/account).
