---
id: users
title: "Benutzer und Fernzugriff"
description: "Verwalte die Personen, die sich bei Gladys anmelden können: Benutzer anlegen, Rolle Administrator oder Benutzer wählen, Passwort zurücksetzen und Fernzugriff über Gladys Plus autorisieren."
sidebar_label: Benutzer
---

Die Seite **Benutzer** listet die Personen, die sich bei deinem Gladys anmelden können, und, wenn du [Gladys Plus](/de/docs/plus/intro) nutzt, ihren Fernzugriff. Seit Gladys 5.3.1 deckt eine einzige Seite Gladys-Benutzer und Gladys-Plus-Benutzer ab.

Du findest sie unter `Einstellungen / Benutzer`.

![Die Benutzer in den Einstellungen, mit dem Fernzugriff über Gladys Plus](../../../../../static/img/docs/de/using-gladys/users/users-settings.webp)

## Rollen

Jeder Benutzer ist entweder **Administrator** oder **Benutzer**.

- Ein Administrator hat alle Rechte auf der Instanz.
- Ein Benutzer kann sein eigenes Dashboard bearbeiten, mit Gladys sprechen, seine Kalender und die Karte ansehen. Er kann keine Szenen erstellen, keine Einstellungen bearbeiten und die Konfiguration einer Integration nicht ändern.

Nur Administratoren können Benutzer erstellen, bearbeiten und löschen. Du kannst deine eigene Rolle nicht ändern: Ein anderer Administrator kann das für dich tun.

## Die Liste der Benutzer

Jeder Benutzer hat eine Karte mit Namen und Rolle, und „du“ steht auf deiner eigenen Karte. Mit „Benutzer suchen“ filterst du die Liste.

## Einen Benutzer erstellen

1. Klicke auf „Neu“.
2. Fülle das Formular aus: Vorname, Nachname, E-Mail-Adresse, Sprache, Geburtsdatum, Einheiten für Temperatur und Entfernung, Profilbild und ein Passwort mit mindestens 8 Zeichen, zweimal eingegeben. Wähle die „Rolle“.
3. Klicke auf „Benutzer erstellen“.

Die E-Mail-Adresse dient nur zum Anmelden und wird nur lokal gespeichert. Zwei Benutzer können nicht dieselbe E-Mail-Adresse oder denselben Vornamen haben (der Vorname bildet den Selektor des Benutzers, der in der API verwendet wird).

## Einen Benutzer bearbeiten

Klicke auf „Bearbeiten“ auf der Karte eines Benutzers. Du kannst dieselben Angaben wie beim Erstellen ändern, außerdem die „Rolle“. Um einem Benutzer, der sein Passwort vergessen hat, ein neues zu vergeben, nutze „Passwort zurücksetzen“ am Ende des Formulars.

## Einen Benutzer löschen

Klicke auf „Löschen“ und dann auf „Löschen bestätigen“. Das Löschen eines Benutzers löscht auch alle zugehörigen Daten: Dashboard, Standort, Einstellungen. Das lässt sich nicht rückgängig machen.

## Fernzugriff mit Gladys Plus

Ist deine Instanz mit Gladys Plus verbunden, zeigt die Karte jedes Benutzers zusätzlich einen Block „Fernzugriff · Gladys Plus“. Um Gladys von außerhalb zu steuern, braucht eine Person ein Gladys-Plus-Konto, das mit ihrem Gladys-Benutzer verknüpft ist (in deinem Abonnement enthalten, ohne Zusatzkosten pro Person), und ein Administrator muss ihre Verschlüsselungsschlüssel autorisieren, hier, bei dir zu Hause. Jeder Gladys-Plus-Benutzer hat eigene Verschlüsselungsschlüssel: Sie lokal zu bestätigen schützt dein Zuhause vor Man-in-the-Middle-Angriffen. Niemand, auch nicht die Gladys-Plus-Server, kann ohne diese Bestätigung Zugriff auf deine Instanz gewähren.

Die Status sind:

- „Kein Fernzugriff“: kein Gladys-Plus-Konto, der Benutzer kann Gladys nur von zu Hause nutzen.
- „Einladung gesendet“: Es wird darauf gewartet, dass die Person ihr Konto erstellt.
- „Wartet auf deine Autorisierung“: Ihr Konto ist bereit. Vergleiche die „Fingerabdrücke der Verschlüsselungsschlüssel“ mit denen auf ihrer Gladys-Plus-Seite und schalte dann den Schalter „Autorisiert“ ein.
- „Autorisiert“: Sie kann Gladys über Gladys Plus von überall steuern.
- „Schlüssel geändert“: Ihre Schlüssel haben sich geändert (zum Beispiel nach dem Zurücksetzen des Gladys-Plus-Passworts), daher wurde der Zugriff widerrufen. Prüfe die neuen Fingerabdrücke und autorisiere sie erneut.

Aktionen auf der Karte eines Benutzers:

- „Zu Gladys Plus einladen“: sendet eine Einladung per E-Mail und legt die Rolle bei Gladys Plus fest („Gladys-Plus-Administrator“ oder „Gladys-Plus-Benutzer“, unabhängig von der Rolle in Gladys). Das Konto wird automatisch mit diesem Gladys-Benutzer verknüpft. „Einladung zurückziehen“ deaktiviert den Einladungslink.
- „Verknüpfen“: verknüpft ein bestehendes Gladys-Plus-Konto, das noch keinem Gladys-Benutzer zugeordnet ist. Diese Konten stehen unter „Gladys-Plus-Konten ohne verknüpften Benutzer“.
- „Wiederherstellungscodes“: für eine Person, die ihre Zwei-Faktor-App und ihre Wiederherstellungscodes verloren hat, erzeugt einen neuen Satz Einmal-Wiederherstellungscodes, der einmal angezeigt wird. Du bestätigst mit deinem eigenen Gladys-Passwort.
- „Zwei-Faktor-Authentifizierung zurücksetzen“: Die Person meldet sich mit ihrem Passwort an und richtet eine neue Authenticator-App ein. Du bestätigst mit dem Code deiner eigenen Authenticator-App.
- „Aus Gladys Plus entfernen“: Die Person verliert den Fernzugriff und wird aus dem Gladys-Plus-Konto entfernt. Ihr Gladys-Benutzer und seine Daten bleiben.

Siehe [Zwei-Faktor-Authentifizierung](/de/docs/plus/two-factor-authentication) und [Gladys-Plus-Konto](/de/docs/plus/account).

## Verwandte Seiten

- [Profil](/de/docs/using-gladys/profile)
- [Sitzungen](/de/docs/using-gladys/sessions)
- [Gladys Plus verbinden](/de/docs/plus/connect-gladys-plus)
