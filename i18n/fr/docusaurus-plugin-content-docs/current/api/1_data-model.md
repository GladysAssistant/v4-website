---
id: data-model
title: Modélisation DB
description: "Le modèle de données de Gladys Assistant : tables SQLite par thème, relations, et où sont stockés les états des capteurs (DuckDB), pour les développeurs qui bâtissent sur Gladys."
sidebar_label: Modélisation
---

Gladys stocke ses données dans deux fichiers, côte à côte dans le dossier de données (`server/gladys-data/` en développement) :

- une base **SQLite** (`gladys-production.db` par défaut) contient tout ce qui est décrit ci-dessous : utilisateurs, maisons, appareils, scènes, tableaux de bord, réglages...
- une base **DuckDB** (même nom, extension `.duckdb`) contient les **états des capteurs** (`t_device_feature_state`) : une ligne par valeur, avec le `device_feature_id`, la `value` et la date `created_at`. DuckDB est conçue pour les agrégations rapides derrière les graphiques. Les agrégats par heure, jour et mois (`t_device_feature_state_aggregate`) restent dans SQLite.

La valeur courante d'une fonctionnalité est aussi conservée sur la fonctionnalité elle-même (`last_value`, `last_value_string`, `last_value_changed`) : lire l'état courant n'a donc jamais besoin de l'historique.

Les modèles sont dans [`server/models`](https://github.com/GladysAssistant/Gladys/tree/master/server/models), dans le dépôt de Gladys, et chaque table est préfixée par `t_`. La plupart des objets ont un `selector`, un identifiant lisible et unique utilisé par l'API REST.

## Maisons, pièces et utilisateurs

| Table | Contenu | Relations |
| --- | --- | --- |
| `t_house` | Une maison : nom, coordonnées, mode d'alarme, code d'alarme et délai avant armement. | A plusieurs pièces et utilisateurs. |
| `t_room` | Une pièce d'une maison. | Appartient à une maison, a plusieurs appareils. |
| `t_area` | Une zone de la carte : coordonnées, rayon et couleur. | |
| `t_user` | Un compte : nom, email, langue, rôle, hash du mot de passe, préférences d'unités, dernière position connue. | Appartient à une maison, a plusieurs sessions, positions, événements de vie et messages. |
| `t_session` | Une session de connexion ou une clé d'API : hash du jeton, portée, validité, dernière activité. | Appartient à un utilisateur (et à une maison). |
| `t_location` | Une position envoyée par le téléphone d'un utilisateur. | Appartient à un utilisateur. |
| `t_life_event` | Un événement de vie d'un utilisateur : sommeil, présence à la maison, travail. | Appartient à un utilisateur et à une maison. |
| `t_message` | Un message du chat entre utilisateurs ou avec l'assistant, appels d'outils compris. | Appartient à un expéditeur et à un destinataire. |

## Appareils

| Table | Contenu | Relations |
| --- | --- | --- |
| `t_service` | Une intégration (interne ou externe) : nom, version, statut, et pour une intégration externe son manifeste et son conteneur. | A plusieurs appareils, peut appartenir à un pod. |
| `t_pod` | Un pod, rattaché à une pièce, auquel des services peuvent appartenir. | Appartient à une pièce. |
| `t_device` | Un appareil : nom, modèle, `external_id`, réglages d'interrogation. | Appartient à un service et à une pièce, a plusieurs fonctionnalités et paramètres. |
| `t_device_param` | Un réglage libre clé/valeur d'un appareil. | Appartient à un appareil. |
| `t_device_feature` | Un capteur ou un actionneur d'un appareil : catégorie, type, unité, min et max, lecture seule, conservation de l'historique, dernière valeur. | Appartient à un appareil, peut avoir une fonctionnalité parente d'énergie. |
| `t_device_feature_supported_option` | Une option acceptée par une fonctionnalité (modes, sources, préréglages) : valeur, libellé et ordre. | Appartient à une fonctionnalité. |
| `t_device_feature_state` | L'historique des valeurs d'une fonctionnalité (dans DuckDB). | Appartient à une fonctionnalité. |
| `t_device_feature_state_aggregate` | Les agrégats par heure, jour et mois utilisés par les graphiques. | Appartient à une fonctionnalité. |

## Scènes, tableaux de bord et thermostats

| Table | Contenu | Relations |
| --- | --- | --- |
| `t_scene` | Une scène : nom, description, icône, `active`, `triggers` et `actions` stockés en JSON. | A plusieurs étiquettes. |
| `t_tag_scene` | Une étiquette de scène. | Appartient à une scène. |
| `t_dashboard` | Un tableau de bord : type, visibilité, icône, fond et ses `boxes` (sections et widgets) en JSON. | Appartient à un utilisateur. |
| `t_dashboard_asset` | Une image utilisée par un tableau de bord (un fond, un widget photo). | Appartient à un tableau de bord. |
| `t_thermostat_schedule` | Une programmation hebdomadaire de thermostat. | Appartient à une maison. |
| `t_thermostat_schedule_transition` | Un changement de préréglage à un jour de la semaine et une heure. | Appartient à une programmation. |
| `t_thermostat_schedule_device` | Les thermostats pilotés par une programmation. | Relie une programmation et un appareil. |
| `t_script` | Un script. | |

## Énergie

| Table | Contenu | Relations |
| --- | --- | --- |
| `t_energy_contract` | Un contrat d'énergie : compteur électrique, sens, période de validité, devise, puissance souscrite, modèle et sa définition tarifaire. | Appartient à un appareil compteur et, éventuellement, au service qui fournit le modèle. |
| `t_tariff_calendar` | Un calendrier tarifaire fourni par une intégration (jours pleins et creux, par exemple). | Appartient à un service, a plusieurs entrées. |
| `t_tariff_calendar_entry` | Une valeur d'un calendrier à partir d'une date donnée. | Appartient à un calendrier. |
| `t_energy_price` | L'ancienne table des prix, conservée pour les contrats pas encore migrés. | Appartient à un appareil compteur. |

## Autres

| Table | Contenu | Relations |
| --- | --- | --- |
| `t_calendar` | Un calendrier (local ou synchronisé par une intégration), partagé ou non. | Appartient à un utilisateur et à un service, a plusieurs événements. |
| `t_calendar_event` | Un événement d'un calendrier : nom, début, fin, lieu. | Appartient à un calendrier. |
| `t_variable` | Un réglage ou un secret, par service et éventuellement par utilisateur. | Appartient à un service et à un utilisateur. |
| `t_job` | Une tâche en arrière-plan : type, statut, progression. | |
