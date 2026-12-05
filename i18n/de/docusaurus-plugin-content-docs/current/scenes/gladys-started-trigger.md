---
id: gladys-started-trigger
title: Auslöser „Gladys startet“
description: "Starte eine Gladys-Assistant-Szene bei jedem Start oder Neustart von Gladys, sobald alle Integrationen bereit sind: Zustand wiederherstellen, benachrichtigen, Routine starten."
sidebar_label: Gladys startet
---

Der Auslöser „Gladys startet“ startet eine Szene bei jedem Start oder Neustart von Gladys: nach einem Update, einem Neustart des Rechners oder einem Neustart des Gladys-Containers.

Du findest ihn in der Kategorie „Erweitert“ der Auslöser-Auswahl. Er hat keine Einstellungen.

## Wann läuft die Szene?

Die Szene läuft, sobald alle Integrationen gestartet sind. Die Integrationen, die deine Szene nutzt (Zigbee2MQTT, MQTT, Nachrichtendienste …), sind also bereit, wenn die erste Aktion ausgeführt wird.

## Beispiele

- Dir bei jedem Neustart von Gladys eine Nachricht schicken, um nach einem Stromausfall von einem unerwarteten Neustart zu erfahren. Siehe [Nachricht senden](/de/docs/scenes/send-a-message-action).
- Einige Geräte nach einem Neustart in einen bekannten Zustand zurückversetzen.
- Einen externen Dienst mit einer [HTTP-Anfrage](/de/docs/scenes/http-request) aufrufen.

:::note
Die Szene muss aktiviert sein, damit sie läuft. Wie jede Szene kann sie auch mit anderen Auslösern kombiniert werden.
:::
