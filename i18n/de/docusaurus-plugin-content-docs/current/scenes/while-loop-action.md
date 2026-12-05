---
id: while-loop-action
title: "Schleife: „Solange... wiederholen...“"
description: "Nutze die Schleifenaktion in einer Szene von Gladys Assistant, um eine Gruppe von Aktionen zu wiederholen, solange Bedingungen erfüllt sind, mit Sicherheitslimit."
sidebar_label: Schleife
---

Diese Aktion wiederholt eine Gruppe von Aktionen, solange ihre Bedingungen erfüllt sind. Sie ist nützlich, um zu warten, bis ein Wert einen Schwellenwert erreicht, oder um eine Benachrichtigung zu wiederholen, bis sich etwas ändert. Sie ist seit Gladys 4.86 verfügbar.

Du findest sie in der Aktionsauswahl in der Kategorie „Bedingungen“ unter dem Namen „Schleife: Solange... wiederholen...“.

## Die Blöcke

- **Maximale Anzahl an Iterationen (Sicherheitslimit)**: wie oft die Aktionen höchstens wiederholt werden. Zwischen 1 und 10000. Bleibt das Feld leer, gilt der Standardwert 1000.
- **Bedingungen**: die Tests, die die Schleife am Laufen halten. Mit „Bedingung hinzufügen“ fügst du eine hinzu.
- **Wiederholen...**: die zu wiederholenden Aktionen. Der Block lässt sich einklappen; dann zeigt er die Anzahl seiner Aktionen.

## So läuft die Schleife

1. Gladys wertet die Bedingungen aus. Sind alle erfüllt, führt es die Aktionen des Blocks „Wiederholen...“ einmal aus. Ist eine nicht erfüllt, endet die Schleife normal und die Szene läuft mit der nächsten Aktion weiter.
2. Es geht zurück zu Schritt 1.

Die Bedingungen sind mit UND verknüpft und werden **vor jeder Iteration** neu ausgewertet. Anders als in anderen Blöcken werden sie nacheinander in der angezeigten Reihenfolge ausgewertet.

Deshalb kannst du eine Aktion „Gerätewert abrufen“ als eine der Bedingungen vor einem „Nur fortsetzen, wenn“ hinzufügen: Der Wert wird bei jeder Iteration aktualisiert, statt einen einmal vor der Schleife gelesenen Wert zu vergleichen. Die übrigen möglichen Bedingungen sind dieselben wie bei [Wenn... dann... sonst...](/de/docs/scenes/if-then-else-action).

## Sicherheitslimit

Ist die maximale Anzahl an Iterationen erreicht, endet nur die Schleife: Die folgenden Aktionen der Szene werden trotzdem ausgeführt. Auch wenn die Aktionen der Schleife sofort fertig sind, lässt Gladys mindestens 100 Millisekunden zwischen zwei Iterationen.

## Beispiel: heizen, bis der Raum warm genug ist

1. Füge eine Aktion „Schalter einschalten“ für die Heizung hinzu.
2. Füge eine Aktion „Schleife: Solange... wiederholen...“ hinzu.
3. Füge unter „Bedingungen“ eine Aktion „Gerätewert abrufen“ für den Temperatursensor des Raums hinzu, dann ein „Nur fortsetzen, wenn“, das prüft, ob die Variable „Letzter Gerätewert“ unter 20 °C liegt.
4. Füge unter „Wiederholen...“ eine Aktion „Warten“ von 1 Minute hinzu.
5. Füge nach der Schleife eine Aktion „Schalter ausschalten“ für die Heizung hinzu.

Die Heizung bleibt an, bis der Raum 20 °C erreicht oder die Schleife 1000 Mal gelaufen ist.

Siehe [Szenenvariablen](/de/docs/scenes/variables) und [mathematische Funktionen](/de/docs/scenes/math-functions), um Werte in den Bedingungen zu verwenden.

## Grenzen

- Ohne Bedingung stoppt die Szene mit einem Fehler: Die Schleife läuft nicht.
- Eine Schleife ohne Aktion in „Wiederholen...“ stoppt die Szene ebenfalls mit einem Fehler.
- Gladys führt die Iterationen nicht parallel aus: Eine Iteration muss beendet sein, bevor die Bedingungen erneut ausgewertet werden. Eine Aktion „Warten“ in der Schleife gibt den Takt vor.
