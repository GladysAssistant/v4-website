---
id: set-variable-action
title: Eine Variable definieren
description: "Nutze die Aktion „Eine Variable definieren“ in einer Szene von Gladys Assistant, um einen Text oder berechneten Wert zu speichern und in den folgenden Aktionen zu verwenden."
sidebar_label: Eine Variable definieren
---

Diese Aktion definiert eine Variable, die du in den nächsten Aktionen der Szene wiederverwenden kannst. Sie ist nützlich, um einen Wert einmal zu berechnen und an mehreren Stellen zu nutzen oder um einem Wert einen lesbaren Namen zu geben. Sie ist seit Gladys 4.86 verfügbar.

Du findest sie in der Aktionsauswahl in der Kategorie „Erweitert“ unter dem Namen „Eine Variable definieren“.

## Felder

- **Name der Variable**: der Name, unter dem die Variable in der Variablenauswahl der nächsten Aktionen erscheint (zum Beispiel „Wartezeit“). Bleibt das Feld leer, heißt die Variable „Variable“.
- **Werttyp**: „Text“ oder „Berechnet“. Der Wechsel zwischen beiden löscht den Wert des anderen Typs.
  - **Text**: Der Wert ist ein Text. Er kann andere Variablen enthalten: Drücke `{{`, um eine einzufügen, die aus einer Aktion vor dieser oder vom Auslöser der Szene stammt. Ist der Text eine einfache Zahl (zum Beispiel `123`), wird sie als Zahl gespeichert und kann daher in „Nur fortsetzen, wenn“ mit anderen Zahlen verglichen werden.
  - **Berechnet**: Der Wert ist das Ergebnis einer Berechnung, zum Beispiel `2 * 3`. Du kannst Variablen einfügen und die [mathematischen Funktionen](/de/docs/scenes/math-functions) verwenden.

## Erzeugte Variable

Die Aktion erzeugt eine Variable mit dem von dir gewählten Namen. Verwende sie in den nächsten Aktionen der Szene wie jede andere Variable: siehe [Szenenvariablen](/de/docs/scenes/variables).

## Beispiel: eine einmal berechnete Wartezeit

Du möchtest 5 Minuten warten, bevor du ein Licht ausschaltest, und das in der Nachricht auf dein Smartphone angeben.

1. Füge eine Aktion „Eine Variable definieren“ mit dem Namen „Wartezeit“, dem Typ „Berechnet“ und dem Wert `5 * 60` (Sekunden) hinzu.
2. Füge eine Aktion „Warten“ mit berechneter Dauer hinzu und füge die Variable „Wartezeit“ ein.
3. Füge eine Aktion „Nachricht senden“ hinzu, deren Text die Variable „Wartezeit“ enthält.
4. Füge eine Aktion „Licht ausschalten“ hinzu.

Um die Verzögerung später zu ändern, passt du nur die erste Aktion an.

## Grenzen

- Ein „Berechnet“-Wert muss eine Zahl ergeben. Schlägt die Berechnung fehl oder ergibt sie keine Zahl, stoppt die Szene mit einem Fehler.
- Ein Text, der nicht ausgewertet werden kann, stoppt die Szene ebenfalls.
- Die Variable existiert nur während der Ausführung der Szene, für die Aktionen nach „Eine Variable definieren“. Sie wird nicht zwischen zwei Ausführungen gespeichert.
