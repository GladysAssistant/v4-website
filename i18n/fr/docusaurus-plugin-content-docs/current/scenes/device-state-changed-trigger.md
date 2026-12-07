---
id: device-state-changed-trigger
title: Déclencher une scène lorsque l'état d'un appareil change
description: "Déclenchez une scène Gladys Assistant quand l'état d'un appareil change, comme une baisse de température ou une lampe qui s'allume, avec des conditions personnalisées."
sidebar_label: Déclencheur sur l'état d'un appareil
---

Imaginons que vous vouliez faire une scène qui effectue une action si la température descend en dessous de 20°C dans une pièce.

Pour cela, vous avez besoin d'un déclencheur "changement d'état de l'appareil".

Cliquez sur "Nouveau déclencheur", puis sélectionnez "Changement d'état de l'appareil" :

![Déclencher une scène lorsque l'état d'un appareil change](../../../../../static/img/docs/fr/scenes/device-state-changed-trigger/device-state-changed-trigger-1.jpg)

Ensuite, sélectionnez la fonctionnalité de l'appareil que vous souhaitez "surveiller".

Par exemple, dans notre cas, nous allons sélectionner un capteur de température dans la cuisine :

![Déclencher une scène lorsque l'état d'un appareil change](../../../../../static/img/docs/fr/scenes/device-state-changed-trigger/device-state-changed-trigger-2.jpg)

Ensuite, vous pouvez ajouter sous quelle condition ce déclencheur doit exécuter la scène.

Dans notre cas, nous voulons que la scène soit exécutée si "La température soit moins que 20°C" :

![Déclencher une scène lorsque l'état d'un appareil change](../../../../../static/img/docs/fr/scenes/device-state-changed-trigger/device-state-changed-trigger-3.jpg)

Suivant le type d'appareil que vous sélectionnez dans ce déclencheur, l'interface s'adapte. Par exemple, si vous voulez exécuter une scène "quand la lumière de la cuisine s'allume", votre interface ressemblera à ça :

![Déclencher une scène lorsque l'état d'un appareil change](../../../../../static/img/docs/fr/scenes/device-state-changed-trigger/device-state-changed-trigger-4.jpg)

## Surveiller plusieurs appareils

Vous pouvez sélectionner plusieurs fonctionnalités du même type dans un même déclencheur : la scène démarre dès que l'une d'elles remplit la condition. Par exemple, un seul déclencheur peut surveiller tous les capteurs d'ouverture de la maison.

Pour savoir quel appareil a lancé la scène, utilisez les variables du déclencheur (nom de l'appareil, nom de la fonctionnalité, nouvelle valeur, valeur précédente) : voir les [variables de scène](/fr/docs/scenes/variables).

## Réagir à n'importe quel changement

Au lieu d'une condition sur la valeur, vous pouvez cocher « Démarrer la scène à chaque changement d'état, quelle que soit la valeur ». La scène démarre alors quand l'appareil envoie sa première valeur, ou une valeur différente de la précédente, y compris les petites variations d'un capteur. Cette option n'est pas proposée pour les fonctionnalités qui se comportent déjà comme un évènement, comme un clic de bouton ou une sonnette.

## Attendre avant de lancer la scène

Cochez « Exécuter la scène après que la condition ait été valide pendant : » et saisissez une durée en secondes ou en minutes. La scène ne se lance que si la condition reste valide pendant toute la durée. Par exemple : lancer la scène si la porte est restée ouverte 30 secondes. Cette option n'est pas disponible avec « à chaque changement d'état ».
