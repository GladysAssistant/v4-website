---
id: alarm-actions
title: Alarm-Aktionen in Szenen
description: "Setze den Alarmmodus eines Zuhauses aus einer Gladys-Assistant-Szene (eingeschaltet, ausgeschaltet, teilweise, Panik) und setze eine Szene nur fort, wenn der Alarm in einem bestimmten Modus ist."
sidebar_label: Alarm-Aktionen
---

Zwei Szenen-Aktionen arbeiten mit dem Alarm eines Zuhauses. Wie du den Alarm selbst einrichtest (Modi, Verzögerung vor dem Scharfschalten, Code, Widget), steht unter [Wie richtest du mit Gladys deine eigene Alarmanlage ein?](/de/docs/dashboard/alarm).

## Alarmmodus setzen auf

Diese Aktion setzt ein Zuhause in einen Alarmmodus. In der Aktionsauswahl findest du sie in der Kategorie „Zuhause & Sicherheit“ unter dem Namen „Alarmmodus setzen auf“.

**Felder** (beide Pflicht):

- **Zuhause**: das betroffene Zuhause.
- **Alarmmodus**: „Eingeschaltet“, „Ausgeschaltet“, „Teilweise eingeschaltet“ oder „Im Panikmodus“.

**Was passiert, wenn die Szene läuft:**

- Das Zuhause wechselt den Modus, wie wenn du die Taste des [Alarm-Widgets](/de/docs/dashboard/alarm) drückst. Die [Alarm-Auslöser](/de/docs/scenes/alarm-trigger) deiner anderen Szenen laufen entsprechend, und das Widget aktualisiert sich.
- Wird der Alarm von einer Szene scharf geschaltet, geschieht das sofort: Die „Verzögerung vor dem Scharfschalten“ des Zuhauses wird nicht angewendet. Der Auslöser „Der Alarm wird scharf geschaltet“ läuft trotzdem.
- Ist für das Zuhause ein Alarmcode festgelegt, werden die Tablets des Zuhauses beim Scharfschalten gesperrt.
- Befindet sich das Zuhause bereits im gewählten Modus, kann die Aktion fehlschlagen (zum Beispiel mit „House is already armed“). Füge bei Bedarf davor eine Bedingung „Wenn der Alarm im Modus ist“ ein.

Beispiel: eine Szene „Gute Nacht“, die das Zuhause auf „Teilweise eingeschaltet“ setzt, um das Äußere zu überwachen, während du schläfst.

## Wenn der Alarm im Modus ist

Diese Bedingung setzt die Szene nur fort, wenn der Alarm eines Zuhauses im gewählten Modus ist. Andernfalls stoppt die Szene bei dieser Aktion. In der Aktionsauswahl findest du sie in der Kategorie „Bedingungen“ unter dem Namen „Wenn der Alarm im Modus ist“.

**Felder** (beide Pflicht):

- **Zuhause**: das zu prüfende Zuhause.
- **Alarmmodus**: „Eingeschaltet“, „Ausgeschaltet“, „Teilweise eingeschaltet“ oder „Im Panikmodus“.

Beispiel: eine Szene, die vom Bewegungsmelder im Wohnzimmer ausgelöst wird, danach die Bedingung „Wenn der Alarm im Modus ist“ auf „Eingeschaltet“, dann eine Nachricht und ein Kamerabild an dich. Ohne die Bedingung würde die Szene auch laufen, wenn du zu Hause bist.

Die Bedingung lässt sich auch in einem [Wenn… Dann… Sonst](/de/docs/scenes/if-then-else-action)-Block verwenden, um je nach Modus etwas anderes zu tun.

## Grenzen

- Jede Aktion betrifft ein einzelnes Zuhause. Bei mehreren Zuhausen füge pro Zuhause eine Aktion hinzu.
- Keine der beiden Aktionen erzeugt eine [Variable](/de/docs/scenes/variables).
