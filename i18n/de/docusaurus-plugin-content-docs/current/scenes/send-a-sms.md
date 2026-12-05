---
id: send-a-sms-action
title: Eine SMS senden
description: "Sende in einer Szene von Gladys Assistant eine SMS an dein Handy über den französischen Mobilfunkanbieter Free Mobile und füge Sensorwerte und Variablen in die Nachricht ein."
sidebar_label: SMS senden
---

:::warning Veraltete Aktion

Die Aktion „SMS senden“ ist veraltet. Sie nutzt die native Free-Mobile-Integration, die ebenfalls veraltet ist und Anfang 2027 aus Gladys entfernt wird. Im Szeneneditor zeigt die Aktion ein Badge „Veraltet“.

**Was du stattdessen verwenden kannst:**

1. Installiere die Community-Integration [Free Mobile SMS](/de/docs/integrations/external/free-mobile-sms).
2. Hinterlege in dieser Integration deine Free-Mobile-Zugangsdaten im Bereich „Mein Konto“ im Tab „Konfiguration“.
3. Ersetze in deinen Szenen die Aktion „SMS senden“ durch eine Aktion „Nachricht senden“, die den Kanal Free Mobile SMS und den Gladys-Benutzer anspricht, dessen Konto konfiguriert ist. Siehe [Eine Nachricht senden](/de/docs/scenes/send-a-message-action).

**Was mit bestehenden Szenen passiert:** Sie werden weder geändert noch gelöscht, und die Aktion bleibt in der Auswahl. Solange die native Free-Mobile-Integration vorhanden ist, sendet die Aktion die SMS weiterhin. Sobald die Integration entfernt ist, tut die Aktion nichts mehr: Die Szene läuft weiter und die folgenden Aktionen werden ausgeführt, aber es wird keine SMS gesendet. Ersetze die Aktion rechtzeitig.

:::

Mit dieser Aktion kannst du in einer Szene eine SMS an dein Handy senden – über den französischen Mobilfunkanbieter [Free Mobile](https://mobile.free.fr).

## Einfaches Beispiel

Eine SMS zu senden ist ganz einfach: Erstelle in einer Szene die Aktion „SMS senden“.

![SMS senden](../../../../../static/img/docs/en/scenes/send-a-sms-action/send-a-sms.png)

## Eine Variable in eine SMS einfügen

Angenommen, du möchtest dir eine Warnung schicken, wenn die Temperatur in deinem Zuhause zu niedrig ist.

Dabei möchtest du den aktuellen Temperaturwert in die Nachricht einfügen, damit du weißt, wie warm es gerade ist.

Füge dazu deiner Szene die Aktion „Letzten Zustand abrufen“ hinzu und wähle den Sensor aus, den du abfragen möchtest.

![Sensorwert abrufen](../../../../../static/img/docs/en/scenes/send-a-sms-action/get-device-value.jpg)

Weiter hinten in der Szene kannst du dann die Aktion „SMS senden“ hinzufügen. Tippe in der Nachricht `{{ ` und wähle die zuvor definierte Variable aus.

![Variable einfügen](../../../../../static/img/docs/en/scenes/send-a-sms-action/inject-variable-demo.png)

Wenn die Szene ausgeführt wird, solltest du den Wert in deiner Nachricht erhalten 🥳
