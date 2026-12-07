---
id: actions
title: "Widget Actions rapides"
description: "Ajoutez des boutons d'actions rapides à votre dashboard Gladys Assistant pour lancer une scène, basculer un interrupteur ou ouvrir et fermer des volets en un clic."
sidebar_label: Actions rapides
---

Le widget « Actions rapides » affiche une rangée de boutons compacts sur le dashboard. Chaque bouton fait une chose quand vous appuyez dessus :

- **Démarrer une scène** : la scène est lancée. Le bouton affiche une courte confirmation.
- **Contrôler un appareil** : un interrupteur est basculé (allumé devient éteint, éteint devient allumé), ou un volet ou un rideau reçoit une commande : ouvrir, stop ou fermer.

Un bouton qui contrôle un appareil est mis en évidence tant que l'appareil est allumé (ou que le volet est dans l'état de la commande), et se met à jour en direct. Chaque bouton affiche une icône, issue de la scène ou du type d'appareil. Depuis Gladys 5.0.

Si une commande ne peut pas être envoyée, le bouton revient au dernier état connu et Gladys indique la raison.

![Un widget Actions rapides avec des scènes, des lumières et un volet](../../../../../static/img/docs/fr/dashboard/actions/actions-widget.webp)

## Prérequis

Vous devez avoir au moins une scène, ou un appareil qui peut être allumé et éteint (ou un volet/rideau).

## Configuration

Allez sur le dashboard, passez en mode édition et ajoutez le widget « Actions rapides ». Le fonctionnement général de l'édition est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Le widget a les options suivantes :

- **Nom du widget (optionnel)** : un titre affiché au-dessus des boutons (par exemple « Volets » ou « Lumières »).

Cliquez ensuite sur « Ajouter une action » pour chaque bouton. Chaque action a :

- **Type d'action** : « Démarrer une scène » ou « Contrôler un appareil ».
- **Scène** (pour « Démarrer une scène ») : la scène à lancer.
- **Fonctionnalité de l'appareil** (pour « Contrôler un appareil ») : la fonctionnalité à contrôler. Seules les fonctionnalités que Gladys sait commander sont proposées : les interrupteurs marche/arrêt modifiables et les états de volets ou de rideaux. Les capteurs, thermostats et variateurs ne sont pas proposés.
- **Commande** (pour un volet ou un rideau) : « Ouvrir », « Stop » ou « Fermer ». Ajoutez une action par commande pour obtenir trois boutons.
- **Libellé du bouton (optionnel)** : le texte du bouton. Par défaut, Gladys utilise le nom de la scène ou de l'appareil.

Le bouton corbeille d'une action la supprime. Cliquez sur « Enregistrer » pour appliquer.

## Limites

Un widget accueille au maximum 20 actions. Au-delà, l'éditeur vous demande d'en supprimer une avant d'en ajouter une nouvelle.
