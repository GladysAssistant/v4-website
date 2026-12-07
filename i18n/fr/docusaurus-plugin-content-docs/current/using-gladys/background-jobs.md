---
id: background-jobs
title: "Tâches en arrière-plan"
description: "La page Tâches liste ce que Gladys exécute en arrière-plan (sauvegardes, nettoyage des données, migrations, calculs d'énergie) avec statut, progression et erreurs, pour comprendre ce qui s'est passé."
sidebar_label: Tâches en arrière-plan
---

La page **Tâches en arrière-plan** liste ce que Gladys exécute toute seule en arrière-plan : sauvegardes, nettoyage de la base de données, migrations d'appareils, calculs du coût de l'énergie... Elle est un peu plus technique que le reste de Gladys. Venez-y quand quelque chose semble anormal et que vous voulez savoir ce qui s'est passé.

Vous la trouvez dans `Paramètres / Tâches`. Seuls les administrateurs peuvent l'ouvrir.

![Les tâches en arrière-plan dans les paramètres](../../../../../static/img/docs/fr/using-gladys/background-jobs/background-tasks-settings.webp)

## La liste

Les tâches sont listées de la plus récente à la plus ancienne, 15 par page : utilisez « Précédent » et « Suivant » pour parcourir. Chaque ligne indique :

- le « Type » de la tâche, par exemple « Sauvegarde Gladys Plus », « Nettoyage de la base de données », « Migration vers DuckDb », « Migration d'appareil », ou la synchronisation Enedis ;
- des détails quand la tâche en a : l'appareil concerné, le nombre d'états déplacés ou supprimés, la durée, l'étape en cours d'une migration ;
- le « Statut » : un « Succès » vert, un « Echec » rouge, ou la progression en pourcentage pendant l'exécution.

Une tâche en échec affiche son message d'erreur. Une tâche purgée avec le message « Gladys Assistant a redémarré alors que cette tâche était en cours » n'a pas forcément échoué : elle a été interrompue par un redémarrage, ce qui est normal.

## Ce que vous y verrez

- **Sauvegardes Gladys Plus** : une tâche par tentative, avec l'erreur d'une sauvegarde en échec. Voir [Sauvegardes](/fr/docs/using-gladys/backups).
- **Nettoyage et agrégation des états des appareils** : l'agrégation horaire, quotidienne et mensuelle des capteurs, la purge des états plus anciens que la durée de conservation réglée dans les [Paramètres système](/fr/docs/using-gladys/system-settings), et le nettoyage des états orphelins.
- **Tâches de base de données** : le nettoyage SQLite, la migration DuckDB et la purge des états SQLite, lancés depuis les [Paramètres système](/fr/docs/using-gladys/system-settings).
- **Migration d'appareil** : la progression d'une [migration d'appareil](/fr/docs/using-gladys/devices), étape par étape. Si votre connexion se coupe pendant une migration, elle continue : suivez-la ici.
- **Énergie** : le calcul du coût, de la consommation et de la production d'énergie.
- **Intégrations** : par exemple les sauvegardes Zigbee2MQTT et Matter, l'installation de Zigbee2MQTT, ou la synchronisation Enedis.

## Pages liées

- [Paramètres système](/fr/docs/using-gladys/system-settings)
- [Sauvegardes](/fr/docs/using-gladys/backups)
- [Appareils](/fr/docs/using-gladys/devices)
