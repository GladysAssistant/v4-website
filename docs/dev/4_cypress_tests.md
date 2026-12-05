---
id: cypress-tests
title: Run Cypress tests in Gladys
description: "Run Cypress end-to-end frontend tests in Gladys Assistant: start the backend, launch the frontend and execute the test suite."
sidebar_label: Frontend tests
---

We use [Cypress](https://www.cypress.io/) for end-to-end frontend testing.

## Start the backend

In the `server` folder, run:

```
npm run cypress
```

This will create a new SQlite database just for tests, and start the backend.

## Open Cypress

In the `front` folder, start Gladys frontend:

```
npm run start:cypress
```

Then you can open the Cypress app:

```
npm run cypress:open
```

This will open the Cypress Electron app.

From there, you can start tests manually to see tests running in a browser:

![Cypress Electron app](../../static/img/docs/en/dev/cypress-open.png)

## Running tests in the CLI

You can run Cypress tests in the CLI by doing

```
npm run cypress:run
```

## Shortcuts from the root of the repository

From the root of the Gladys repository, you don't need two terminals. These shortcuts use `run-p`: run `npm install` once at the root of the repository first.

- `npm run start:cypress` starts the test backend and the frontend together;
- `npm run cypress` does the same, and opens the Cypress app;
- `npm run cypress:open` and `npm run cypress:run` run the scripts of the `front` folder.

In the `front` folder, `npm run start:cypress` builds the frontend with Vite before serving it on `http://localhost:1444`, which takes a few minutes. `npm run start:cypress:dev` starts the development server instead, with hot reload, while you write a test.

Each start of the test backend (`npm run cypress` in the `server` folder) begins with an empty database.

## Replay a CI job locally

On GitHub, the specs are split between several Cypress jobs, each with its own Gladys server on a fresh database. A job runs its share of the specs, given by `SPEC_SHARD="<job>/<number of jobs>"` (for example `1/2`), computed by `front/cypress/split-specs.js`. The signup specs always run first, in job 1.

To see the specs of a job, in the `front` folder:

```
node cypress/split-specs.js 1/2
```

To run only these specs, in the same order as the CI, start a fresh test backend, then:

```
SPEC_SHARD=1/2 npm run cypress:run
```

On Windows, in PowerShell: `$env:SPEC_SHARD="1/2"; npm run cypress:run`. In the Command Prompt: `set SPEC_SHARD=1/2`, then `npm run cypress:run`.
