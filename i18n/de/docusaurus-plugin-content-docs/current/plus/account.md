---
id: account
title: "Gladys-Plus-Konto: Benutzer und Abonnement"
description: "Verwalte dein Gladys-Plus-Konto: Familie einladen, Admin-Rechte vergeben, Benutzer entfernen, die 2FA einer Person zurücksetzen und Abonnement, Rechnungen und Zahlung verwalten."
sidebar_label: Konto und Abonnement
---

Ein Gladys-Plus-Konto wird von den Menschen eines Zuhauses gemeinsam genutzt. Es hat einen oder mehrere **Benutzer** und ein **Abonnement** (siehe [Gladys-Plus-Tarife](/de/docs/plus/plans)). Der Preis gilt pro Zuhause, nicht pro Person: Die Menschen in deinem Zuhause einzuladen kostet nichts extra.

Jeder Benutzer hat eine Rolle bei Gladys Plus:

- **Gladys-Plus-Administrator**: kann Personen einladen und entfernen, die Zwei-Faktor-Authentifizierung einer Person zurücksetzen und das Abonnement verwalten.
- **Gladys-Plus-Benutzer**: kann Gladys aus der Ferne nutzen, mehr nicht.

Diese Rolle ist unabhängig von der Rolle der Person in deinem lokalen Gladys. Die Person, die das Konto erstellt hat, ist Administrator.

## Benutzer

### Jemanden einladen

Nur ein Gladys-Plus-Administrator kann einladen. Am einfachsten geht das über dein lokales Gladys, weil die Person dann sofort einem Gladys-Benutzer zugeordnet wird:

1. Öffne dein Gladys und gehe zu **Einstellungen > Benutzer**.
2. Klicke auf der Karte des einzuladenden Gladys-Benutzers im Abschnitt **„Fernzugriff · Gladys Plus“** auf **„Zu Gladys Plus einladen“**.
3. Gib die E-Mail-Adresse ein, wähle die **„Rolle bei Gladys Plus“** (Administrator oder Benutzer) und klicke auf **„Einladung senden“**.

Die Person erhält eine E-Mail mit einem Link, um ihr Gladys-Plus-Konto zu erstellen. Dieses Konto wird automatisch mit dem Gladys-Benutzer verknüpft. Die Person muss ihr Konto über diesen Link erstellen: Eine Anmeldung auf der [Gladys-Plus-Seite](/de/plus/) würde stattdessen ein separates Konto mit eigenem Abonnement erstellen.

Sobald das Konto erstellt ist, muss ein Administrator deines Gladys ihre Verschlüsselungsschlüssel **autorisieren**, zu Hause: Prüfe unter **Einstellungen > Benutzer**, ob die Fingerabdrücke der Schlüssel mit denen auf der Gladys-Plus-Seite der Person übereinstimmen, und schalte dann den Schalter **„Autorisiert“** ein. Bis dahin kann die Person dein Gladys nicht aus der Ferne steuern.

Eine ausstehende Einladung kannst du mit **„Einladung zurückziehen“** abbrechen: Der Link, den die Person erhalten hat, funktioniert dann nicht mehr. Eine E-Mail-Adresse kann nicht zweimal eingeladen werden, und auch nicht, wenn sie schon zum Konto gehört.

### Einen Benutzer entfernen

Ein Administrator entfernt eine Person mit **„Aus Gladys Plus entfernen“** auf ihrer Karte und anschließend **„Bestätigen“** aus dem Konto. Die Person verliert ihren Fernzugriff und verlässt das Gladys-Plus-Konto. Ihr Gladys-Benutzer und seine Daten bleiben in deinem Gladys.

Wenn jemand entfernt wird, macht Gladys Plus außerdem Folgendes:

- Alle angemeldeten Geräte der Person werden abgemeldet.
- Ihre Open-API-Schlüssel werden widerrufen.
- Für die Abrechnungslinks wird ein neuer Schlüssel erzeugt (die Links zum Abo-Portal, die die Person erhalten hat, funktionieren nicht mehr).

Du kannst dich nicht selbst aus dem Konto entfernen.

### Die Zwei-Faktor-Authentifizierung einer Person zurücksetzen

Hat eine Person ihre Authenticator-App und ihre Wiederherstellungscodes verloren, kann ein anderer Administrator ihre Zwei-Faktor-Authentifizierung mit seinem eigenen 2FA-Code zurücksetzen. Ein Administrator kann seine eigene nicht zurücksetzen. Siehe [Lass deine 2FA von einem anderen Admin zurücksetzen](/de/docs/plus/two-factor-authentication#reset-by-another-admin).

## Abonnement

Das Abonnement wird von den Administratoren des Kontos verwaltet. Die Abrechnung läuft über Stripe: Gladys sieht nie deine Kartennummer.

### In Stripe verwalten

Öffne **Einstellungen > Abrechnung** und klicke auf **„Abonnement in Stripe bearbeiten“**. Das öffnet das Stripe-Kundenportal deines Kontos, um dein Abonnement und deine Rechnungen zu verwalten. Nur die Administratoren des Kontos haben Zugriff darauf.

Schlägt eine Zahlung fehl, wird dein Abonnement ausgesetzt: Was Gladys dann tut, steht unter [Gladys-Plus-Tarife](/de/docs/plus/plans). Aktualisiere hier deine Zahlungsmethode.

### Kündigen und erneut abonnieren

Ein Administrator kann das Abonnement kündigen. Die Kündigung gilt sofort: Das Konto wird dann als gekündigt markiert, und die Plus-Funktionen funktionieren nicht mehr. Ein Administrator kann später über dasselbe Konto erneut abonnieren: Dabei startet ein neues Monatsabo, deine Benutzer gehen nicht verloren.

### Zum Jahrestarif wechseln

Ein Administrator eines **Plus**-Kontos mit Monatsabo kann zum Jahrestarif wechseln. Die Zahlung wird anteilig auf Basis deines laufenden Monats berechnet. Mit einem Lite-Abo ist der Wechsel nicht möglich. Die Preise stehen auf der [Gladys-Plus-Seite](/de/plus/).

### Rechnungen

Gladys Plus führt die Liste deiner erfolgreichen Zahlungen, mit einem Link zum Ansehen jeder Rechnung und ihrem PDF.
