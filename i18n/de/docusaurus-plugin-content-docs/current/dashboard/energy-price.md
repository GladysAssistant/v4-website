---
id: energy-price
title: "Strompreis-Widget"
description: "Zeige den aktuellen Preis pro kWh deines Stromvertrags im Gladys-Assistant-Dashboard: laufende Tarifstufe, Ende der Stufe, nächster Preis und Verbrauch von heute."
sidebar_label: Strompreis
---

Das Widget „Strompreis“ zeigt den Preis deines Stroms im Moment, gemäß dem Energievertrag deines Zählers.

![Das Strompreis-Widget: der aktuelle Preis, bis wann er gilt und der nächste](../../../../../static/img/articles/gladys-assistant-5-2/05-energy-price-widget-de.webp)

Es zeigt:

- den aktuellen Preis pro kWh mit der Währung des Vertrags (zum Beispiel 0,1609 €/kWh);
- ein Abzeichen mit der aktuellen Tarifstufe, wenn der Vertrag eine hat (zum Beispiel „Blau Hochtarif“);
- „Bis ...“, die Uhrzeit der Preisänderung, gefolgt vom nächsten Preis und seiner Stufe. Liegt die Änderung nicht heute, wird auch der Tag angezeigt;
- „Heute: ... kWh“, den Verbrauch des Zählers seit Tagesbeginn.

Es funktioniert mit jedem Vertrag, unabhängig von Versorger und Land, und aktualisiert sich alle 5 Minuten (und direkt nach einem Stufenwechsel). Das Widget gibt es seit Gladys 5.2.

## Voraussetzungen

Du brauchst einen Stromzähler mit einem Energievertrag, angelegt in der Integration Energieüberwachung. Folge der [Anleitung zur Energieüberwachung](/de/docs/integrations/energy-monitoring) (Schritt „Energievertrag erstellen“). Ohne Vertrag zeigt das Widget „Noch kein Stromvertrag vorhanden.“ und der Editor verweist auf die Integration.

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Strompreis“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)). Der Editor bietet:

| Option | Was sie bewirkt |
| --- | --- |
| „Widget-Name (optional)“ | Der Titel des Widgets („Auf dem Dashboard angezeigter Name“). Leer: Das Widget übernimmt den Namen des Vertrags, sonst den des Zählers. |
| „Stromzähler“ | Der zu verfolgende Zähler. Standardmäßig „Hauptzähler“. Das Widget zeigt den Preis des auf diesem Zähler aktiven Vertrags: Legst du bei einer Tarifänderung den neuen Vertrag an, folgt das Widget ihm, ohne dass du etwas neu konfigurieren musst. |

Unten im Editor wird eine Vorschau angezeigt. Klicke auf „Sichern“, wenn du fertig bist.

## Einschränkungen

- Hat der Zähler keinen Vertrag, der das heutige Datum abdeckt, zeigt das Widget „Derzeit kein aktiver Vertrag für ...“ und einen Link „Verträge verwalten“. Es zeigt nie den Preis eines abgelaufenen Vertrags.
- „Preis unbekannt“ wird angezeigt, wenn der Vertrag im Moment keinen Preis liefern kann.
- Wurden der Zähler oder seine Verträge gelöscht, zeigt das Widget „Der Strompreis konnte nicht geladen werden. Prüfen Sie, ob der Zähler und seine Verträge noch existieren.“
- Lege bei mehreren Zählern ein Widget pro Zähler an.

Der Preis kann auch eine Szene starten: siehe den [Auslöser](/de/docs/scenes/energy-price-trigger) „Strompreis geändert“ und die [Bedingung](/de/docs/scenes/energy-price-condition) „Bedingung zum Strompreis“. Um zu sehen, was du ausgegeben hast, nutze das [Energieverbrauch-Widget](/de/docs/dashboard/energy-consumption).
