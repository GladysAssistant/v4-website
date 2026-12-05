---
id: setup-development-environment-mac-linux
title: Mettre en place un environnement de développement sous Mac/Linux
description: "Installez un environnement de développement Gladys Assistant sur Mac ou Linux : Node.js, le serveur backend et le frontend pour commencer à contribuer."
sidebar_label: Mac/Linux
---

Vous trouverez ici les instructions pour mettre en place un environnement de développemment Gladys.

## Le backend

Le backend est une serveur Node.js.

### Installer les dépendances systèmes nécessaires

Comme prérequis système, il vous faut :

- Node.js 24 LTS ([Télécharger](https://nodejs.org/en/download/)) sur MacOs.
  Sur Ubuntu/Debian :
```bash
curl -sLO https://deb.nodesource.com/nsolid_setup_deb.sh
sudo bash nsolid_setup_deb.sh 24
sudo apt install nodejs -y
```

Alternative, vous pouvez utilisez [nvm](https://github.com/nvm-sh/nvm) pour installer et gérer les versions de nodejs installées.

- Les outils de compilation des modules natifs (ils sont compilés depuis les sources) : `gcc`, `g++`, `make` et `python3`, plus `libudev-dev` pour les services USB. Sur Ubuntu/Debian : `sudo apt install build-essential python3 libudev-dev`.
- sqlite3 ([sqlite Homebrew](https://formulae.brew.sh/formula/sqlite) sur MacOS, `sudo apt install sqlite3` sur Ubuntu/Debian).
- openssl ([OpenSSL 3 Homebrew](https://formulae.brew.sh/formula/openssl@3) sur MacOS, `sudo apt install openssl` sur Ubuntu/Debian).

### Cloner le repo Gladys

```
git clone https://github.com/GladysAssistant/Gladys gladys && cd gladys
```

### Installer les dépendances NPM serveurs

```
cd server
```

Lorsque vous installez les dépendances serveurs, Gladys va installer toutes les dépendances, y compris celles des intégrations.

Lorsque vous développez sur votre machine, vous n'avez pas forcément besoin d'installer toutes les intégrations, nous vous recommandons de créer un fichier `.env` dans le dossier `server` avec le contenu suivant :

```
INSTALL_SERVICES_SILENT_FAIL=true
```

Pour créer le fichier `.env` avec le contenu précédent :

```bash
echo "INSTALL_SERVICES_SILENT_FAIL=true" > .env
```

Ce qui va indiquer à Gladys que l'installation des intégrations n'est pas obligatoire pour développer.

Ensuite lancez :

```
npm install
```

### Lancer la migration de DB

En développement, le serveur crée et migre lui-même sa base de données au démarrage : cette étape est donc facultative. La base et tout ce qui est stocké à côté (états DuckDB, sauvegardes, stockage Matter) se trouvent dans le dossier `server/gladys-data/`, ignoré par git.

Pour lancer la migration à la main :

```
npm run db-migrate:dev
```

### Démarrer le serveur

```
npm start
```

Le serveur devrait être accessible à `http://localhost:1443`.

## Démarrer le serveur et le frontend ensemble

Une fois les dépendances de `server` et de `front` installées, vous pouvez démarrer les deux depuis la racine du dépôt git. Cela utilise `run-p` : lancez d'abord une fois `npm install` à la racine, puis :

```
npm start
```

Le serveur est accessible sur `http://localhost:1443` et le frontend sur `http://localhost:1444`.

## Le frontend

A la racine du repo git, faites :

```
cd front
```

### Installer les dépendances

```
npm install
```

### Démarrer le frontend

```
npm start
```

Le frontend devrait être accessible à `http://localhost:1444`.

## Lancer les tests serveurs

Placez vous dans le dossier `server`.

Lancez :

```
npm test
```

Ce qui va lancer les tests mochas.

Pour faire tourner le linter :

```
npm run eslint
```

## Lancer les tests d'un seul service

Pour lancer les tests d'un seul service, placez vous dans le dossier `server`, et lancez la commande :

```
npm run test-service --service=tasmota
```

## Contribuer

Avant de coder, lisez ces fichiers à la racine du [dépôt de Gladys](https://github.com/GladysAssistant/Gladys) :

- `docs/VISION.md` : une page sur ce qu'est Gladys, à qui il s'adresse et les principes que suit chaque changement. Quand un choix est ouvert, cette page tranche.
- `AGENTS.md` : comment lancer le projet, les vérifications à faire avant une pull request (prettier, eslint, tests avec 100 % de couverture des lignes modifiées, traductions, build) et le workflow Git. Il est écrit pour les agents de code, mais il vaut pour tout le monde.
- `docs/specs/` : les spécifications vivantes des fonctionnalités. Lisez celle de la zone sur laquelle vous travaillez et implémentez en cohérence avec elle. Ce dossier est réservé aux mainteneurs (voir `.github/CODEOWNERS`) : ne modifiez pas une spec dans un correctif de bug, un refactor ou un changement de texte. Un changement de conception ou de contrat (modèle de données, route, champ de manifeste...) est une fonctionnalité qui attend un mainteneur, qui met à jour la spec dans la même pull request.
