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

## Where is my data processed?

Open-weight models used by Gladys Plus are hosted by Scaleway in French data centers. Your requests are processed in Europe.

If you chose another AI provider, your conversations are sent to that provider and processed according to its own terms. With a model running on your own machine, the AI processes your requests at home, but a message sent through Telegram still goes through Telegram's servers.

Learn more on the [Gladys Plus page](/plus/) and in the [Gladys Plus documentation](/docs/plus/intro).
