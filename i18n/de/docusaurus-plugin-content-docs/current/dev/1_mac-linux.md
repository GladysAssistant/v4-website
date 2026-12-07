---
id: setup-development-environment-mac-linux
title: Entwicklungsumgebung unter Mac/Linux einrichten
description: "Richte eine Entwicklungsumgebung für Gladys Assistant unter Mac oder Linux ein: Installiere Node.js, das Server-Backend und das Frontend, um mitzuwirken."
sidebar_label: Mac/Linux
---

Hier findest du die Anleitung, wie du eine Entwicklungsumgebung für Gladys Assistant einrichtest.

## Server

Der Server ist ein Node.js-Backend.

### Systemabhängigkeiten installieren

Du brauchst:

- Node.js 24 LTS ([Download](https://nodejs.org/en/download/) unter macOS).
- Node.js 24 LTS unter Ubuntu/Debian:

  ```bash
  curl -sLO https://deb.nodesource.com/nsolid_setup_deb.sh
  sudo bash nsolid_setup_deb.sh 24
  sudo apt install nodejs -y
  ```
Alternativ kannst du [nvm](https://github.com/nvm-sh/nvm) verwenden, um Node.js-Versionen zu installieren und zu verwalten.

- Build-Tools für die nativen Module (sie werden aus dem Quellcode kompiliert): `gcc`, `g++`, `make` und `python3`, dazu `libudev-dev` für die USB-Dienste. Unter Ubuntu/Debian: `sudo apt install build-essential python3 libudev-dev`.
- sqlite3 ([sqlite in Homebrew](https://formulae.brew.sh/formula/sqlite) unter macOS, `sudo apt install sqlite3` unter Ubuntu/Debian).
- OpenSSL ([OpenSSL 3 in Homebrew](https://formulae.brew.sh/formula/openssl@3) unter macOS, `sudo apt install openssl` unter Ubuntu/Debian).

### Das Git-Repository von Gladys klonen

```
git clone https://github.com/GladysAssistant/Gladys gladys && cd gladys
```

### NPM-Abhängigkeiten installieren

```
cd server
```

Da du beim Entwickeln wahrscheinlich nicht jede einzelne Integration brauchst, empfehlen wir dir, im Ordner `server` eine Datei `.env` mit folgendem Inhalt anzulegen:

```
INSTALL_SERVICES_SILENT_FAIL=true
```

So erstellst du die Datei `.env` mit diesem Inhalt:

```bash
echo "INSTALL_SERVICES_SILENT_FAIL=true" > .env
```

Danach kannst du die Abhängigkeiten des Servers installieren:

```
npm install
```


### Datenbankmigration ausführen

In der Entwicklung erstellt und migriert der Server seine Datenbank beim Start selbst, dieser Schritt ist also optional. Die Datenbank und alles, was daneben gespeichert wird (DuckDB-Zustände, Backups, Matter-Speicher), liegen im Ordner `server/gladys-data/`, den git ignoriert.

Um die Migration von Hand auszuführen:

```
npm run db-migrate:dev
```

### Server starten

```
npm start
```

Der Server sollte nun unter `http://localhost:1443` erreichbar sein.

## Server und Frontend zusammen starten

Sobald die Abhängigkeiten von `server` und `front` installiert sind, kannst du beide vom Stammverzeichnis des Git-Repositorys aus starten. Das verwendet `run-p`: Führe zuerst einmal `npm install` im Stammverzeichnis aus, dann:

```
npm start
```

Der Server ist unter `http://localhost:1443` erreichbar und das Frontend unter `http://localhost:1444`.

## Frontend

Führe im Stammverzeichnis des Git-Repositorys Folgendes aus:

```
cd front
```

### NPM-Abhängigkeiten installieren

```
npm install
```

### Frontend starten

```
npm start
```

Das Frontend sollte nun unter `http://localhost:1444` erreichbar sein.

## Servertests starten

Wechsle in den Ordner `server`.

Und führe aus:

```
npm test
```

Den Linter startest du mit:

```
npm run eslint
```

## Servertests nur für einen Service starten

Um die Tests nur für einen einzelnen Service auszuführen, wechsle in den Ordner `server` und führe folgenden Befehl aus:

```
npm run test-service --service=tasmota
```

## Beitragen

Lies vor dem Programmieren diese Dateien im Stammverzeichnis des [Gladys-Repositorys](https://github.com/GladysAssistant/Gladys):

- `docs/VISION.md`: eine Seite darüber, was Gladys ist, für wen es gedacht ist und welchen Prinzipien jede Änderung folgt. Wenn eine Entscheidung offen ist, entscheidet diese Seite.
- `AGENTS.md`: wie du das Projekt startest, welche Prüfungen vor einer Pull Request nötig sind (prettier, eslint, Tests mit 100 % Abdeckung der geänderten Zeilen, Übersetzungen, Build) und der Git-Workflow. Die Datei ist für Coding-Agenten geschrieben, gilt aber für alle.
- `docs/specs/`: die lebenden Spezifikationen der Funktionen. Lies die des Bereichs, in dem du arbeitest, und setze im Einklang mit ihr um. Dieser Ordner ist den Maintainern vorbehalten (siehe `.github/CODEOWNERS`): Ändere keine Spezifikation in einem Bugfix, Refactoring oder einer Textänderung. Eine Änderung des Designs oder eines Vertrags (Datenmodell, Route, Manifest-Feld...) ist ein Feature, das auf einen Maintainer wartet, der die Spezifikation in derselben Pull Request aktualisiert.
