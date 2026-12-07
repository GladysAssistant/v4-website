---
id: devices
title: "Page Appareils : lister, exporter et migrer vos appareils"
description: "La page Appareils liste tous les appareils de votre instance Gladys : recherche, filtres, appareils très bavards, export CSV de l'historique et migration d'un appareil."
sidebar_label: Appareils
---

La page **Appareils** liste **tous les appareils de votre instance** au même endroit, quelle que soit leur intégration. Elle a été ajoutée dans Gladys 4.86. Avant, il fallait parcourir chaque intégration pour voir ses appareils.

Vous la trouvez dans le menu principal : `Appareils`.

![La page Appareils et la liste des appareils](../../../../../static/img/docs/fr/using-gladys/devices/devices-page.webp)

## Trouver un appareil

Chaque ligne affiche le nom de l'appareil et son sélecteur, sa pièce, son intégration et une icône par fonctionnalité. Le nombre d'appareils affichés est indiqué sous le titre.

- **Recherche** : tapez une partie du nom dans « Rechercher des appareils ».
- **Pièce** : choisissez une pièce, « Toutes les pièces », ou « Aucune pièce » pour retrouver les appareils pas encore placés dans une pièce (voir [Maisons et pièces](/fr/docs/using-gladys/houses-and-rooms)).
- **Intégration** : choisissez une intégration, ou gardez « Toutes les intégrations ». La liste sépare les « Intégrations natives » et les « Intégrations communautaires ».
- **Tri** : « A - Z » ou « Z - A ». « Les plus bavards d'abord » est aussi proposé quand Gladys dispose des statistiques (voir plus bas).

## Modifier un appareil

Cliquez sur le nom de l'appareil pour l'ouvrir dans son intégration (pour les intégrations qui ont une page pour cela), où vous pouvez le renommer, changer sa pièce, ses fonctionnalités ou ses réglages. Chaque intégration a son propre écran d'appareil : voir la page de votre [intégration](/fr/docs/integrations/).

## Repérer les appareils très bavards

Chaque état enregistré dans l'historique alourdit la base de données. Quand certains appareils enregistrent beaucoup d'états, un bandeau indique combien ils sont et quelle part de l'historique ils représentent ces dernières heures : un appareil est signalé « Très bavard » quand l'une de ses fonctionnalités enregistre un très grand nombre d'états sur une courte période. Cliquez sur « Afficher uniquement ces appareils » pour les lister, et sur « Afficher tous les appareils » pour revenir.

Si vous n'avez pas besoin de l'historique d'un tel appareil, désactivez-le depuis la page de l'appareil dans son intégration : la base reste plus légère. Voir les [Paramètres système](/fr/docs/using-gladys/system-settings) pour le nettoyage automatique de l'historique.

## Exporter l'historique en CSV

Pour tout appareil qui conserve un historique, un bouton « Exporter en CSV » ouvre une fenêtre pour télécharger son historique, afin de l'analyser dans un tableur.

1. Choisissez les « Fonctionnalités à exporter ». Elles sont toutes sélectionnées par défaut.
2. Choisissez la « Période », de « Du » à « Au ». Par défaut, les 30 derniers jours. La date de fin est incluse.
3. Cliquez sur « Exporter ». Un compteur indique le nombre d'états exportés. Vous pouvez annuler à tout moment.

Un appareil dont aucune fonctionnalité ne conserve d'historique n'a pas de bouton d'export.

## Migrer un appareil vers une autre intégration

Plusieurs intégrations natives sont [dépréciées](/fr/docs/integrations/deprecated-integrations), au profit d'une [intégration communautaire](/fr/docs/integrations/community-integrations) ou d'un autre moyen de connecter l'appareil (MQTT, Zigbee2MQTT, Matter...). Si vous recréez vos appareils dans la nouvelle intégration, vous perdez l'historique, les scènes et les tableaux de bord qui les utilisent. Le bouton **Migrer** déplace tout cela vers le nouvel appareil en un clic.

Le bouton se trouve sur les appareils des intégrations dépréciées, dans la page de l'intégration. Pour migrer un appareil :

1. Créez d'abord l'appareil de destination dans sa nouvelle intégration, et laissez-le tourner un moment.
2. Cliquez sur « Migrer » sur l'ancien appareil et choisissez l'« Appareil de destination » : n'importe quel appareil d'une autre intégration convient, regroupé par intégration et par pièce.
3. Vérifiez la « Correspondance des fonctionnalités » : Gladys propose une correspondance entre les fonctionnalités des deux appareils (même catégorie, même type, même unité). Ajustez une ligne, ou choisissez « Ne pas migrer » pour laisser une fonctionnalité de côté. Des avertissements signalent quand les types ou les unités diffèrent (les valeurs sont déplacées sans conversion), quand une fonctionnalité n'a pas de correspondance (son historique est supprimé, et les scènes et tableaux de bord qui l'utilisent ne sont pas mis à jour), et quand une scène qui joue des notifications ou de la musique sur l'ancien appareil risque de ne pas fonctionner sur le nouveau.
4. Cliquez sur « Migrer et supprimer l'ancien appareil ».

Gladys alors :

- déplace l'historique des états des fonctionnalités associées vers la destination. Si les deux appareils ont enregistré des états sur la même période, seul l'historique plus ancien que le premier état de la destination est déplacé, pour que rien ne soit compté deux fois ;
- réécrit les scènes et tableaux de bord de tous les utilisateurs qui utilisaient l'ancien appareil, ainsi que les contrats d'énergie et les réglages de thermostat qui le référençaient ;
- donne à la destination la pièce de l'ancien appareil, si la destination n'en avait pas ;
- supprime l'ancien appareil.

Un compte rendu indique le nombre d'états déplacés et de scènes et tableaux de bord mis à jour. Un gros historique peut prendre du temps : la progression est visible dans les [Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs). Si la connexion se coupe pendant la migration, elle continue sur le serveur : vérifiez la page des tâches et la liste des appareils avant de réessayer. Relancer ne déplace que ce qui reste. Seul un administrateur peut migrer un appareil.

## Pages liées

- [Activité](/fr/docs/using-gladys/activity)
- [Maisons et pièces](/fr/docs/using-gladys/houses-and-rooms)
- [Intégrations dépréciées](/fr/docs/integrations/deprecated-integrations)
