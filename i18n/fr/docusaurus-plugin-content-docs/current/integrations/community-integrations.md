---
id: community-integrations
title: "Installer et gérer les intégrations communautaires"
description: "Installer, mettre à jour et désinstaller des intégrations communautaires dans Gladys Assistant : permissions demandées, mises à jour en un clic, onglets Supervision et Journaux."
sidebar_label: Intégrations communautaires
keywords:
  - intégrations communautaires gladys
  - installer une intégration externe
  - mettre à jour une intégration
---

Les intégrations communautaires sont publiées par des utilisateurs de Gladys, en dehors du cœur de Gladys. Chacune est un petit programme empaqueté dans un conteneur Docker, que Gladys exécute dans un bac à sable isolé. La liste se trouve dans [Toutes les intégrations](/fr/docs/integrations/), et vous les gérez depuis l'écran **Intégrations** de Gladys. Pour en créer une, consultez le [guide du développeur](/fr/docs/dev/external-integrations/).

Seul un administrateur peut installer, mettre à jour et désinstaller une intégration.

## Installer une intégration

1. Ouvrez **Intégrations**, trouvez l'intégration dans le catalogue (les intégrations communautaires portent un badge communauté) et cliquez sur sa carte.
2. Lisez l'écran d'installation : il présente tout ce que l'intégration déclare et vous demande d'approuver (voir la section suivante).
3. Cliquez sur « Installer ». Gladys télécharge l'image Docker, démarre le conteneur et génère l'interface de l'intégration : ses onglets pour les appareils, la découverte et la configuration. La documentation de l'intégration est accessible depuis le lien « Documentation ».

Pour installer une intégration qui n'est pas encore dans le catalogue, cliquez sur la carte « Installer depuis GitHub », collez l'« URL du dépôt GitHub » et cliquez sur « Installer ». Gladys lit le manifeste du dépôt et l'installe. Si le manifeste est invalide, les erreurs exactes sont listées.

Si une intégration ressemble à une autre instance d'une intégration déjà installée, Gladys vous prévient : deux instances peuvent se disputer le même compte cloud ou les mêmes appareils.

:::warning

Une intégration communautaire n'est pas maintenue par l'équipe Gladys et n'est pas relue. Elle s'exécute dans un conteneur isolé, mais elle peut quand même accéder au réseau : n'installez que des intégrations en lesquelles vous avez confiance. Les étoiles, l'ancienneté et la dernière mise à jour du dépôt sont affichées sur l'écran d'installation.

:::

## Permissions demandées à l'installation

L'écran d'installation liste ce que l'intégration demande. Les permissions déclarées sont affichées avant l'installation, jamais après :

- **Conteneurs additionnels** : certaines intégrations lancent des conteneurs supplémentaires (une base de données, un pont...). L'écran liste leur image, leurs limites et les ports qu'ils publient sur votre machine.
- **Matériel** : accès à du matériel de votre machine, comme des accélérateurs Coral, un GPU ou des périphériques vidéo. Pour chacun, l'écran indique si le matériel est « Détecté » ou « Non détecté », et vous accordez ou refusez chaque accès. Vous pouvez le modifier plus tard dans l'onglet « Supervision », avec « Enregistrer le matériel » : Gladys recrée les conteneurs concernés.
- **Demandes de découverte réseau** : les annonces réseau (mDNS, SSDP...) que Gladys capture pour le compte de l'intégration. Elle ne peut rien capturer d'autre.
- **Accès Wake-on-LAN** : la permission d'envoyer des paquets Wake-on-LAN sur votre réseau local.
- **Localisation** : l'accès aux coordonnées (latitude et longitude) des maisons configurées dans Gladys.
- **Webhooks Internet (Gladys Plus)** : l'intégration reçoit des événements depuis Internet via le relais Gladys Plus. Cela demande un abonnement Gladys Plus et une clé Open API, que vous saisissez dans l'intégration.

Selon son type, l'écran indique aussi ce que l'intégration ajoute à Gladys : widgets de tableau de bord, déclencheurs et actions de scènes, contrats d'énergie, un fournisseur de météo, de calendrier ou de voix, un canal de messagerie.

