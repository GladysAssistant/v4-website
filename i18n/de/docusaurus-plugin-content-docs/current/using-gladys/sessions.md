---
id: sessions
title: "Sitzungen: bei Gladys angemeldete Geräte"
description: "Die Seite Sitzungen listet die bei deinem Gladys-Konto angemeldeten Geräte und deine API-Schlüssel und lässt dich eine widerrufen, um ein Gerät abzumelden oder einen API-Schlüssel zu sperren."
sidebar_label: Sitzungen
---

Die Seite **Sitzungen** listet alles, was bei deinem Gladys-Konto angemeldet ist: die Browser und Handys, auf denen du dich angemeldet hast, und die für deinen Benutzer erstellten API-Schlüssel. Hier sperrst du einen Zugriff, den du nicht mehr willst. Jeder Benutzer sieht seine eigenen Sitzungen.

Du findest sie unter `Einstellungen / Sitzungen`.

![Die Liste der Sitzungen in den Einstellungen](../../../../../static/img/docs/de/using-gladys/sessions/sessions-settings.webp)

## Die Liste

Jede Zeile zeigt:

- das Gerät: einen Namen aus Browser und System, oder „Unbekanntes Gerät“, wenn Gladys es nicht bestimmen kann. API-Schlüssel heißen „API-Schlüssel“.
- wann es registriert wurde („Registriert: vor 3 Tagen“).

Auf dem Handy ist die Liste in „Dieses Gerät“, „Andere Geräte“ und „API-Schlüssel“ unterteilt.

## Eine Sitzung widerrufen

Klicke in einer Zeile auf „Widerrufen“ (das Papierkorb-Symbol) und bestätige.

- Bei einem Gerät wird das Gerät von Gladys abgemeldet. Es muss sich erneut anmelden.
- Bei einem API-Schlüssel kann alles, was ihn nutzt, Gladys nicht mehr erreichen: siehe [HTTP-API](/de/docs/api/rest-api).
- Widerrufst du die Sitzung des Geräts, das du gerade benutzt, wirst du abgemeldet.

Widerrufe eine Sitzung, die du nicht erkennst, oder wenn ein Handy verloren geht. Wenn du glaubst, dass jemand dein Passwort kennt, ändere es ebenfalls: siehe [Profil](/de/docs/using-gladys/profile). Mit Gladys Plus kannst du zusätzlich die [Zwei-Faktor-Authentifizierung](/de/docs/plus/two-factor-authentication) nutzen.

## Verwandte Seiten

- [Profil](/de/docs/using-gladys/profile)
- [Benutzer](/de/docs/using-gladys/users)
- [HTTP-API](/de/docs/api/rest-api)
