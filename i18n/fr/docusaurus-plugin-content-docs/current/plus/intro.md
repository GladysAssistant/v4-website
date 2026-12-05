---
id: intro
title: Gladys Plus
description: "Découvrez Gladys Plus : accès distant chiffré, sauvegardes quotidiennes, Open API, IA open-weight, serveur MCP et Google Home pour votre maison Gladys Assistant."
sidebar_label: Intro
---

[Gladys Plus](/fr/plus/) est un service additionnel créé et maintenu par [Pierre-Gilles Leymarie](https://twitter.com/pierregillesl), fondateur du projet.

Ce service est entièrement optionnel, il est tout à fait possible d'utiliser Gladys complètement gratuitement sans ce service.

L'objectif de ce service est de proposer des fonctionnalités assez pratiques à des utilisateurs qui préfèrent du clé en main, facile à utiliser pour toute la famille, et sécurisé par défaut.

Gladys Plus existe en deux offres, **Lite** et **Plus**. Chaque fonctionnalité ci-dessous indique l'offre à laquelle elle appartient, voir [Les offres Lite et Plus](/fr/docs/plus/plans) pour le détail.

J'ai fait une vidéo sur YouTube où je présente comment fonctionne Gladys Plus:

<div class="youtubeVideoContainerInBlog">
<iframe src="https://www.youtube.com/embed/TmjrBeufjyo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

## Les fonctionnalités proposées

### Accès à distance chiffré de bout en bout (Lite)

Nous savons tous en domotique qu'il est compliqué d'accéder à sa configuration locale à distance.

Vous devez soit ouvrir votre réseau à l'extérieur d'Internet, soit configurer un VPN sur votre réseau local.

Les deux options ne sont pas parfaites: la première n'est pas sécurisée, car votre instance locale devient disponible en ligne et peut être piratée. L'option VPN est pénible à configurer, à utiliser et à maintenir.

Le "Gladys Gateway", fait parti du package Gladys Plus, et est disponible à [plus.gladysassistant.com](https://plus.gladysassistant.com), c'est un tunnel chiffré de bout en bout qui transmet les requêtes faites sur le client web à votre instance locale sans compromettre votre vie privée car le trafic est chiffré de bout en bout.

### Sauvegardes chiffrées quotidiennes (Plus)

Perdre ses données domotiques en raison d'une panne de disque ou d'une mauvaise configuration n'est jamais marrant.

Nous fournissons un service de sauvegarde chiffré, entièrement automatisé, afin que vous puissiez restaurer votre instance à tout moment, n'importe où.

### API ouverte du monde extérieur (Lite)

Parfois, nous voulons envoyer une requête API à notre instance locale Gladys pour envoyer de nouvelles données de capteurs, ou des données de localisation Owntracks par exemple. L'Open API de Gladys Plus permet cela :)

### Modèles d'IA open-weight (Plus)

Parlez à Gladys en langage naturel depuis le chat, Telegram, ou le widget [Assistant vocal](/fr/docs/dashboard/voice-assistant) sur le tableau de bord. Propulsé par des LLM hébergés par Scaleway dans des data centers français, sans liste de commandes fixes. Depuis Gladys 5.3, l'assistant peut aussi utiliser un autre fournisseur d'IA, sans Gladys Plus. Consultez la [documentation de l'intégration IA](/fr/docs/integrations/openai).

### Serveur MCP (Lite)

Connectez des agents IA compatibles (Claude Desktop, Perplexity, etc.) à votre domotique. Consultez la [documentation MCP](/fr/docs/integrations/mcp).

### Compatibilité avec Google Home (Lite)

Google Home est une intégration particulière.

Malheureusement, Google Home est un produit 100% Cloud, et Google demande à ce que ses partenaires soient eux aussi hébergés dans le Cloud.

Ainsi, contrairement aux autres intégrations qui peuvent fonctionner entièrement localement, Google Home par nature ne peut fonctionner qu'en passant par une intégration approuvée par Google, et hébergée dans le cloud.

Afin de permettre à la communauté Gladys d'utiliser Google Home avec Gladys, nous avons développé notre propre intégration Google Home, via cette passerelle web Gladys Plus.

Plus d'informations dans [la documentation](/fr/docs/integrations/google-home).

### Compatibilité avec Amazon Alexa (Lite)

Comme Google Home, Alexa fonctionne dans le cloud. Gladys Plus permet de contrôler vos appareils avec Alexa. Consultez la [documentation Alexa](/fr/docs/integrations/alexa).

### Streaming des caméras à distance (Plus)

Regardez vos caméras en direct depuis l'extérieur de chez vous, à travers le tunnel chiffré. Consultez la [documentation des caméras](/fr/docs/integrations/camera).

### Intégration Enedis (Plus)

Récupérez votre consommation électrique depuis votre compteur Linky, en France. Consultez la [documentation Enedis](/fr/docs/integrations/enedis).

### Voix de Gladys

Gladys Plus fournit la synthèse vocale (la voix des annonces et des réponses de l'assistant vocal) et la reconnaissance vocale (Plus). Une intégration de synthèse vocale du catalogue peut aussi générer la voix en local, sans abonnement.

### Alerte par email quand Gladys est hors ligne (Lite)

Gladys Plus envoie un email aux administrateurs de votre compte quand votre Gladys reste injoignable plus longtemps que le délai que vous choisissez (coupure de courant, box internet en panne...), puis à nouveau quand elle est revenue en ligne.

### Comptes pour toute la famille (Lite)

Invitez les personnes de votre foyer sur votre compte Gladys Plus, pour que chacune puisse utiliser Gladys à distance avec son propre identifiant. Consultez [Compte et abonnement](/fr/docs/plus/account).

### Résumé hebdomadaire par IA (Plus)

Chaque semaine, Gladys envoie aux administrateurs un résumé de votre maison : confort, énergie, maintenance et conseils. Il se règle dans l'intégration Intelligence artificielle. Consultez la [documentation de l'intégration IA](/fr/docs/integrations/openai).

### Santé des sauvegardes (Plus)

Si vos sauvegardes échouent, Gladys affiche un avertissement dans les réglages des sauvegardes et prévient les administrateurs dans le chat. Consultez [Sauvegardes](/fr/docs/plus/backups).
