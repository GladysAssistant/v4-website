---
id: link
title: "Link-Widget"
description: "Füge dem Gladys-Assistant-Dashboard ein Link-Widget hinzu, um Zigbee2MQTT, Tasmota, deinen Router, dein NAS oder eine Kamera mit einem Klick zu öffnen, mit Titel und Symbol."
sidebar_label: Link
---

Das Widget „Link“ ist eine Schaltfläche auf deinem Dashboard, die eine Webadresse in einem neuen Tab öffnet: die Oberfläche von Zigbee2MQTT, einer Tasmota-Steckdose, deines Routers, deines NAS, einer Kamera...

![Das Link-Widget auf dem Dashboard](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/03.jpg)

Es zeigt ein Symbol, den Titel und einen kleinen Pfeil, der anzeigt, dass der Link außerhalb von Gladys geöffnet wird. Ohne Titel wird die Adresse selbst angezeigt. Das Widget gibt es seit Gladys 4.78.

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Link“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)).

![Die Konfiguration des Link-Widgets](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/02.png)

Der Editor bietet:

| Option | Was sie bewirkt |
| --- | --- |
| „Titel“ | Der Text des Widgets („z. B. Tasmota - Steckdose Wohnzimmer“). Leer: Stattdessen wird die Adresse angezeigt. |
| „URL“ | Die zu öffnende Adresse („http://192.168.1.50“). |
| „Symbol“ | Eines von acht Symbolen: „Link“ (Standard), „Webseite“, „Server“, „Speicher (NAS)“, „WLAN-Netzwerk“, „Weboberfläche“, „Verbundenes Gerät“ oder „Zuhause“. |

Klicke auf „Sichern“, wenn du fertig bist.

## Einschränkungen

- Ohne Adresse zeigt das Widget „Keine URL konfiguriert.“
- Der Link öffnet sich in einem neuen Tab deines Browsers, der die Adresse erreichen können muss. Eine Adresse deines lokalen Netzwerks (`192.168.x.x`) öffnet sich aus deinem Heimnetz, aber nicht von außerhalb ohne VPN, auch wenn du Gladys über Gladys Plus nutzt.
- Das Widget prüft nicht, ob die Adresse antwortet.
