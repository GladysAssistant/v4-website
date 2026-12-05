---
id: chat
title: "Discuter avec Gladys"
description: "Parlez à Gladys en langage naturel depuis la page Discussion : envoyez un message, choisissez le modèle IA, dictez à la voix et suivez le travail de l'IA."
sidebar_label: Discussion
---

La page **Discussion** sert à parler à Gladys par écrit. Vous demandez quelque chose avec vos mots (« éteins les lumières du salon », « quelle est la température dans la chambre ? ») et Gladys répond. Voir la [page IA](/fr/docs/integrations/openai) pour ce que l'IA sait faire.

Vous la trouvez dans le menu principal : `Discussion`.

![La page Discussion, avec une conversation avec Gladys](../../../../../static/img/docs/fr/using-gladys/chat/chat-page.webp)

## Avant de commencer

Le chat a besoin d'une IA pour répondre. Deux possibilités :

- [Gladys Plus](/fr/docs/plus/intro), avec le [plan Plus](/fr/docs/plus/plans) : l'IA est incluse.
- Un fournisseur d'IA externe, choisi dans l'intégration IA (voir la [page IA](/fr/docs/integrations/openai)).

Sans l'un des deux, la page Discussion affiche une courte présentation de Gladys Plus à la place de la conversation.

## Envoyer un message

Tapez votre message dans le champ en bas, puis appuyez sur Entrée ou cliquez sur le bouton d'envoi. Maj + Entrée ajoute un retour à la ligne. Le champ grandit avec votre texte, jusqu'à environ 11 lignes.

Le bouton d'envoi reste désactivé tant que le champ est vide. Pendant l'envoi, « Envoi en cours ... » s'affiche.

Quand l'IA utilise un outil pour répondre (par exemple lire un appareil ou créer une scène), une petite carte apparaît dans la conversation avec le nom de l'outil et un statut, « Utilisé » ou « Erreur ». Cliquez sur « Afficher les détails » pour voir le détail, « Masquer les détails » pour le replier.

## Indicateur « Gladys réfléchit »

Pendant que l'IA prépare une réponse, l'avatar de Gladys tourne sous le dernier message et une courte phrase change toutes les quelques secondes (« Je réfléchis… », « Je cogite… »). Au bout de quelques secondes, un compteur de temps écoulé apparaît. Une longue réponse, avec plusieurs appels d'outils ou une scène à créer, ne ressemble jamais à un chat figé. L'indicateur s'affiche aussi quand une scène pose une question à l'IA (voir l'[action Demander à l'IA](/fr/docs/scenes/ask-ai-action)).

## Choisir le modèle IA

Avec le plan Plus de Gladys Plus et sans fournisseur d'IA externe, un sélecteur « Modèle IA » apparaît au-dessus du champ de message.

- « Auto » laisse Gladys choisir le modèle. C'est le choix par défaut.
- Chaque autre modèle est affiché avec un niveau de prix : « € économique · €€ moyen · €€€ premium ».

Le choix s'applique aux messages envoyés depuis cette page, et revient sur « Auto » quand vous rechargez la page. Avec un fournisseur d'IA externe, le sélecteur est masqué : le fournisseur utilise son propre modèle.

## Dicter un message

Avec Gladys Plus configuré sur le plan Plus et un navigateur capable d'enregistrer le micro, un bouton microphone apparaît dans le champ de message.

1. Cliquez sur le bouton (« Dicter un message ») et parlez. Gladys enregistre jusqu'à ce que vous vous arrêtiez de parler.
2. Cliquez à nouveau sur le bouton (« Arrêter la dictée ») pour terminer l'enregistrement vous-même, ou annulez-le (« Annuler la dictée »).
3. La transcription est ajoutée au champ. Elle n'est pas envoyée automatiquement : relisez-la, corrigez-la si besoin, puis envoyez.

Le champ est en lecture seule pendant la dictée. En cas de problème, un message d'erreur en donne la raison (micro refusé, aucun micro, aucune voix détectée, Gladys Plus non connecté ou suspendu).

Votre navigateur demande l'accès au micro la première fois. L'enregistrement vocal ne fonctionne qu'en connexion sécurisée (HTTPS ou localhost) : [Gladys Plus](/fr/docs/plus/intro) vous en fournit une.

## Pages liées

- [IA](/fr/docs/integrations/openai)
- [Widget assistant vocal](/fr/docs/dashboard/voice-assistant)
- [Activité](/fr/docs/using-gladys/activity)
