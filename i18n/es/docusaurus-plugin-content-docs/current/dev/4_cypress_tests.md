---
id: cypress-tests
title: Ejecutar los tests de Cypress en Gladys
description: "Ejecuta los tests end-to-end del frontend con Cypress en Gladys Assistant: inicia el backend, lanza el frontend y ejecuta la batería de tests."
sidebar_label: Tests del frontend
---

Usamos [Cypress](https://www.cypress.io/) para los tests end-to-end del frontend.

## Iniciar el backend

En la carpeta `server`, ejecuta:

```
npm run cypress
```

Esto creará una nueva base de datos SQLite solo para los tests e iniciará el backend.

## Abrir Cypress

En la carpeta `front`, inicia el frontend de Gladys:

```
npm run start:cypress
```

A continuación, puedes abrir la aplicación de Cypress:

```
npm run cypress:open
```

Esto abrirá la aplicación Electron de Cypress.

Desde ahí, puedes lanzar los tests manualmente y verlos ejecutarse en un navegador:

![Aplicación Electron de Cypress](../../../../../static/img/docs/en/dev/cypress-open.png)

## Ejecutar los tests en la línea de comandos

Puedes ejecutar los tests de Cypress en la línea de comandos con:

```
npm run cypress:run
```

## Atajos desde la raíz del repositorio

Desde la raíz del repositorio de Gladys, no necesitas dos terminales. Estos atajos usan `run-p`: ejecuta primero una vez `npm install` en la raíz del repositorio.

- `npm run start:cypress` arranca juntos el backend de pruebas y el frontend;
- `npm run cypress` hace lo mismo y abre la aplicación de Cypress;
- `npm run cypress:open` y `npm run cypress:run` ejecutan los scripts de la carpeta `front`.

En la carpeta `front`, `npm run start:cypress` construye el frontend con Vite antes de servirlo en `http://localhost:1444`, lo que tarda unos minutos. `npm run start:cypress:dev` arranca en su lugar el servidor de desarrollo, con recarga en caliente, mientras escribes un test.

Cada arranque del backend de pruebas (`npm run cypress` en la carpeta `server`) empieza con una base de datos vacía.

## Repetir un job de la CI en local

En GitHub, las specs se reparten entre varios jobs de Cypress, cada uno con su propio servidor Gladys sobre una base de datos nueva. Un job ejecuta su parte de las specs, indicada por `SPEC_SHARD="<job>/<número de jobs>"` (por ejemplo `1/2`) y calculada por `front/cypress/split-specs.js`. Las specs de registro siempre van primero, en el job 1.

Para ver las specs de un job, en la carpeta `front`:

```
node cypress/split-specs.js 1/2
```

Para ejecutar solo esas specs, en el mismo orden que la CI, arranca un backend de pruebas nuevo y luego:

```
SPEC_SHARD=1/2 npm run cypress:run
```

En Windows, en PowerShell: `$env:SPEC_SHARD="1/2"; npm run cypress:run`. En el símbolo del sistema: `set SPEC_SHARD=1/2` y luego `npm run cypress:run`.
