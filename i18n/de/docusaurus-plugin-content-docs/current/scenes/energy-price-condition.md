---
id: energy-price-condition
title: Bedingung zum Strompreis
description: "Setze eine Gladys-Assistant-Szene nur fort, wenn der aktuelle kWh-Preis deines Stromvertrags unter, über oder gleich einem von dir festgelegten Schwellenwert liegt."
sidebar_label: Strompreis-Bedingung
---

Diese Bedingung vergleicht den aktuellen kWh-Preis deines Stroms mit einem Schwellenwert. Ist der Vergleich wahr, läuft die Szene weiter. Andernfalls stoppt sie bei dieser Aktion. Typischer Einsatz: die Spülmaschine starten oder das Auto laden, nur wenn Strom günstig ist (Schwachlastzeiten, ein günstiger Tag, ein niedriger Spotpreis).

![Eine Szene, die die Spülmaschine startet, sobald der Preis unter 0,15 pro kWh fällt](../../../../../static/img/articles/gladys-assistant-5-2/06-energy-scene-de.webp)

In der Aktionsauswahl findest du sie in der Kategorie „Bedingungen“ unter dem Namen „Bedingung zum Strompreis“.

## Voraussetzungen

Ein Energievertrag auf deinem Stromzähler, angelegt in der [Integration Energieüberwachung](/de/docs/integrations/energy-monitoring) (Tab „Verträge“). Der Preis stammt aus dem Vertrag, der im Moment der Ausführung auf dem Zähler aktiv ist. Ohne Vertrag zeigt der Editor „Noch kein Energievertrag: Legen Sie einen in der Integration Energieüberwachung an.“

Um eine Szene bei einer Preisänderung zu starten, nutze den [Strompreis-Auslöser](/de/docs/scenes/energy-price-trigger). Derselbe Preis wird im [Energiepreis-Widget des Dashboards](/de/docs/dashboard/energy-price) angezeigt.

## Felder

- **Stromzähler**: der Zähler, dessen Preis gelesen wird. „Hauptzähler“ (Standard) folgt deinem Hauptzähler, ein Tarifwechsel (ein neuer Vertrag auf dem Zähler) erfordert also keine Änderung der Szene. Bei mehreren Zählern wird jeder mit dem Namen seines aktiven Vertrags aufgeführt.
- **Fortfahren, wenn der Preis**: der Operator: „gleich“, „ungleich“, „größer als“, „größer oder gleich“, „kleiner als“ (Standard) oder „kleiner oder gleich“.
- **Schwellenwert (pro kWh)**: der Preis, mit dem verglichen wird, eine Zahl wie `0.20`. Die neben dem Feld angezeigte Währung ist die des Vertrags.

## Was passiert, wenn die Szene läuft

Gladys liest den aktuellen Einheitspreis des Zählers und vergleicht ihn mit dem Schwellenwert. Die Szene stoppt, wenn:

- die Bedingung nicht erfüllt ist;
- der Zähler in diesem Moment keinen aktiven Vertrag hat;
- der aktuelle Preis unbekannt ist;
- der Zähler oder der Vertrag nicht gelesen werden kann (gelöscht, Integration gestoppt);
- der Schwellenwert keine Zahl ist.

Die Bedingung erzeugt keine [Variable](/de/docs/scenes/variables).

## Beispiel

Die Waschmaschine in günstigen Stunden laufen lassen: Auslöser „Strompreis geändert“ (oder ein [zeitgesteuerter Auslöser](/de/docs/scenes/scheduled-trigger)), Bedingung zum Strompreis „kleiner als“ `0.15`, danach eine Aktion „Schalter einschalten“ für die Steckdose der Waschmaschine.

## Grenzen

- Der Preis wird pro kWh in der Währung des Vertrags verglichen. Wechselst du die Währung, passe den Schwellenwert an.
- Es wird nur der aktuelle Preis verglichen, nicht der nächste.
