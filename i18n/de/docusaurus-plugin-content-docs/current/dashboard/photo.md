---
id: photo
title: "Foto-Widget"
description: "Zeige ein Foto oder eine Diashow im Gladys-Assistant-Dashboard, von jeder Webadresse, auch Fotos von deinem lokalen NAS, selbst aus der Ferne mit Gladys Plus."
sidebar_label: Foto
---

Das Widget „Foto“ zeigt ein Foto oder eine Diashow mehrerer Fotos auf deinem Dashboard.

Die Bilder werden von deinem Gladys geladen, nicht von deinem Browser. Ein Foto auf einem NAS deines lokalen Netzwerks wird daher auch angezeigt, wenn du dein Dashboard von außerhalb über Gladys Plus öffnest.

Bei mehreren Fotos zeigt das Widget Pfeile für zurück / weiter und einen Punkt pro Foto, um zu einem zu springen, und wechselt das Foto von selbst.

## Voraussetzungen

Jedes Foto braucht eine Webadresse (URL), die dein Gladys erreichen kann, mit `http://` oder `https://`, zum Beispiel `https://mein-nas.local/fotos/urlaub.jpg`. Die Adresse muss direkt auf eine Bilddatei zeigen.

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Foto“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)). Der Editor bietet:

| Option | Was sie bewirkt |
| --- | --- |
| „Widget-Name (optional)“ | Ein Titel oben im Widget („z. B. Sommerurlaub 2025“). Leer: kein Titel. |
| „Fotos“ | Die Liste der Fotos. Für jedes die Adresse des Bildes und eine optionale Beschriftung („Beschriftung (optional)“), mit Vorschau und einer Papierkorb-Taste zum Entfernen. „Foto hinzufügen“ fügt eine Zeile hinzu. |
| „Bildanzeige“ | „Füllen (zuschneiden)“: Das Foto füllt das Widget und wird bei Bedarf zugeschnitten. „Enthalten (ganzes Bild)“: Das ganze Foto wird angezeigt. |
| „Diashow (Sekunden)“ | Die Wartezeit bis zum nächsten Foto, von 0 bis 3600 Sekunden. Standardmäßig 10. 0 deaktiviert die Diashow. Empfohlen: 10 bis 30 Sekunden. |
| „Beschriftungen anzeigen“ | Zeigt die Beschriftung über dem Foto an. Standardmäßig an. |

Klicke auf „Sichern“, wenn du fertig bist.

## Einschränkungen

- Ohne Foto zeigt das Widget „Keine Fotos konfiguriert.“ Kann ein Bild nicht geladen werden: „Dieses Bild konnte nicht geladen werden.“
- Die Adresse muss mit `http://` oder `https://` beginnen und direkt mit einem Bild antworten (JPEG, PNG, GIF, WebP, AVIF oder BMP). Eine Weiterleitung auf eine andere Adresse wird nicht verfolgt, und eine Seite, die kein Bild ist, wird abgelehnt.
- Adressen des Gladys-Rechners selbst (`localhost`, `127.0.0.1`) und Link-Local-Adressen werden abgelehnt. Adressen deines lokalen Netzwerks (`192.168.x.x`...) sind erlaubt.
- Das Quellbild darf bis zu 25 MB groß sein und muss innerhalb von 15 Sekunden antworten. Gladys verkleinert es auf höchstens 800 x 400 Pixel, bevor es an das Dashboard geht: Das Widget dient der Anzeige, nicht dem Betrachten von Fotos in voller Auflösung.
- Die Diashow startet erst ab zwei Fotos.
