---
id: deprecated-integrations
title: "Intégrations dépréciées et migration de vos appareils"
description: "Certaines intégrations natives de Gladys Assistant sont remplacées par des intégrations communautaires et seront supprimées début 2027. Lesquelles, et comment migrer appareils, historique et scènes."
sidebar_label: Intégrations dépréciées
keywords:
  - intégration dépréciée gladys
  - migrer des appareils
  - migration tuya philips hue netatmo
---

Depuis Gladys 5.3.7, certaines **intégrations natives sont dépréciées**. Elles n'évoluent plus et **seront supprimées de Gladys début 2027**. Chacune est remplacée par une [intégration communautaire](/fr/docs/integrations/community-integrations/) qui reprend ses fonctionnalités et continue d'être améliorée.

## Ce que vous voyez dans Gladys

Sur la page d'une intégration dépréciée, Gladys affiche un bandeau « Intégration dépréciée : migrez vers la nouvelle intégration », avec deux boutons : « Installer la nouvelle intégration » et « Lire la documentation de la nouvelle intégration ».

- **Vos appareils existants continuent de fonctionner** jusqu'à ce que vous les migriez.
- **Aucun nouvel appareil ne peut être ajouté** à une intégration dépréciée : les écrans de découverte affichent « L'ajout de nouveaux appareils est fermé » et renvoient vers le remplaçant. Ajoutez vos nouveaux appareils dans l'intégration qui la remplace.
- Chaque appareil déjà créé dans l'intégration dépréciée a un bouton **« Migrer »**. Il transfère l'**historique d'états**, les **scènes** et les **tableaux de bord** qui utilisent l'appareil vers un appareil de la nouvelle intégration, puis supprime l'ancien appareil.

## Migrer vos appareils

1. Installez l'intégration de remplacement (voir le tableau ci-dessous, ou cliquez sur « Installer la nouvelle intégration » dans le bandeau) et configurez-la.
2. Ajoutez vos appareils dans la nouvelle intégration, comme l'explique sa documentation. Le nouvel appareil doit exister avant la migration : si Gladys ne trouve aucun appareil d'une autre intégration, l'écran de migration vous demande de le créer d'abord.
3. Retournez dans l'intégration dépréciée, ouvrez la liste de ses appareils et cliquez sur « Migrer » sur un appareil.
4. Choisissez l'« Appareil de destination ». N'importe quel appareil d'une autre intégration convient, sauf l'appareil lui-même et les appareils de la même intégration.
5. Vérifiez la « Correspondance des fonctionnalités » : Gladys propose une correspondance pour chaque fonctionnalité de l'ancien appareil, que vous pouvez modifier ou régler sur « Ne pas migrer ». Des avertissements signalent que le type ou l'unité de deux fonctionnalités diffèrent (les valeurs sont déplacées sans conversion), ou qu'une fonctionnalité n'a pas de correspondance (son historique est supprimé, et les scènes et tableaux de bord qui l'utilisent ne sont pas mis à jour).
6. Cliquez sur « Migrer et supprimer l'ancien appareil ». Gladys déplace l'historique, réécrit les scènes et les tableaux de bord, puis supprime l'ancien appareil. Un récapitulatif indique combien d'états, de scènes et de tableaux de bord ont été déplacés.

Bon à savoir :

- Si les deux appareils ont enregistré des états sur la même période, seul l'historique **antérieur au premier état de l'appareil de destination** est déplacé, afin de ne rien compter en double.
- L'appareil de destination garde son nom, ses paramètres et sa pièce. S'il n'a pas de pièce, il prend celle de l'ancien appareil.
- Les scènes qui jouent une notification ou de la musique sur une enceinte sont redirigées vers l'appareil de destination : vérifiez qu'il sait jouer des notifications et qu'il utilise le même fournisseur de musique.
- Seul un administrateur peut migrer un appareil.
- La migration apparaît dans `Paramètres / Tâches` ([Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs/)). Si elle échoue, l'ancien appareil n'est pas supprimé : vous pouvez la relancer, seul ce qui reste à déplacer sera déplacé.

## Intégrations dépréciées et leur remplaçante

| Intégration dépréciée | Remplaçante |
| --- | --- |
| Broadlink | [Broadlink](/fr/docs/integrations/external/broadlink/) |
| CalDAV | [CalDAV](/fr/docs/integrations/external/caldav/) |
| CallMeBot | [CallMeBot](/fr/docs/integrations/external/callmebot/) |
| Free Mobile | [Free Mobile SMS](/fr/docs/integrations/external/free-mobile-sms/) |
| Google Cast | [Google Cast](/fr/docs/integrations/external/google-cast/) |
| MELCloud | [MELCloud](/fr/docs/integrations/external/melcloud/) |
| Netatmo | [Netatmo](/fr/docs/integrations/external/netatmo/) |
| Nextcloud Talk | [Nextcloud Talk](/fr/docs/integrations/external/nextcloud-talk/) |
| Node-RED | [Node-RED](/fr/docs/integrations/external/node-red/) |
| Nuki | [Nuki](/fr/docs/integrations/external/nuki/) |
| OpenWeather | [OpenWeather](/fr/docs/integrations/external/openweather/) |
| Philips Hue | [Philips Hue](/fr/docs/integrations/external/philips-hue/) |
| Sonoff / eWeLink | [Sonoff / eWeLink](/fr/docs/integrations/external/sonoff-ewelink/) |
| Sonos | [Sonos](/fr/docs/integrations/external/sonos/) |
| Tasmota | [Tasmota](/fr/docs/integrations/external/tasmota/) |
| Telegram | [Telegram](/fr/docs/integrations/external/telegram/) |
| TP-Link | [TP-Link Kasa](/fr/docs/integrations/external/tp-link-kasa/) |
| Tuya | [Tuya](/fr/docs/integrations/external/tuya/) |
| Xiaomi | Pas de remplaçante : associez vos capteurs à [Zigbee2MQTT](/fr/docs/integrations/zigbee2mqtt/), ou utilisez [Matter](/fr/docs/integrations/matter/) pour les produits compatibles |
| Z-Wave JS UI | [Z-Wave JS UI](/fr/docs/integrations/external/z-wave-js-ui/) |

Node-RED, CalDAV, CallMeBot, OpenWeather, Telegram, Nextcloud Talk et Free Mobile n'ont aucun appareil à migrer : installez la remplaçante et configurez-la, puis cessez d'utiliser l'intégration native.

- **Telegram** : désactiver l'intégration native arrête le bot Telegram et dissocie tous les utilisateurs de leur compte Telegram. Faites-le avant d'installer la nouvelle intégration.
- **Free Mobile** : dans vos scènes, l'action « Envoyer un sms » utilise toujours l'intégration native. Remplacez-la par une action « Envoyer un message » ciblant le canal Free Mobile SMS et l'utilisateur Gladys dont le compte est configuré.

:::note

AirPlay n'est pas déprécié : il reste une intégration native.

:::
