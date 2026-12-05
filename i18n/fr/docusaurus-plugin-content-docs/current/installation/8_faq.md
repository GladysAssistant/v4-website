---
id: faq
title: FAQ
description: "Questions fréquentes sur Gladys Assistant : comment mettre à jour Gladys, qui utilise Gladys et comment contribuer au projet open-source."
sidebar_label: FAQ
---

## Comment mettre à jour Gladys ?

Si vous avez installé Gladys avec [Gladys Assistant OS](/fr/docs/installation/mini-pc/), vous n'avez rien à faire : Gladys se met à jour toute seule.

Si vous avez installé Gladys vous-même avec Docker, nous recommandons l'utilisation de [Watchtower](https://github.com/nicholas-fedor/watchtower), un conteneur Docker qui fonctionne en parallèle de Gladys et vérifie régulièrement si une nouvelle mise à jour est disponible, puis met à jour le conteneur automatiquement. Vous trouverez la commande exacte à lancer dans le [guide d'installation Docker](/fr/docs/installation/docker/#mise-à-jour-automatique-avec-watchtower).

## Où sont les logs de Gladys ?

Vous pouvez les télécharger en un clic depuis **Paramètres > Système > Télécharger les logs**, sans ligne de commande. Voir [comment télécharger les logs de Gladys](/fr/docs/installation/logs).

## Quelque chose ne fonctionne pas, par où commencer ?

Consultez la [page de dépannage](/fr/docs/installation/troubleshooting) : elle couvre les problèmes les plus fréquents, du mini-PC qui ne démarre pas sur la clé USB au mot de passe oublié, en passant par la mise à jour qui échoue ou le dongle Zigbee non détecté.

## Qui utilise Gladys Assistant ?

Le Gladys Assistant actuel est né avec la version 4, sortie en [novembre 2020](/fr/blog/lancement-gladys-assistant-4/), et est développé activement depuis, avec une nouvelle version toutes les quelques semaines. [Gladys Assistant 5](/fr/blog/gladys-assistant-5) est sorti en août 2026.

Gladys Assistant est utilisé par une grande variété d'utilisateurs :

- **Des débutants complets**, souhaitant automatiser leur maison avec un outil simple, puissant et respectueux de leur vie privée.
- **Des développeurs**, fascinés par l'idée de coder pour leur maison et qui contribuent activement à ce projet open-source.
- **Des professionnels**, gérant des parcs de capteurs impressionnants (Oui, nous parlons de vous [@Terdious](https://community.gladysassistant.com/u/terdious/summary) 😛).

## Comment contribuer au projet ?

Gladys Assistant est entièrement open-source et disponible sur [GitHub](https://github.com/GladysAssistant/gladys). Toute contribution est la bienvenue ! 🙂

Si vous souhaitez contribuer, nous vous invitons à en discuter sur [la communauté](https://community.gladysassistant.com/) avant de vous lancer. Cela permet d'éviter les doublons et de discuter des spécifications avec les autres développeurs afin de s'assurer que votre travail s'insère parfaitement dans le projet.

## Quelle est la philosophie du projet ?

L'objectif de Gladys Assistant est de proposer un logiciel de domotique :

- **Respectueux de la vie privée** : Toutes les données sont stockées en local, chez l'utilisateur.
- **Simple à utiliser** : L'expérience utilisateur est notre priorité absolue. Chaque fonctionnalité est soigneusement pensée avant d'être développée.
- **Esthétique** : L'interface soignée de Gladys Assistant est une signature du projet. Nous consacrons du temps à maintenir un design fluide et agréable.
- **Performant** : Gladys doit supporter une charge importante sans compromettre la réactivité de l'interface.
- **Léger** : Nous optimisons en permanence l'empreinte système de Gladys en sélectionnant avec soin nos dépendances.
- **Stable** : Nous garantissons des mises à jour continues et sans accroc, permettant une utilisation fluide sur le long terme.
- **Sécurisé** : Nous appliquons les meilleures pratiques pour assurer la sécurité de Gladys et utilisons des processus automatisés afin de prévenir toute régression de sécurité dans chaque version.
