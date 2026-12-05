---
id: plans
title: "Les offres Gladys Plus : Lite et Plus"
description: "Gladys Plus existe en deux offres, Lite et Plus. Découvrez les fonctionnalités de chacune, et ce que fait Gladys quand une fonction Plus est refusée ou l'abonnement suspendu."
sidebar_label: Offres (Lite et Plus)
---

Gladys Plus existe en deux offres : **Lite** et **Plus**. L'offre Plus inclut tout ce que contient Lite, et ajoute les fonctionnalités qui demandent plus de ressources de notre côté (sauvegardes, IA, caméras...). Pour les tarifs, qui dépendent de votre région, consultez la [page Gladys Plus](/fr/plus/).

## Ce que contient chaque offre

### Lite

- [L'accès à distance chiffré de bout en bout](/fr/docs/plus/intro).
- Une alerte par email quand votre Gladys est hors ligne.
- [Google Home](/fr/docs/integrations/google-home) et Amazon Alexa.
- L'[Open API](/fr/docs/plus/open-api).
- Le [serveur MCP](/fr/docs/integrations/mcp).
- Des comptes pour toute la famille : [invitez les personnes de votre foyer](/fr/docs/plus/account).

### Plus

Tout ce que contient Lite, et en plus :

- Les [sauvegardes quotidiennes chiffrées](/fr/docs/plus/backups).
- Le streaming des caméras à distance.
- L'[IA](/fr/docs/integrations/openai) de Gladys Plus : le chat, l'assistant vocal et le résumé hebdomadaire.
- La synthèse vocale (la voix de Gladys Plus) et la reconnaissance vocale.
- L'intégration Enedis (consommation électrique, France).

Une intégration d'IA ou de synthèse vocale installée depuis le catalogue d'intégrations fonctionne en local : elle n'a pas besoin d'abonnement Gladys Plus.

## Quand une fonction Plus est appelée

Chaque fonction Plus passe par une vérification côté Gladys Plus. Il existe deux refus différents :

- **Votre compte est sur l'offre Lite** : la fonction ne fait simplement pas partie de votre offre. Gladys Plus refuse la requête avec une erreur 403. Rien n'est suspendu, et vos fonctions Lite continuent de marcher. Pour l'obtenir, il vous faut l'offre Plus : consultez la [page Gladys Plus](/fr/plus/).
- **Votre abonnement Plus n'est pas actif** (paiement échoué, abonnement résilié) : Gladys Plus répond avec une erreur 402, « paiement requis ». Les comptes en période d'essai sont considérés comme actifs.

## Ce qui se passe dans Gladys quand l'abonnement est suspendu

Quand Gladys Plus répond 402 à une fonction Plus, votre instance marque l'abonnement comme suspendu, et retient depuis quand (la variable système `GLADYS_GATEWAY_PAYMENT_REQUIRED_SINCE`). À partir de là :

- Gladys refuse localement les appels Plus avec une erreur 402, sans recontacter Gladys Plus. Par exemple, la saisie vocale du chat et le widget assistant vocal affichent « Votre abonnement Gladys Plus est suspendu : un paiement est requis. L'assistant vocal est en pause jusqu'à régularisation. »
- Les sauvegardes, la synchronisation Enedis et les fonctions d'IA sont en pause. Rien n'est perdu.
- Un message « Gladys Plus suspendu » s'affiche, avec les boutons « Mettre à jour mon moyen de paiement » et « Vérifier l'abonnement ». Les administrateurs de votre Gladys reçoivent aussi un message.

Le verrou se lève automatiquement : votre instance revérifie une fois par jour, et vous pouvez cliquer vous-même sur « Revérifier » (ou « Vérifier l'abonnement »). Une fois le paiement reçu, il peut s'écouler quelques minutes avant qu'il soit pris en compte. Quand l'abonnement redevient actif, les administrateurs sont prévenus et tout reprend.

Pour régler un problème de paiement, consultez [Compte et abonnement](/fr/docs/plus/account).
