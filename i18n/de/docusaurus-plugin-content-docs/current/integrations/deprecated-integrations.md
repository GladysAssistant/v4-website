---
id: deprecated-integrations
title: "Veraltete Integrationen und Migration deiner Geräte"
description: "Einige native Gladys-Assistant-Integrationen werden durch Community-Integrationen ersetzt und Anfang 2027 entfernt. Welche, und wie du Geräte, Verlauf und Szenen migrierst."
sidebar_label: Veraltete Integrationen
keywords:
  - Gladys veraltete Integration
  - Geräte migrieren
  - Migration Tuya Philips Hue Netatmo
---

Seit Gladys 5.3.7 sind einige **native Integrationen veraltet**. Sie werden nicht mehr weiterentwickelt und **Anfang 2027 aus Gladys entfernt**. Jede wird durch eine [Community-Integration](/de/docs/integrations/community-integrations/) ersetzt, die ihre Funktionen abdeckt und weiter verbessert wird.

## Was du in Gladys siehst

Auf der Seite einer veralteten Integration zeigt Gladys einen Hinweis „Veraltete Integration: Wechsle zur neuen Integration“ mit zwei Schaltflächen: „Neue Integration installieren“ und „Dokumentation der neuen Integration lesen“.

- **Deine bestehenden Geräte funktionieren weiter**, bis du sie migrierst.
- **Es kann kein neues Gerät mehr hinzugefügt werden**: Die Suchbildschirme zeigen „Keine neuen Geräte mehr hinzufügbar“ und verweisen auf den Ersatz. Füge deine neuen Geräte in der Integration hinzu, die sie ersetzt.
- Jedes bereits in der veralteten Integration erstellte Gerät hat eine Schaltfläche **„Migrieren“**. Sie überträgt den **Zustandsverlauf**, die **Szenen** und die **Dashboards**, die das Gerät verwenden, auf ein Gerät der neuen Integration und löscht danach das alte Gerät.

## Deine Geräte migrieren

1. Installiere die Ersatz-Integration (siehe Tabelle unten, oder klicke im Hinweis auf „Neue Integration installieren“) und konfiguriere sie.
2. Füge deine Geräte in der neuen Integration hinzu, wie in deren Dokumentation beschrieben. Das neue Gerät muss vor der Migration existieren: Findet Gladys kein Gerät einer anderen Integration, bittet dich der Migrationsbildschirm, es zuerst zu erstellen.
3. Geh zurück zur veralteten Integration, öffne die Liste ihrer Geräte und klicke bei einem Gerät auf „Migrieren“.
4. Wähle das „Zielgerät“. Jedes Gerät einer anderen Integration kommt infrage, außer dem Gerät selbst und den Geräten derselben Integration.
5. Prüfe die „Zuordnung der Funktionen“: Gladys schlägt für jede Funktion des alten Geräts eine Zuordnung vor, die du ändern oder auf „Nicht migrieren“ setzen kannst. Warnungen weisen darauf hin, wenn sich Typ oder Einheit zweier Funktionen unterscheiden (Werte werden ohne Umrechnung übernommen) oder wenn einer Funktion nichts zugeordnet ist (ihr Verlauf wird gelöscht, und die Szenen und Dashboards, die sie verwenden, werden nicht aktualisiert).
6. Klicke auf „Migrieren und altes Gerät löschen“. Gladys verschiebt den Verlauf, schreibt die Szenen und Dashboards um und löscht dann das alte Gerät. Eine Zusammenfassung zeigt, wie viele Zustände, Szenen und Dashboards verschoben wurden.

Gut zu wissen:

- Haben beide Geräte im selben Zeitraum Zustände aufgezeichnet, wird nur der Verlauf **vor dem ersten Zustand des Zielgeräts** verschoben, damit nichts doppelt gezählt wird.
- Das Zielgerät behält seinen Namen, seine Parameter und seinen Raum. Hat es keinen Raum, übernimmt es den des alten Geräts.
- Szenen, die eine Benachrichtigung oder Musik auf einem Lautsprecher abspielen, werden auf das Zielgerät umgelenkt: Prüfe, ob es Benachrichtigungen abspielen kann und denselben Musikanbieter verwendet.
- Nur ein Administrator kann ein Gerät migrieren.
- Die Migration erscheint unter `Einstellungen / Aufgaben` ([Hintergrundaufgaben](/de/docs/using-gladys/background-jobs/)). Schlägt sie fehl, wird das alte Gerät nicht gelöscht: Du kannst sie erneut starten, nur der Rest wird verschoben.

## Veraltete Integrationen und ihr Ersatz

| Veraltete Integration | Ersatz |
| --- | --- |
| Broadlink | [Broadlink](/de/docs/integrations/external/broadlink/) |
| CalDAV | [CalDAV](/de/docs/integrations/external/caldav/) |
| CallMeBot | [CallMeBot](/de/docs/integrations/external/callmebot/) |
| Free Mobile | [Free Mobile SMS](/de/docs/integrations/external/free-mobile-sms/) |
| Google Cast | [Google Cast](/de/docs/integrations/external/google-cast/) |
| MELCloud | [MELCloud](/de/docs/integrations/external/melcloud/) |
| Netatmo | [Netatmo](/de/docs/integrations/external/netatmo/) |
| Nextcloud Talk | [Nextcloud Talk](/de/docs/integrations/external/nextcloud-talk/) |
| Node-RED | [Node-RED](/de/docs/integrations/external/node-red/) |
| Nuki | [Nuki](/de/docs/integrations/external/nuki/) |
| OpenWeather | [OpenWeather](/de/docs/integrations/external/openweather/) |
| Philips Hue | [Philips Hue](/de/docs/integrations/external/philips-hue/) |
| Sonoff / eWeLink | [Sonoff / eWeLink](/de/docs/integrations/external/sonoff-ewelink/) |
| Sonos | [Sonos](/de/docs/integrations/external/sonos/) |
| Tasmota | [Tasmota](/de/docs/integrations/external/tasmota/) |
| Telegram | [Telegram](/de/docs/integrations/external/telegram/) |
| TP-Link | [TP-Link Kasa](/de/docs/integrations/external/tp-link-kasa/) |
| Tuya | [Tuya](/de/docs/integrations/external/tuya/) |
| Xiaomi | Kein Ersatz: Koppel deine Sensoren mit [Zigbee2MQTT](/de/docs/integrations/zigbee2mqtt/) oder nutze [Matter](/de/docs/integrations/matter/) für kompatible Produkte |
| Z-Wave JS UI | [Z-Wave JS UI](/de/docs/integrations/external/z-wave-js-ui/) |

Node-RED, CalDAV, CallMeBot, OpenWeather, Telegram, Nextcloud Talk und Free Mobile haben keine Geräte zu migrieren: Installiere den Ersatz und konfiguriere ihn, dann nutze die native Integration nicht mehr.

- **Telegram**: Das Deaktivieren der nativen Integration stoppt den Telegram-Bot und trennt alle Benutzer von ihrem Telegram-Konto. Tu das, bevor du die neue Integration installierst.
- **Free Mobile**: In deinen Szenen verwendet die Aktion „SMS senden“ weiterhin die native Integration. Ersetze sie durch eine Aktion „Nachricht senden“, die den Free-Mobile-SMS-Kanal und den Gladys-Benutzer anspricht, dessen Konto konfiguriert ist.

:::note

AirPlay ist nicht veraltet: Es bleibt eine native Integration.

:::
