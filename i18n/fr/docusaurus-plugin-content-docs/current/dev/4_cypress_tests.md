---
id: cypress-tests
title: Faire tourner les tests Cypress dans Gladys
description: "Lancez les tests end-to-end Cypress du frontend de Gladys Assistant : démarrez le backend, lancez le frontend et exécutez la suite de tests."
sidebar_label: Les tests frontends
---

Nous utilisons [Cypress](https://www.cypress.io/) pour faire des tests frontend end-to-end.

## Lancer le backend

Dans le dossier `server`, exécutez :

```
npm run cypress
```

Cela va créer une base de donnée SQlite vide et lancer un backend.

## Ouvrir Cypress

Dans le dossier `front`, lancez un front Gladys :

```
npm run start:cypress
```

Puis, vous pouvez lancer Cypress :

```
npm run cypress:open
```

Ce qui va lancer l'application Electron Cypress.

Ensuite, vous pouvez lancer les tests dans votre navigateur :

![Cypress Electron app](../../../../../static/img/docs/en/dev/cypress-open.png)

## Lancer les tests en ligne de commande

Il est aussi possible de lancer Cypress en ligne de commande :

```
npm run cypress:run
```

## Raccourcis depuis la racine du dépôt

Depuis la racine du dépôt Gladys, pas besoin de deux terminaux. Ces raccourcis utilisent `run-p` : lancez d'abord une fois `npm install` à la racine du dépôt.

- `npm run start:cypress` lance ensemble le backend de test et le frontend ;
- `npm run cypress` fait la même chose, et ouvre l'application Cypress ;
- `npm run cypress:open` et `npm run cypress:run` lancent les scripts du dossier `front`.

Dans le dossier `front`, `npm run start:cypress` construit le frontend avec Vite avant de le servir sur `http://localhost:1444`, ce qui prend quelques minutes. `npm run start:cypress:dev` lance à la place le serveur de développement, avec rechargement à chaud, pendant que vous écrivez un test.

Chaque démarrage du backend de test (`npm run cypress` dans le dossier `server`) repart d'une base de données vide.

## Rejouer un job de la CI en local

Sur GitHub, les specs sont réparties entre plusieurs jobs Cypress, chacun avec son propre serveur Gladys sur une base neuve. Un job lance sa part des specs, donnée par `SPEC_SHARD="<job>/<nombre de jobs>"` (par exemple `1/2`), calculée par `front/cypress/split-specs.js`. Les specs d'inscription passent toujours en premier, dans le job 1.

Pour voir les specs d'un job, dans le dossier `front` :

```
node cypress/split-specs.js 1/2
```

Pour ne lancer que ces specs, dans le même ordre que la CI, démarrez un backend de test neuf, puis :

```
SPEC_SHARD=1/2 npm run cypress:run
```

Sous Windows, dans PowerShell : `$env:SPEC_SHARD="1/2"; npm run cypress:run`. Dans l'invite de commandes : `set SPEC_SHARD=1/2`, puis `npm run cypress:run`.