## Retrouver vos intégrations installées

Dans **Intégrations**, l'entrée « Installées » du menu liste les intégrations communautaires installées sur votre instance, avec leur statut. Sur les autres vues, le badge de statut n'apparaît que lorsqu'il y a quelque chose à surveiller (erreur, arrêt...).

## Mettre à jour une intégration

Gladys ne met jamais une intégration à jour toute seule : c'est vous qui décidez. Le catalogue est reconstruit toutes les heures puis mis en cache jusqu'à 30 minutes : une nouvelle version peut donc mettre jusqu'à 1 h 30 à être proposée.

Quand une mise à jour est disponible :

- un compteur apparaît à côté de **Intégrations** dans l'en-tête, et une entrée « À mettre à jour » apparaît dans le menu du catalogue ;
- la carte de l'intégration affiche la version installée et la version proposée, avec un bouton « Mettre à jour ». La mise à jour s'exécute sur place, et la carte vous indique le résultat ;
- l'onglet « Supervision » de l'intégration affiche un bandeau avec la version proposée.

Chaque numéro de version renvoie vers le journal des modifications de l'intégration sur GitHub.

Pour tout mettre à jour en un clic, ouvrez « À mettre à jour » et cliquez sur « Tout mettre à jour ». Les intégrations sont mises à jour l'une après l'autre : chaque conteneur redémarre sur sa nouvelle version. Gardez le catalogue ouvert jusqu'à la fin (vous pouvez changer de vue, mais quitter le catalogue arrête les mises à jour restantes). Si une mise à jour échoue, les autres continuent, et celles qui ont échoué sont listées pour que vous puissiez les ouvrir et lire leurs logs.

Si la nouvelle version exige un Gladys plus récent, la carte indique « nécessite Gladys » avec la version, et ne propose pas de bouton « Mettre à jour » : mettez d'abord Gladys à jour. Si une mise à jour ne peut pas installer la dernière version (manifeste invalide, image pas encore publiée), Gladys vous indique quelle version a été ignorée et pourquoi.

### Forcer la mise à jour

Si vous savez qu'une version est publiée mais qu'elle n'est pas encore proposée, ouvrez l'onglet « Supervision » et cliquez sur « Forcer la mise à jour ». Gladys vérifie la dernière version publiée, télécharge à nouveau l'image Docker et recrée le conteneur. C'est aussi utile pour débloquer un conteneur en panne : quand aucune version plus récente n'existe, l'image de la version installée est téléchargée à nouveau.

## Onglet Supervision

L'onglet « Supervision » d'une intégration (réservé aux administrateurs) affiche :

- le statut du conteneur, et le statut de connexion publié par l'intégration ;
- la version installée, l'image Docker, le dépôt, et depuis quand le conteneur tourne ;
- les boutons « Démarrer », « Arrêter » et « Redémarrer » ;
- pour les intégrations à conteneurs additionnels : l'état de chacun, un lien « Ouvrir » pour chaque port publié, et la section « Matériel » ;
- « Mettre à jour » ou « Forcer la mise à jour », et « Désinstaller ».

## Onglet Journaux

Chaque intégration tourne dans son propre conteneur et a ses propres logs, dans l'onglet « Journaux » : cliquez sur « Rafraîchir » pour les recharger, et utilisez le sélecteur « Conteneur » pour lire les logs d'un conteneur additionnel. Pour les envoyer afin d'obtenir de l'aide, consultez [Comment télécharger les logs de Gladys Assistant](/fr/docs/installation/logs/).

## Désinstaller une intégration

Ouvrez l'onglet « Supervision », cliquez sur « Désinstaller » et confirmez avec « Oui, désinstaller ». Le conteneur et la configuration de l'intégration sont supprimés. Les appareils qu'elle a créés restent dans Gladys jusqu'à ce que vous les supprimiez.

Gladys vous prévient quand la désinstallation a d'autres conséquences : les calendriers créés par une intégration de calendrier sont supprimés, les contrats d'énergie tarifés par l'intégration ne sont plus tarifés (leurs coûts existants sont conservés), et l'assistant repasse sur Gladys Plus si l'intégration était son fournisseur d'IA.
