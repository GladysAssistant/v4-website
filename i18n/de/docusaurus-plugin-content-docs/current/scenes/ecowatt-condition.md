---
id: ecowatt-condition
title: Bedingung für Ecowatt (Frankreich)
description: "Setze eine Gladys-Assistant-Szene nur fort, wenn das französische Stromnetz den gewählten Ecowatt-Status hat: in Ordnung, Warnung oder kritisch."
sidebar_label: Ecowatt-Bedingung
---

Ecowatt ist das Signal, das RTE, der französische Netzbetreiber, veröffentlicht, um anzuzeigen, wann der Stromverbrauch das Netz belastet. Diese Bedingung setzt die Szene nur fort, wenn der Status der aktuellen Stunde dem von dir gewählten entspricht. Andernfalls stoppt die Szene bei dieser Aktion.

Nutze sie, um nicht notwendige Verbraucher abzuschalten, wenn das Netz angespannt ist, oder um dir eine Warnung zu schicken. Dasselbe Signal zeigt das [Ecowatt-Widget des Dashboards](/de/docs/dashboard/ecowatt).

In der Aktionsauswahl findest du sie in der Kategorie „Bedingungen“ unter dem Namen „Bedingung für Ecowatt (Frankreich)“.

## Voraussetzungen

Die Ecowatt-Daten kommen über [Gladys Plus](/de/docs/plus/plans): Deine Instanz muss damit verbunden sein. Können die Daten nicht abgerufen werden, stoppt die Szene bei dieser Aktion.

## Feld

**Fortsetzen der Szene, wenn das Netzwerk**: der Status, den das Netz in der aktuellen Stunde haben muss:

- „Netz in Ordnung“ (Standard);
- „Netzwarnung“;
- „Netz kritisch“.

## Was passiert, wenn die Szene läuft

Gladys liest das Ecowatt-Signal für heute und für die aktuelle Stunde (in der Zeitzone deines Gladys). Entspricht der Status dem gewählten, läuft die Szene weiter. Weicht er ab oder gibt es für heute oder diese Stunde keine Daten, stoppt die Szene.

Die Bedingung erzeugt keine [Variable](/de/docs/scenes/variables).

## Beispiel

Szene „Netz angespannt“: täglich um 18:00 Uhr ausgelöst, mit einer „Bedingung für Ecowatt“ auf „Netzwarnung“, danach eine Aktion „Nachricht senden“: „Das Netz ist angespannt, starte die Spülmaschine jetzt lieber nicht.“

Um sowohl bei „Warnung“ als auch bei „kritisch“ zu handeln, lege eine Szene pro Status an oder nutze je Status eine [Wenn / dann / sonst-Bedingung](/de/docs/scenes/if-then-else-action).

## Grenzen

- Ein Status pro Bedingung: „Netzwarnung“ schließt „Netz kritisch“ nicht ein.
- Der Status wird beim Ausführen der Aktion gelesen, nur für die aktuelle Stunde.
- Es ist ein französischer Dienst: Er ist nur nützlich, wenn du in Frankreich wohnst.
