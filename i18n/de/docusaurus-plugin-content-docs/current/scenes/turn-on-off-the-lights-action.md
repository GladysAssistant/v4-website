---
id: turn-on-off-the-lights-action
title: Licht in einer Szene ein-/ausschalten
description: "Schalte deine Lichter in einer Szene von Gladys Assistant ein oder aus, um das Aufwachen, einen Kinomodus, das Verlassen des Hauses und vieles mehr zu automatisieren."
sidebar_label: Licht ein-/ausschalten
---

In der Hausautomation gehört das Steuern des Lichts oft zu den am häufigsten genutzten Aktionen.

- Mit Licht und Musik aufwachen?
- Alle Lichter ausschalten, wenn du das Haus verlässt?
- Das Licht einschalten, wenn du einen Raum betrittst?
- Ein Kinomodus, der das Licht im Wohnzimmer ausschaltet?

All das ist mit Gladys möglich. 😀

## Das Licht in einer Szene steuern

Wenn du in einer Szene Lichter einschalten möchtest, füge deiner Szene die Aktion „Licht einschalten“ hinzu und wähle die Lichter aus, die eingeschaltet werden sollen.

![Lichter einschalten](../../../../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-on.png)

Um Lichter in einer Szene auszuschalten, füge deiner Szene die Aktion „Licht ausschalten“ hinzu und wähle die Lichter aus, die ausgeschaltet werden sollen.

![Lichter ausschalten](../../../../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-off.png)

## Ein Licht umschalten

Die Aktion „Lichter umschalten“ kehrt den aktuellen Zustand der ausgewählten Lichter um: Ein eingeschaltetes Licht wird ausgeschaltet, ein ausgeschaltetes Licht wird eingeschaltet. Jedes Licht wird einzeln behandelt, bei einer Mischung aus ein- und ausgeschalteten Lichtern ist danach also jedes umgekehrt, nicht alle im selben Zustand.

Lässt sich ein Licht nicht schalten (nicht erreichbar, gelöscht), werden die anderen trotzdem umgeschaltet und die Szene läuft weiter.

## Ein Licht blinken lassen

Die Aktion „Lichter blinken lassen“ lässt Lichter blinken, um Aufmerksamkeit zu erregen, zum Beispiel wenn jemand klingelt oder ein Alarm ausgelöst wird.

- **Wähle die Lichter aus, die du zum Blinken bringen möchtest**: Es können Lampen und Steckdosen gewählt werden.
- **Dauer (in Sekunden)**: wie lange die Lichter blinken (im Feld ist 3 vorgegeben).
- **Modus**: „Langsam“ (das Licht wechselt jede Sekunde den Zustand), „Mittel“ (jede halbe Sekunde) oder „Schnell“ (fünfmal pro Sekunde). Standardmäßig ist „Langsam“ ausgewählt.

Nach dem Blinken kehrt jedes Licht in den Zustand zurück, den es vor der Aktion hatte. Die Szene wartet das Ende des Blinkens ab, bevor die nächste Aktion läuft: Die Dauer verzögert also auch den Rest der Szene.
