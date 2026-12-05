---
id: openai
title: Utiliser l'IA pour contrôler sa maison connectée
sidebar_label: IA
description: "Pilotez votre domotique Gladys en langage naturel avec des modèles d'IA open-weight hébergés en France (Scaleway). Via le chat, Telegram ou l'assistant vocal. Inclus dans Gladys Plus, ou avec le fournisseur d'IA de votre choix."
---

Gladys peut piloter votre maison connectée en langage naturel. Il n'y a pas de liste de commandes fixes : parlez à Gladys comme à une personne, l'IA comprend et agit.

Par défaut, cette fonctionnalité s'appuie sur des **modèles d'IA open-weight** hébergés sur un **cloud souverain européen** (Scaleway, France) via [Gladys Plus](/fr/plus/). L'inférence IA reste en Europe, dans une infrastructure opérée sous RGPD. Depuis Gladys 5.3, vous pouvez aussi choisir un autre fournisseur d'IA, avec ou sans Gladys Plus.

## Prérequis

Gladys a besoin d'un fournisseur d'IA. Vous avez deux possibilités :

- **Gladys Plus** (par défaut) : l'IA est incluse dans l'abonnement **Gladys Plus** (formule Plus). Elle est activée automatiquement dès que votre instance est connectée à Gladys Plus. [Créez votre compte](/fr/plus/) si ce n'est pas encore fait.
- **Une intégration « Fournisseur d'IA »** (depuis Gladys 5.3) : installez-en une depuis le [catalogue des intégrations assistants vocaux et IA](/fr/docs/integrations/?category=assistants), par exemple [Claude](/fr/docs/integrations/external/claude-ai/), [Mistral AI](/fr/docs/integrations/external/mistral-ai/), [OpenAI](/fr/docs/integrations/external/openai/), ou un modèle qui tourne sur votre propre machine avec [LocalAI](/fr/docs/integrations/external/local-ai/). Configurez-la sur sa page d'intégration (le modèle, et une clé d'API si le fournisseur en demande une), puis allez dans `Intégrations / Intelligence Artificielle` et choisissez-la dans « Fournisseur utilisé pour les requêtes d'IA ». La discussion, l'action « Demander à l'IA » des scènes et le bilan hebdomadaire de la maison passent alors par ce fournisseur, **sans abonnement Gladys Plus**.

:::warning
Un fournisseur d'IA reçoit toutes les conversations avec l'assistant (messages, historique, états des appareils, images du chat), et ses réponses déclenchent des actions dans votre maison. S'il est en panne, les requêtes d'IA échouent : elles ne sont jamais redirigées vers Gladys Plus.
:::

Les annonces des scènes sur vos enceintes fonctionnent de la même façon : dans « Voix (fournisseur de synthèse vocale) », gardez Gladys Plus ou choisissez une intégration de synthèse vocale du catalogue. Selon l'intégration, la voix est générée sur votre propre machine (avec [Piper](/fr/docs/integrations/external/piper-wyoming/), par exemple) ou par un service cloud, qui reçoit alors le texte de vos annonces.

Vous pouvez parler à Gladys depuis :

- L'onglet **Discussion**
- L'[intégration Telegram](/fr/docs/integrations/external/telegram/)
- Le widget [Assistant vocal](/fr/docs/dashboard/voice-assistant) sur le tableau de bord (il nécessite Gladys Plus)

## Comment ça fonctionne ?

Derrière le capot, Gladys s'appuie sur des grands modèles de langage (LLM) qui comprennent le langage naturel. Pas besoin d'apprendre une liste de commandes fixes : décrivez ce que vous voulez avec vos mots, Gladys se charge de comprendre.

Le LLM comprend un large éventail de demandes : piloter des appareils, lire des capteurs, lancer ou créer des scènes, analyser des images de caméra, demander des conseils, et bien plus encore. Plus vous avez d'appareils dans Gladys, plus Gladys peut faire de choses pour vous.

## Exemples

- « Allume la lumière dans la cuisine »
- « Quelle température fait-il dans le jardin ? »
- « Montre-moi la caméra du salon »
- « Lance le mode Cinéma »
- « Crée une scène qui éteint toutes les lumières à 23 h tous les soirs »
- « Qui a inventé l'ampoule électrique ? »

Ce ne sont que des exemples pour vous lancer. En pratique, vous pouvez demander presque tout ce qui touche à votre maison ou au quotidien. N'hésitez pas à expérimenter.

## Où sont traitées mes données ?

Les modèles open-weight utilisés par Gladys Plus sont hébergés par Scaleway dans des data centers français. Vos requêtes sont traitées en Europe.

Si vous avez choisi un autre fournisseur d'IA, vos conversations lui sont envoyées et traitées selon ses propres conditions. Avec un modèle qui tourne sur votre propre machine, l'IA traite vos demandes chez vous, mais un message envoyé par Telegram passe toujours par les serveurs de Telegram.

En savoir plus sur la [page Gladys Plus](/fr/plus/) et dans la [documentation Gladys Plus](/fr/docs/plus/intro).
