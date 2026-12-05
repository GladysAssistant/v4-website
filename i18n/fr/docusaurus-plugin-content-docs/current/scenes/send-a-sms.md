---
id: send-a-sms-action
title: Envoyer un SMS
description: "Envoyez un SMS sur votre téléphone dans une scène Gladys Assistant avec l'opérateur Free Mobile, et injectez des valeurs de capteurs et des variables dans le message."
sidebar_label: Envoyer un SMS
---

:::warning Action dépréciée

L'action « Envoyer un sms » est dépréciée. Elle repose sur l'intégration native Free Mobile, elle aussi dépréciée et qui sera supprimée de Gladys début 2027. Dans l'éditeur de scènes, l'action affiche un badge « Dépréciée ».

**Que faire à la place :**

1. Installez l'intégration communautaire [Free Mobile SMS](/fr/docs/integrations/external/free-mobile-sms).
2. Dans cette intégration, renseignez vos identifiants Free Mobile dans le bloc « Mon compte » de l'onglet « Configuration ».
3. Dans vos scènes, remplacez l'action « Envoyer un sms » par une action « Envoyer un message », ciblant le canal Free Mobile SMS et l'utilisateur Gladys dont le compte est configuré. Voir [Envoyer un message](/fr/docs/scenes/send-a-message-action).

**Ce qui arrive aux scènes existantes :** elles ne sont ni modifiées ni supprimées, et l'action reste disponible dans le sélecteur. Tant que l'intégration native Free Mobile est présente, l'action envoie toujours le SMS. Une fois l'intégration supprimée, l'action ne fait plus rien : la scène continue de s'exécuter et les actions suivantes sont exécutées, mais aucun SMS n'est envoyé. Remplacez l'action avant cette échéance.

:::

Cette action vous permet d'envoyer un SMS sur votre téléphone portable via l'opérateur mobile français [Free Mobile](https://mobile.free.fr) dans une scène.

## Exemple simple

Pour envoyer un SMS, c'est très simple, créez une action "Envoyer un SMS" dans une scène.

![Envoyer un message](../../../../../static/img/docs/fr/scenes/send-a-sms-action/send-a-sms.png)

## Injecter une variable dans un message

Imaginons que vous voulez vous envoyer une alerte quand la température est trop basse chez vous.

Vous voulez injecter la valeur de la température actuelle dans le message, afin de savoir la valeur de température actuelle.

Pour cela, vous devez dans votre scène ajouter une action "Récupérer le dernier état" puis vous sélectionnez le capteur que vous voulez requêter.

![Récupérer valeur capteur](../../../../../static/img/docs/fr/scenes/send-a-sms-action/get-device-value.jpg)

Ensuite, plus loin dans la scène, vous pouvez ajouter une action "Envoyer un SMS" et dans le message vous tapez `{{ ` puis vous sélectionnez la variable précédemment définie.

![Envoyer un message avec variable injectée](../../../../../static/img/docs/fr/scenes/send-a-sms-action/inject-variable-demo.png)

Lorsque la scène s'exécutera, vous devriez récupérer la valeur dans votre message 🥳
