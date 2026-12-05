---
id: mqtt-message-trigger
title: Déclencheur de message MQTT reçu
description: "Lancez une scène Gladys Assistant quand un message arrive sur un topic MQTT, avec un message attendu facultatif et les jokers + et #."
sidebar_label: Message MQTT reçu
---

Le déclencheur « Recevoir un message MQTT » lance une scène quand un message arrive sur un topic MQTT. Il permet à un appareil DIY, un script ou un autre système de lancer une scène dans Gladys en publiant simplement un message.

Vous le trouvez dans la catégorie « Avancé » du sélecteur de déclencheurs.

## Prérequis

L'[intégration MQTT](/fr/docs/integrations/mqtt) doit être installée et connectée à votre broker MQTT. Gladys écoute le topic du déclencheur grâce à cette connexion.

## Paramètres

- **Topic** : le topic MQTT à écouter. Il peut contenir les jokers MQTT :
  - `+` correspond à exactement un niveau : `home/+/button` correspond à `home/kitchen/button` et `home/garage/button`.
  - `#` correspond à tous les niveaux restants, et ne peut être que le dernier niveau : `home/#` correspond à `home/kitchen/button` et `home/garage/door/state`.
- **Message** : le message attendu par la scène. Le message doit être exactement identique à celui saisi. Laissez le champ vide pour lancer la scène quel que soit le message.

## Exemple

Un bouton construit avec un ESP8266 publie `pressed` sur le topic `home/doorbell`. Pour recevoir une notification dans Gladys quand cela arrive :

1. Créez une scène et ajoutez un déclencheur « Recevoir un message MQTT ».
2. Saisissez le topic `home/doorbell` et le message `pressed`.
3. Ajoutez une action, par exemple [Envoyer un message](/fr/docs/scenes/send-a-message-action).

Pour publier un message dans l'autre sens, depuis une scène, voir [Envoyer un message MQTT](/fr/docs/scenes/send-mqtt-message-action).

:::note
La scène doit être activée pour se lancer.
:::
