---
id: data-model
title: Datenmodell
description: "Das Datenbankmodell von Gladys Assistant: SQLite-Tabellen nach Themen, ihre Beziehungen und wo Sensorzustände gespeichert werden (DuckDB), für Entwickler, die auf Gladys aufbauen."
sibebar_label: Datenmodell
---

Gladys speichert seine Daten in zwei Dateien, nebeneinander im Datenordner (`server/gladys-data/` in der Entwicklung):

- eine **SQLite**-Datenbank (standardmäßig `gladys-production.db`) enthält alles, was unten beschrieben wird: Benutzer, Häuser, Geräte, Szenen, Dashboards, Einstellungen...
- eine **DuckDB**-Datenbank (gleicher Name, Endung `.duckdb`) enthält die **Sensorzustände** (`t_device_feature_state`): eine Zeile pro Wert, mit `device_feature_id`, `value` und dem Datum `created_at`. DuckDB ist für die schnellen Aggregationen hinter den Diagrammen gemacht. Die Aggregate pro Stunde, Tag und Monat (`t_device_feature_state_aggregate`) bleiben in SQLite.

Der aktuelle Wert einer Funktion wird außerdem auf der Funktion selbst gespeichert (`last_value`, `last_value_string`, `last_value_changed`): Für den aktuellen Zustand braucht es also nie den Verlauf.

Die Modelle liegen in [`server/models`](https://github.com/GladysAssistant/Gladys/tree/master/server/models) im Gladys-Repository, und jede Tabelle beginnt mit `t_`. Die meisten Objekte haben einen `selector`, eine eindeutige, lesbare Kennung, die von der REST-API verwendet wird.

## Häuser, Räume und Benutzer

| Tabelle | Inhalt | Beziehungen |
| --- | --- | --- |
| `t_house` | Ein Haus: Name, Koordinaten, Alarmmodus, Alarmcode und Verzögerung bis zur Scharfschaltung. | Hat mehrere Räume und Benutzer. |
| `t_room` | Ein Raum eines Hauses. | Gehört zu einem Haus, hat mehrere Geräte. |
| `t_area` | Eine Zone der Karte: Koordinaten, Radius und Farbe. | |
| `t_user` | Ein Konto: Name, E-Mail, Sprache, Rolle, Passwort-Hash, Einheiteneinstellungen, letzte bekannte Position. | Gehört zu einem Haus, hat mehrere Sitzungen, Positionen, Lebensereignisse und Nachrichten. |
| `t_session` | Eine Anmeldesitzung oder ein API-Schlüssel: Token-Hash, Geltungsbereich, Gültigkeit, zuletzt gesehen. | Gehört zu einem Benutzer (und einem Haus). |
| `t_location` | Eine vom Telefon eines Benutzers gemeldete Position. | Gehört zu einem Benutzer. |
| `t_life_event` | Ein Lebensereignis eines Benutzers: Schlaf, Anwesenheit zu Hause, Arbeit. | Gehört zu einem Benutzer und einem Haus. |
| `t_message` | Eine Chat-Nachricht zwischen Benutzern oder mit dem Assistenten, einschließlich Tool-Aufrufen. | Gehört zu einem Absender und einem Empfänger. |

## Geräte

| Tabelle | Inhalt | Beziehungen |
| --- | --- | --- |
| `t_service` | Eine Integration (intern oder extern): Name, Version, Status, bei einer externen Integration ihr Manifest und ihr Container. | Hat mehrere Geräte, kann zu einem Pod gehören. |
| `t_pod` | Ein Pod, einem Raum zugeordnet, zu dem Dienste gehören können. | Gehört zu einem Raum. |
| `t_device` | Ein Gerät: Name, Modell, `external_id`, Abfrageeinstellungen. | Gehört zu einem Dienst und einem Raum, hat mehrere Funktionen und Parameter. |
| `t_device_param` | Eine freie Schlüssel/Wert-Einstellung eines Geräts. | Gehört zu einem Gerät. |
| `t_device_feature` | Ein Sensor oder Aktor eines Geräts: Kategorie, Typ, Einheit, Min und Max, schreibgeschützt, Verlauf speichern, letzter Wert. | Gehört zu einem Gerät, kann eine übergeordnete Energiefunktion haben. |
| `t_device_feature_supported_option` | Eine von einer Funktion akzeptierte Option (Modi, Quellen, Voreinstellungen): Wert, Bezeichnung und Reihenfolge. | Gehört zu einer Funktion. |
| `t_device_feature_state` | Der Verlauf der Werte einer Funktion (in DuckDB). | Gehört zu einer Funktion. |
| `t_device_feature_state_aggregate` | Die Aggregate pro Stunde, Tag und Monat für die Diagramme. | Gehört zu einer Funktion. |

## Szenen, Dashboards und Thermostate

| Tabelle | Inhalt | Beziehungen |
| --- | --- | --- |
| `t_scene` | Eine Szene: Name, Beschreibung, Symbol, `active`, `triggers` und `actions` als JSON. | Hat mehrere Tags. |
| `t_tag_scene` | Ein Tag einer Szene. | Gehört zu einer Szene. |
| `t_dashboard` | Ein Dashboard: Typ, Sichtbarkeit, Symbol, Hintergrund und seine `boxes` (Bereiche und Widgets) als JSON. | Gehört zu einem Benutzer. |
| `t_dashboard_asset` | Ein von einem Dashboard verwendetes Bild (ein Hintergrund, ein Foto-Widget). | Gehört zu einem Dashboard. |
| `t_thermostat_schedule` | Ein Thermostat-Wochenplan. | Gehört zu einem Haus. |
| `t_thermostat_schedule_transition` | Ein Wechsel der Voreinstellung an einem Wochentag zu einer Uhrzeit. | Gehört zu einem Plan. |
| `t_thermostat_schedule_device` | Die von einem Plan gesteuerten Thermostate. | Verbindet einen Plan und ein Gerät. |
| `t_script` | Ein Skript. | |

## Energie

| Tabelle | Inhalt | Beziehungen |
| --- | --- | --- |
| `t_energy_contract` | Ein Energievertrag: Stromzähler, Richtung, Gültigkeitszeitraum, Währung, gebuchte Leistung, Vorlage und ihre Tarifdefinition. | Gehört zu einem Zählergerät und optional zu dem Dienst, der die Vorlage liefert. |
| `t_tariff_calendar` | Ein von einer Integration gelieferter Tarifkalender (zum Beispiel Spitzen- und Nebenzeiten). | Gehört zu einem Dienst, hat mehrere Einträge. |
| `t_tariff_calendar_entry` | Ein Wert eines Kalenders ab einem bestimmten Datum. | Gehört zu einem Kalender. |
| `t_energy_price` | Die frühere Preistabelle, für noch nicht migrierte Verträge beibehalten. | Gehört zu einem Zählergerät. |

## Weitere

| Tabelle | Inhalt | Beziehungen |
| --- | --- | --- |
| `t_calendar` | Ein Kalender (lokal oder von einer Integration synchronisiert), geteilt oder nicht. | Gehört zu einem Benutzer und einem Dienst, hat mehrere Termine. |
| `t_calendar_event` | Ein Termin eines Kalenders: Name, Beginn, Ende, Ort. | Gehört zu einem Kalender. |
| `t_variable` | Eine Einstellung oder ein Geheimnis, pro Dienst und optional pro Benutzer. | Gehört zu einem Dienst und einem Benutzer. |
| `t_job` | Ein Hintergrundjob: Typ, Status, Fortschritt. | |
