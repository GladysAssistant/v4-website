---
id: gladys-started-trigger
title: Déclencheur au démarrage de Gladys
description: "Lancez une scène Gladys Assistant à chaque démarrage ou redémarrage de Gladys, une fois toutes les intégrations prêtes : rétablir un état, notifier, lancer une routine."
sidebar_label: Gladys démarre
---

Le déclencheur « Gladys démarre » lance une scène à chaque démarrage ou redémarrage de Gladys : après une mise à jour, un redémarrage de la machine, ou un redémarrage du conteneur Gladys.

Vous le trouvez dans la catégorie « Avancé » du sélecteur de déclencheurs. Il n'a aucun paramètre.

## Quand se lance-t-il ?

La scène se lance une fois toutes les intégrations démarrées : les intégrations utilisées par votre scène (Zigbee2MQTT, MQTT, messagerie…) sont donc prêtes quand la première action s'exécute.

## Exemples

- Vous envoyer un message à chaque redémarrage de Gladys, pour être au courant d'un redémarrage inattendu après une coupure de courant. Voir [Envoyer un message](/fr/docs/scenes/send-a-message-action).
- Remettre certains appareils dans un état connu après un redémarrage.
- Appeler un service externe avec une [requête HTTP](/fr/docs/scenes/http-request).

:::note
La scène doit être activée pour se lancer. Comme toute scène, elle peut aussi être combinée avec d'autres déclencheurs.
:::
