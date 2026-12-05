---
id: setup-development-environment-mac-linux
title: Setup a Mac/Linux development environment
description: "Set up a Gladys Assistant development environment on Mac or Linux: install Node.js, the server backend and frontend to start contributing."
sidebar_label: Mac/Linux
---

You'll find below the instructions on how to setup a development environment for Gladys Assistant.

## Server

The server is a Node.js backend.

### Install system dependencies

You'll need:

- Node.js 24 LTS ([Download](https://nodejs.org/en/download/) on MacOs).
- Node.js 24 LTS on Ubuntu/Debian:

  ```bash
  curl -sLO https://deb.nodesource.com/nsolid_setup_deb.sh
  sudo bash nsolid_setup_deb.sh 24
  sudo apt install nodejs -y
  ```
Alternatively you can use [nvm](https://github.com/nvm-sh/nvm) to install and manage nodejs version.

- Build tools for the native modules (they are compiled from source): `gcc`, `g++`, `make` and `python3`, plus `libudev-dev` for the USB services. On Ubuntu/Debian: `sudo apt install build-essential python3 libudev-dev`.
- sqlite3 ([sqlite in Homebrew](https://formulae.brew.sh/formula/sqlite) on MacOS, `sudo apt install sqlite3` on Ubuntu/Debian).
- Openssl ([OpenSSL 3 in Homebrew](https://formulae.brew.sh/formula/openssl@3) on MacOS, `sudo apt install openssl` on Ubuntu/Debian).

### Clone Gladys Git repo

```
git clone https://github.com/GladysAssistant/Gladys gladys && cd gladys
```

### Install NPM dependencies

```
cd server
```

As you probaly don't need to run every single integration when developing, we recommend you create a `.env` file in the `server` folder with the following content:

```
INSTALL_SERVICES_SILENT_FAIL=true
```

To create the `.env` file with the previous content:

```bash
echo "INSTALL_SERVICES_SILENT_FAIL=true" > .env
```

Then you can install server dependencies:

```
npm install
```


### Run DB migration

In development, the server creates and migrates its database by itself when it starts, so this step is optional. The database and everything stored next to it (DuckDB states, backups, Matter storage) live in the `server/gladys-data/` folder, which git ignores.

To run the migration by hand:

```
npm run db-migrate:dev
```

### Start the server

```
npm start
```

The server should be accessible at `http://localhost:1443`.

## Start the server and the frontend together

Once the dependencies of `server` and `front` are installed, you can start both from the root of the git repo. This uses `run-p`: run `npm install` once at the root first, then:

```
npm start
```

The server is available at `http://localhost:1443` and the frontend at `http://localhost:1444`.

## Frontend

At the root of the git repo, do:

```
cd front
```

### Install NPM dependencies

```
npm install
```

### Start the frontend

```
npm start
```

The frontend should be accessible at `http://localhost:1444`.

## Start server tests

Go to the `server` folder.

And run:

```
npm test
```

You can run the linter with:

```
npm run eslint
```

## Start server tests only for one service

To run the tests just for one service, go to the `server` folder and run the command:

```
npm run test-service --service=tasmota
```

## Contributing

Before you code, read these files at the root of the [Gladys repository](https://github.com/GladysAssistant/Gladys):

- `docs/VISION.md`: one page on what Gladys is, who it is for and the principles every change follows. When a choice is open, this page decides.
- `AGENTS.md`: how to run the project, the checks to run before a pull request (prettier, eslint, tests with 100% coverage of the lines you change, translations, build) and the Git workflow. It is written for coding agents, but it applies to everyone.
- `docs/specs/`: the living specifications of the features. Read the one of the area you work in, and implement in line with it. This folder is reserved to the maintainers (see `.github/CODEOWNERS`): do not edit a spec in a bug fix, a refactor or a wording change. A change of the design or of a contract (data model, route, manifest field...) is a feature that waits for a maintainer, who updates the spec in the same pull request.
