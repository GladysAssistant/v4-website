---
id: chart
title: Ein Diagramm auf dem Dashboard anzeigen
description: "Füge deinem Dashboard in Gladys Assistant ein Diagramm-Widget hinzu, um Sensordaten zu visualisieren: Linien-, Balken-, Flächen- oder Binärdiagramme mit eigener zeitlicher Gruppierung."
sidebar_label: Diagramm
---

## Voraussetzungen

Du musst mindestens einen Sensor konfiguriert haben, der Daten an Gladys sendet.

## Konfiguration

Öffne das Dashboard und [füge ein Widget hinzu](/de/docs/dashboard/intro#das-dashboard-bearbeiten).

Füge ein Widget „Diagramm“ hinzu:

![Dashboard bearbeiten](../../../../../static/img/docs/en/dashboard/chart/add-chart.png)

Wähle die Geräte aus, die du anzeigen möchtest, und konfiguriere dann den Rest des Widgets:

- **Name**: Wird oben im Widget auf dem Dashboard angezeigt
- **Diagrammtyp**: In Gladys kannst du verschiedene Diagrammtypen anzeigen (Linie, Balken, Fläche, gerade Linie, binär)
- **Achsen anzeigen**: Es gibt zwei Darstellungsarten – eine eher designorientierte Ansicht ohne Achsen und eine mit Achsen
- **Veränderung anzeigen**: Ist diese Option aktiviert, zeigt das Diagramm die relative Veränderung zwischen dem ersten und dem letzten Wert im gewählten Zeitraum an

![Diagramm konfigurieren](../../../../../static/img/docs/en/dashboard/chart/configure-chart.png)

Wenn du die Daten nach Zeitintervallen gruppieren möchtest, kannst du diese Option in den erweiterten Einstellungen ändern:

![Nach Zeitintervall gruppieren](../../../../../static/img/docs/en/dashboard/chart/group-by.png)

## Den Zeitraum durchblättern

Unter dem Diagramm legt eine Leiste den angezeigten Zeitraum fest:

- Das Zeitraum-Menü (zum Beispiel „Letzte 24 Stunden“) bietet „Letzte Stunde“, „Letzte 12 Stunden“, „Letzte 24 Stunden“, „Letzte 3 Tage“, „Letzte 7 Tage“, „Letzte 30 Tage“, „Letzte 3 Monate“ und „Letztes Jahr“. Ein binäres Diagramm endet bei „Letzte 24 Stunden“.
- Die Pfeile „Vorheriger Zeitraum“ und „Nächster Zeitraum“ gehen jeweils einen Zeitraum in der Zeit zurück oder vor.
- „Live“ bedeutet, dass du den aktuellen Zeitraum ansiehst. Wenn du in der Vergangenheit blätterst, wird es durch die angezeigten Daten ersetzt. Klicke darauf, um „Zurück zu jetzt“ zu springen.

## Ein Diagramm vergrößern

Seit Gladys 5.3.7 lässt sich ein Diagramm vergrößern, um es genauer zu lesen. Klicke in der Titelzeile des Widgets auf die Schaltfläche „Diagramm vergrößern“. Am Smartphone öffnet sich das Diagramm in einem Bereich am unteren Rand, am Computer in einem großen Fenster.

Die vergrößerte Ansicht zeigt:

- den letzten Wert und seine Veränderung, wenn du „Variation anzeigen?“ aktiviert hast;
- dieselbe Zeitraum-Leiste wie das Widget. Der Zeitraum wird geteilt: Die Ansicht öffnet sich mit dem Zeitraum des Widgets, und ein in der Ansicht gewählter Zeitraum bleibt nach dem Schließen auf dem Widget;
- das Diagramm, mit immer sichtbaren Achsen;
- eine Tabelle der Datenreihen, die zugleich die Legende ist: für jede Datenreihe ihre Farbe, ihr Name und ihre Werte „Min“, „Mittel“, „Max“ und „Letzter“ im angezeigten Zeitraum. Klicke oder tippe auf eine Zeile, um eine Datenreihe aus- oder einzublenden (die letzte sichtbare Datenreihe lässt sich nicht ausblenden). Ein binäres Diagramm hat keine Tabelle.

Zum Zoomen ziehst du mit der Maus eine Auswahl über das Diagramm oder spreizt es auf einem Touchscreen mit zwei Fingern auf. Die Tabelle folgt dem Zoom. „Zoom zurücksetzen“ kehrt zum vollständigen Zeitraum zurück. Das Mausrad zoomt nicht: Es scrollt die Seite.

Haben die Datenreihen verschiedene Einheiten, verwendet der Wert in der Kopfzeile nur die erste sichtbare Datenreihe, mit deren eigener Einheit.

## Beispiele für Diagramme

Angenommen, du möchtest den Energieverbrauch eines deiner Geräte anzeigen – dafür eignet sich das Balkendiagramm besonders gut:

![Balkendarstellung](../../../../../static/img/docs/en/dashboard/chart/bar.jpg)

Du kannst diese Daten auch als Flächendiagramm darstellen, ohne Achsen für eine designorientierte Ansicht:

![Flächendarstellung ohne Achsen](../../../../../static/img/docs/en/dashboard/chart/area-without-axes.jpg)

Oder mit Achsen für eine bessere Lesbarkeit:

![Flächendarstellung mit Achsen](../../../../../static/img/docs/en/dashboard/chart/area-with-axes.jpg)

Die Möglichkeiten sind endlos!
