---
id: intro
title: Gladys Plus
description: "Discover Gladys Plus: encrypted remote access, daily backups, Open API, open-weight AI, MCP server and Google Home for your Gladys Assistant smart home."
sidebar_label: Intro
---

[Gladys Plus](/plus/) is an additionnal product developed & maintained by [Pierre-Gilles Leymarie](https://twitter.com/pierregillesl), founder of Gladys Assistant.

Gladys Plus is a paid product, entirely optional, that gives the user a few additional & interesting features:

Gladys Plus comes in two plans, **Lite** and **Plus**. Each feature below says which plan it belongs to, see [Lite and Plus plans](/docs/plus/plans) for the details.

- **End-to-End Encrypted remote access** (Lite): We all know that, when it comes to home automation, accessing the local setup from outside of the home network is complicated.

You either need to open your network to the outside of the internet, or you need to setup a VPN to your local network.

Both options are not perfect: the first one is insecure, because your local instance becomes available online and can be hacked and the VPN option is painful to setup, use and maintain.

We provide Gladys Plus, accessible at [plus.gladysassistant.com](https://plus.gladysassistant.com). It is an E2E encrypted tunnel that proxies the request to your home network without compromising your privacy. This is a result of the traffic being end-to-end encrypted.

- **Daily encrypted backups** (Plus): Losing your home automation data because of a disk failure or a misconfiguration is never fun.

We provide an encrypted backup service, fully automated, so you can restore your instance at any time, anywhere.

- **Outside world Open API** (Lite): Sometimes, we want to send API request to our home to send new sensors data, or Owntracks location data for example.

- **Open-weight AI models** (Plus): Talk to Gladys in natural language from the chat, Telegram, or the [voice assistant](/docs/dashboard/voice-assistant) dashboard widget. Powered by LLMs hosted by Scaleway in French data centers, with no fixed list of commands. Since Gladys 5.3, the assistant can also use another AI provider, without Gladys Plus. See the [AI integration documentation](/docs/integrations/openai).

- **MCP server** (Lite): Connect compatible AI agents (Claude Desktop, Perplexity, etc.) to your smart home. See the [MCP documentation](/docs/integrations/mcp).

- **Google Home integration** (Lite): Google Home is a unique integration. Google Home works exclusively in the cloud and we have very little control over this. Nonetheless, we are a Google-certified partner and offer a robust Google Home integration in Gladys Plus.

- **Amazon Alexa integration** (Lite): Like Google Home, Alexa works in the cloud. Gladys Plus lets you control your devices with Alexa. See the [Alexa documentation](/docs/integrations/alexa).

- **Remote camera streaming** (Plus): Watch your cameras live from outside of your home, through the encrypted tunnel. See the [camera documentation](/docs/integrations/camera).

- **Enedis integration** (Plus): Get your electricity consumption from your Linky meter, in France. See the [Enedis documentation](/docs/integrations/enedis).

- **Voice of Gladys** (Plus): Gladys Plus provides text-to-speech (the voice of announcements and voice assistant replies) and speech-to-text. A text-to-speech integration from the catalog can also generate the voice locally, without a subscription.

- **Email alert when Gladys is offline** (Lite): Gladys Plus emails the admins of your account when your Gladys stays unreachable for longer than the delay you choose (power cut, internet box down...), then again when it is back online.

- **Family accounts** (Lite): Invite the people of your home to your Gladys Plus account, so each of them can use Gladys remotely with their own login. See [Account and subscription](/docs/plus/account).

- **Weekly AI digest** (Plus): Every week, Gladys sends the administrators a summary of your home: comfort, energy, maintenance and tips. It is set up with the Artificial Intelligence integration. See the [AI integration documentation](/docs/integrations/openai).

- **Backup health** (Plus): If your backups fail, Gladys shows a warning in the backup settings and warns the administrators in the chat. See [Backups](/docs/plus/backups).
