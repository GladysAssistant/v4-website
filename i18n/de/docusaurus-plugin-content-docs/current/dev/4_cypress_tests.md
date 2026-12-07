---
id: cypress-tests
title: Cypress-Tests in Gladys ausführen
description: "Führe die End-to-End-Frontendtests mit Cypress in Gladys Assistant aus: Backend starten, Frontend starten und die Testsuite ausführen."
sidebar_label: Frontendtests
---

Wir verwenden [Cypress](https://www.cypress.io/) für End-to-End-Tests des Frontends.

## Backend starten

Führe im Ordner `server` Folgendes aus:

```
npm run cypress
```

Dadurch wird eine neue SQLite-Datenbank nur für die Tests angelegt und das Backend gestartet.

## Cypress öffnen

Starte im Ordner `front` das Gladys-Frontend:

```
npm run start:cypress
```

Danach kannst du die Cypress-App öffnen:

```
npm run cypress:open
```

Dadurch öffnet sich die Cypress-Electron-App.

Dort kannst du die Tests manuell starten und sie in einem Browser ablaufen sehen:

![Cypress Electron app](../../../../../static/img/docs/en/dev/cypress-open.png)

## Tests in der Kommandozeile ausführen

Du kannst die Cypress-Tests in der Kommandozeile ausführen mit:

```
npm run cypress:run
```

## Abkürzungen im Hauptverzeichnis des Repositorys

Im Hauptverzeichnis des Gladys-Repositorys brauchst du keine zwei Terminals. Diese Abkürzungen verwenden `run-p`: Führe zuerst einmal `npm install` im Hauptverzeichnis des Repositorys aus.

- `npm run start:cypress` startet das Test-Backend und das Frontend zusammen;
- `npm run cypress` macht dasselbe und öffnet die Cypress-App;
- `npm run cypress:open` und `npm run cypress:run` führen die Skripte des Ordners `front` aus.

Im Ordner `front` baut `npm run start:cypress` das Frontend mit Vite, bevor es unter `http://localhost:1444` ausgeliefert wird, was ein paar Minuten dauert. `npm run start:cypress:dev` startet stattdessen den Entwicklungsserver mit Hot Reload, während du einen Test schreibst.

Jeder Start des Test-Backends (`npm run cypress` im Ordner `server`) beginnt mit einer leeren Datenbank.

## Einen CI-Job lokal nachspielen

Auf GitHub werden die Specs auf mehrere Cypress-Jobs verteilt, jeder mit seinem eigenen Gladys-Server auf einer frischen Datenbank. Ein Job führt seinen Anteil der Specs aus, angegeben durch `SPEC_SHARD="<Job>/<Anzahl der Jobs>"` (zum Beispiel `1/2`) und berechnet von `front/cypress/split-specs.js`. Die Registrierungs-Specs laufen immer zuerst, in Job 1.

Um die Specs eines Jobs zu sehen, im Ordner `front`:

```
node cypress/split-specs.js 1/2
```

Um nur diese Specs in derselben Reihenfolge wie die CI auszuführen, starte ein frisches Test-Backend, dann:

```
SPEC_SHARD=1/2 npm run cypress:run
```

Unter Windows, in der PowerShell: `$env:SPEC_SHARD="1/2"; npm run cypress:run`. In der Eingabeaufforderung: `set SPEC_SHARD=1/2`, dann `npm run cypress:run`.
