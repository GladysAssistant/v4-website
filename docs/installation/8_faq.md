---
id: faq
title: FAQ
description: "Frequently asked questions about Gladys Assistant: how to update Gladys, who uses Gladys, and how to contribute to the open-source project."
sidebar_label: FAQ
---

### How to update Gladys?

If you installed Gladys with [Gladys Assistant OS](/docs/installation/mini-pc/), you have nothing to do: Gladys updates itself automatically.

If you installed Gladys yourself with Docker, we recommend using [Watchtower](https://github.com/nicholas-fedor/watchtower), a Docker container which runs in parallel to Gladys. It checks regularly for new Gladys releases and updates the container automatically. See the [Docker installation guide](/docs/installation/docker#auto-upgrade-gladys-with-watchtower) for the exact command to run.

### Where are the Gladys logs?

You can download them in one click from **Settings > System > Download logs**, without the command line. See [how to download Gladys logs](/docs/installation/logs).

### Something does not work, where do I start?

See the [troubleshooting page](/docs/installation/troubleshooting): it covers the most common problems, from a mini-PC that does not start from the USB drive to a forgotten password, a failed update or a Zigbee dongle that is not detected.

### Who uses Gladys Assistant?

The current Gladys Assistant was born with version 4, released in [November 2020](/blog/lancement-gladys-assistant-4), and has been actively developed ever since, with a new release every few weeks. [Gladys Assistant 5](/blog/gladys-assistant-5) was released in August 2026.

Gladys Assistant is installed by all types of users:

- Complete novices, who want to automate their home with a simple, powerful product that also respects their privacy.
- Developers who find the fact they can code for their home improvement amazing. Many of them contribute to this open-source project!
- Professionals, who manage large fleets of sensors (Yes, we're talking about you [@Terdious](https://community.gladysassistant.com/u/terdious/summary) 😛)

### How to contribute to the project?

Gladys Assistant is fully open-source and available on [GitHub](https://github.com/GladysAssistant/gladys).

Any PR is welcome 🙂

If you want to contribute, head over to [the community](https://community.gladysassistant.com/) to talk about the features you want to develop. This will allow you to check in with the other developers and make sure nobody is already working on it. It will also be a good opportunity to discuss "specifications", before going into development!

### What is the philosophy of the project?

The goal of the project is to create a home automation software:

- **Privacy friendly**, the data is stored locally at the user's premises.
- **Easy to use**. User experience is our core focus. Gladys has been developed with attention to detail; each feature has been thought through before being developed. It is not the technical constraints that define our product choices, it is our product requirement that forces us to find technical solutions.
- **Design**. Gladys Assistant's beautiful interface is the signature touch of the project. We spend a lot of time making sure that stays that way.
- **Efficient**. Gladys must be able to take a certain load without compromising the fluidity of the interface.
- **Lightweight**. We want the software to have a minimal footprint on the user's system. We spend a lot of time analyzing the dependencies we use, in order to deliver a lightweight product.
- **Stable**. Gladys must remain stable in the long term. We want our users to use Gladys for years to come, with no downtime, with continuous updates and without any glitches.
- **Secure**: We put all the best practices in place in order to ensure Gladys is secure. We have automated processes in place that make sure no security regressions are introduced in each new version of Gladys.
