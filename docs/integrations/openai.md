---
id: openai
title: Using AI to control your connected home
sidebar_label: AI
description: "Control your Gladys smart home in natural language with open-weight AI models hosted in France (Scaleway). Talk via chat, Telegram, or the voice assistant widget. Included in Gladys Plus, or with the AI provider of your choice."
---

Gladys can control your smart home in natural language. There is no fixed list of commands: talk to Gladys like you would to a person, and the AI figures out what to do.

By default, this feature relies on **open-weight AI models** hosted on a **sovereign European cloud** (Scaleway, France) via [Gladys Plus](/plus/). AI inference stays in Europe, within infrastructure operated under GDPR. Since Gladys 5.3, you can also choose another AI provider, with or without Gladys Plus.

## Prerequisites

Gladys needs an AI provider. You have two options:

- **Gladys Plus** (default): the AI is included in the **Gladys Plus** subscription (Plus plan). It is enabled automatically as soon as your instance is connected to Gladys Plus. [Create your account](/plus/) if you haven't yet.
- **An "AI provider" integration** (since Gladys 5.3): install one from the [catalog of voice assistant and AI integrations](/docs/integrations/?category=assistants), for example [Claude](/docs/integrations/external/claude-ai/), [Mistral AI](/docs/integrations/external/mistral-ai/), [OpenAI](/docs/integrations/external/openai/), or a model running on your own machine with [LocalAI](/docs/integrations/external/local-ai/). Set it up on its integration page (the model, and an API key if the provider asks for one), then go to `Integrations / Artificial Intelligence` and select it under "Provider used for AI requests". The chat, the "Ask AI" action of scenes and the weekly home digest then go through this provider, **without a Gladys Plus subscription**.

:::warning
An AI provider receives every conversation with the assistant (messages, history, device states, chat images), and its answers drive actions in your home. If it is down, AI requests fail: they are never rerouted to Gladys Plus.
:::

Scene announcements on your speakers work the same way: under "Voice (text-to-speech provider)", keep Gladys Plus or choose a text-to-speech integration from the catalog. Depending on the integration, the voice is generated on your own machine (with [Piper](/docs/integrations/external/piper-wyoming/), for example) or by a cloud service, which then receives the text of your announcements.

You can talk to Gladys from:

- The **Chat** tab
- The [Telegram integration](/docs/integrations/external/telegram/)
- The [Voice assistant](/docs/dashboard/voice-assistant) dashboard widget (it requires Gladys Plus)

## How does it work?

Behind the scenes, Gladys uses large language models (LLMs) that understand natural language. You don't need to learn a fixed list of commands: describe what you want in your own words, and Gladys figures out what to do.

The LLM understands a wide range of requests: controlling devices, reading sensors, launching or creating scenes, analyzing camera images, asking for advice, and much more. The more devices you have in Gladys, the more Gladys can do for you.

## Examples

- "Turn on the kitchen light"
- "What's the temperature in the garden?"
- "Show me the living room camera"
- "Start Cinema Mode"
- "Create a scene that turns off all the lights at 11 p.m. every evening"
- "Who invented the light bulb?"

These are just examples to get you started. In practice, you can ask almost anything related to your home or everyday life. Feel free to experiment.

## In your scenes

The "Ask AI" action sends your question to the AI, with a camera image if you want, and Gladys replies to the user you choose. See [the "Ask AI" action](/docs/scenes/ask-ai-action).

Its "Send through" field decides where the answer goes:

- "All configured services" (the default): the answer stays in the Gladys conversation and is also sent to every messaging service of the user, Telegram for example;
- "Gladys conversation only" (since Gladys 5.1): the answer stays in Gladys and nowhere else. Handy if you install Telegram later and don't want your old scenes to start notifying your phone. It works even without any messaging service;
- a single messaging service.

## Weekly home digest

Every week, the AI writes a summary of your home and Gladys sends it to you: the temperature and humidity of the rooms, the energy consumed over the last seven days compared with the week before (with its cost if your energy contract is set up), low batteries, sensors that stopped reporting, the scenes run recently, and one or two tips.

In `Integrations / Artificial Intelligence`, the "Weekly home digest" card has a switch to turn it on or off, and the "Day" and "Time" it is sent. It is on by default, every Sunday at 18:00. "Send digest now" sends it straight away, to see what it looks like.

- The card appears once Gladys Plus is connected or an AI provider is selected, and only administrators see it. With Gladys Plus, the digest needs the Plus plan (see [the plans](/docs/plus/plans)).
- Every administrator receives the digest, in their own language. It arrives in the Gladys conversation and on the channel chosen in "System messages channel", in [the system settings](/docs/using-gladys/system-settings).

## AI quotas

With Gladys Plus, the AI requests of your account are limited, with one counter for text requests and one for images. The "AI quota usage" card of `Integrations / Artificial Intelligence` shows, for "Text requests to AI" and "AI image analysis in scenes", how many requests remain and when the counter resets.

When a quota is reached, AI requests are refused until the counter resets: the assistant replies "You have made too many requests this month to the Artificial Intelligence API!", and the weekly digest is skipped. With an AI provider integration, requests don't go through Gladys Plus: this quota doesn't apply, and the card is hidden.

## Where is my data processed?

Open-weight models used by Gladys Plus are hosted by Scaleway in French data centers. Your requests are processed in Europe.

If you chose another AI provider, your conversations are sent to that provider and processed according to its own terms. With a model running on your own machine, the AI processes your requests at home, but a message sent through Telegram still goes through Telegram's servers.

Learn more on the [Gladys Plus page](/plus/) and in the [Gladys Plus documentation](/docs/plus/intro).
