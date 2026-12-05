---
id: user-presence
title: "Widget Benutzeranwesenheit"
description: "Zeige im Gladys Assistant Dashboard, wer zu Hause ist und wer weg ist, und lege die Anwesenheit jedes Benutzers über Szenen mit beliebiger Quelle fest."
sidebar_label: Benutzeranwesenheit
---

Das Widget „Anwesenheit von Benutzern“ zeigt, welche Benutzer zu Hause sind und welche nicht.

![Benutzeranwesenheit auf dem Dashboard](../../../../../static/img/docs/en/scenes/user-presence/dashboard-box.png)

Für jeden Benutzer zeigt das Widget den Avatar, den Vornamen und ein Badge:

- **zuhause** (grün): Der Benutzer ist zu Hause.
- **nicht zuhause (seit vor 2 Stunden)** (rot): Der Benutzer ist gegangen, und seit wann.
- **nie zuhause gesehen** (rot): Gladys hat diesen Benutzer noch nie zu Hause gesehen.

Die Badges aktualisieren sich live, sobald sich eine Anwesenheit ändert.

## Konfiguration

Öffne das Dashboard, wechsle in den Bearbeitungsmodus und füge das Widget „Anwesenheit von Benutzern“ hinzu. Der allgemeine Ablauf der Bearbeitung ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Das Widget hat eine einzige Option: die anzuzeigenden **Benutzer**. Wähle einen oder mehrere Benutzer in der Liste. Ohne Auswahl zeigt das Widget „Es sind keine Benutzer ausgewählt. Du kannst diese Box bearbeiten, um die anzuzeigenden Benutzer auszuwählen.“

Klicke auf „Speichern“, um zu übernehmen.

## Die Anwesenheit eines Benutzers festlegen

Gladys erkennt die Anwesenheit nicht von selbst: Die Anwesenheit eines Benutzers wird über Szenen festgelegt. Das geht auf zwei Arten:

- Manuell, indem du die Szene startest, wenn du das Haus verlässt oder nach Hause kommst (nützlich, aber vielleicht etwas umständlich – Automatisierung ist besser!).
- Oder du automatisierst die Anwesenheitserkennung: Das kann ein Taster am Eingang sein, eine Bewegungserkennung, wenn du allein wohnst, eine Tasker-App, die eine MQTT-Nachricht sendet, sobald du mit dem WLAN zu Hause verbunden bist, oder ein Nut-Tracker. Du hast die Wahl!

Wir haben Tutorials zur [Bluetooth-Erkennung](/de/docs/integrations/bluetooth/) und zum [Netzwerkscan](/de/docs/integrations/lan-manager/).

### Den Benutzer in einer Szene als „Zu Hause anwesend“ festlegen

Mit dieser Aktion teilst du Gladys mit: „Der Benutzer wurde zu Hause erkannt.“

Mit dieser Information kann Gladys:

- ein Ereignis „Nach Hause gekommen“ auslösen, wenn der Benutzer vorher als abwesend markiert war.
- nichts tun, wenn der Benutzer bereits zu Hause war.

Um das einzurichten, füge einer Szene die Aktion „Benutzer zu Hause gesehen“ hinzu und wähle dann den **Benutzer** und das **Haus**:

![Benutzer zu Hause gesehen](../../../../../static/img/docs/en/scenes/user-presence/user-seen-at-home.png)

### Den Benutzer in einer Szene als „Nicht zu Hause“ festlegen

Mit dieser Aktion teilst du Gladys mit: „Der Benutzer ist nicht in diesem Haus.“

Mit dieser Information kann Gladys:

- ein Ereignis „Haus verlassen“ auslösen, wenn der Benutzer vorher als zu Hause anwesend markiert war.
- nichts tun, wenn der Benutzer nicht als anwesend markiert war oder bereits als abwesend von **diesem** Haus markiert war.

Um das einzurichten, füge einer Szene die Aktion „Benutzer hat das Zuhause verlassen“ hinzu und wähle dann den **Benutzer** und das **Haus**:

![Benutzer hat das Haus verlassen](../../../../../static/img/docs/en/scenes/user-presence/user-left-home.png)

Die Aktion „Anwesenheit von Benutzern überprüfen“ übernimmt das für dich: Sie markiert einen Benutzer als „nicht zuhause“, wenn keines der ausgewählten Geräte in den letzten von dir gewählten Minuten zu Hause gesehen wurde.
