---
id: energy-consumption
title: "Energieverbrauch-Widget"
description: "Zeige Kosten und Verbrauch deiner Stromzähler im Gladys-Assistant-Dashboard, nach Tag, Monat oder Jahr, mit dem Abrechnungszeitraum deines Versorgers."
sidebar_label: Energieverbrauch
---

Das Widget „Energieverbrauch“ zeigt, was dein Strom kostet oder wie viele kWh du verbraucht hast, als Balkendiagramm, das du nach Tag, Monat oder Jahr durchblättern kannst.

![Das Energieverbrauch-Widget auf dem Dashboard](../../../../../static/img/docs/en/configuration/energy-monitoring/dashboard-energy-widget.png)

Es zeigt:

- drei Tasten, „Jahr“, „Monat“ und „Tag“, um den Maßstab des Diagramms zu wählen;
- Pfeile und einen Kalender, um zum vorherigen oder nächsten Zeitraum zu wechseln oder zu einem Datum zu springen;
- einen Umschalter zwischen „Kosten (€)“ und „Verbrauch (kWh)“;
- die Summe des Zeitraums („Gesamtverbrauchskosten“ oder „Gesamtverbrauch“);
- eine Serie gestapelter Balken pro ausgewähltem Gerät, mit Tooltip.

Das Widget gibt es seit Gladys 5.2.

## Voraussetzungen

Das Widget liest die Kosten, die die Integration Energieüberwachung berechnet: Du brauchst mindestens ein Gerät mit seinem Verbrauch und einen Energievertrag auf seinem Zähler. Folge zuerst der [Anleitung zur Energieüberwachung](/de/docs/integrations/energy-monitoring) (Verträge, dann Neuberechnung des Verlaufs).

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Energieverbrauch“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)). Der Editor bietet:

| Option | Was sie bewirkt |
| --- | --- |
| „Widget-Name (optional)“ | Ein Titel oben im Widget („Name auf dem Dashboard angezeigt“). Leer: kein Titel. |
| „Energieverbrauchsgeräte auswählen“ | Ein oder mehrere anzuzeigende Geräte. Es werden nur Geräte mit Verbrauchskosten pro 30 Minuten aufgelistet. Mehrere Geräte werden im selben Diagramm gestapelt. |
| Eine Farbe pro Gerät | „Wählen Sie die Farbe des Diagramms aus“ bei einem Gerät, „Wählen Sie die Farbe für ...“ bei mehreren. |
| „Starttag des Abrechnungszeitraums“ | Der Tag des Monats, an dem dein Abrechnungszeitraum beginnt (von 1 bis 31, standardmäßig 1). Die Monats- und Jahresansicht laufen dann von diesem Tag bis zum gleichen Tag des nächsten Zeitraums (vom 5. bis zum 5.), damit du sie mit deiner Rechnung vergleichen kannst. Ist ein Monat kürzer als dieser Tag, beginnt der Zeitraum am letzten Tag des Monats. Liegt der Tag nicht auf dem 1., wird der genaue Bereich unter dem Kalender angezeigt. |
| „Abonnementpreise anzeigen“ | Fügt dem Diagramm die monatlichen Abonnementkosten des Zählervertrags als graue Serie neben dem Verbrauch hinzu. |

Unten im Editor wird eine Vorschau des Widgets angezeigt. Klicke auf „Sichern“, wenn du fertig bist.

## Einschränkungen

- Ohne ausgewähltes Gerät oder ohne Daten für den angezeigten Zeitraum zeigt das Widget „Keine Energieverbrauchsdaten für diesen Zeitraum verfügbar“. Bei einem Ladeproblem: „Fehler beim Laden der Energieverbrauchsdaten“.
- Zeigt das Widget Kosten, ist das hinzugefügte Abonnement das eines einzelnen Zählers: der Zähler des ersten ausgewählten Geräts. Lege bei mehreren Zählern ein Widget pro Zähler an.
- Der Zeitraum (Tag, Monat, Jahr), das Datum und der Modus „Kosten“ oder „Verbrauch“ werden nicht gespeichert: Das Widget öffnet sich auf dem aktuellen Monat, in Kosten.
- Den aktuellen Preis zeigt das [Strompreis-Widget](/de/docs/dashboard/energy-price).
