---
id: devices
title: Afficher ses appareils sur le tableau de bord
description: "Pilotez vos appareils et affichez les valeurs de vos capteurs directement depuis le tableau de bord de Gladys Assistant avec le widget Appareils."
sidebar_label: Appareils
---

Dans Gladys Assistant, vous pouvez contrôler vos appareils directement depuis le tableau de bord, et afficher les valeurs de vos capteurs dans l'interface.

## Pré-requis

Vous devez avoir ajouté au moins quelques appareils à Gladys, sinon cela a peu d'intérêt 😄

## Configuration

Ouvrez le tableau de bord et [ajoutez un widget](/fr/docs/dashboard/intro#modifier-le-tableau-de-bord).

Sélectionnez le widget "Appareils", et cliquez sur le bouton +.

![Ajouter le widget appareils à Gladys](../../../../../static/img/docs/fr/dashboard/devices/select-widget.png)

Sélectionnez les appareils que vous voulez afficher. Un nouveau widget « Appareils » s'ouvre directement sur le sélecteur d'appareils :

- recherche par nom, et filtre par pièce ;
- les appareils sont listés par pièce, avec des suggestions en premier : les appareils du même type que ceux déjà dans le widget, et les principales caractéristiques des appareils ajoutés ces 7 derniers jours ;
- une lumière tient en une seule ligne. La cocher prend toute la lumière.

Les caractéristiques déjà dans le widget sont cochées : vous pouvez ajouter et retirer des appareils en une seule fois, puis valider.

Une fois les appareils choisis, les réglages du widget les affichent sous forme de liste. Cliquez sur une ligne pour lui donner un nom d'affichage (sinon Gladys utilise un nom par défaut), la monter ou la descendre, ou la retirer du widget. Réordonnez les lignes en faisant glisser leur poignée. Après avoir retiré un appareil, « Annuler » est proposé pendant quelques secondes. Le nom du widget est optionnel.

Cliquez sur "Sauvegarder".

![Le widget appareils](../../../../../static/img/articles/gladys-assistant-5-3-3/01-devices-widget-fr.webp)

## Utilisation

Vous pouvez maintenant voir vos appareils sur le tableau de bord, voir leurs dernières valeurs si c'est un capteur, ou contrôler directement vos appareils.

![Appareils](../../../../../static/img/docs/fr/dashboard/devices/devices-with-value.png)

## Lumières

Les commandes d'une même lumière (allumer/éteindre, luminosité, couleur, température de couleur) sont regroupées sur une seule ligne : la teinte de la lampe, son nom, son état et un interrupteur. Cliquez sur la ligne pour ouvrir le panneau de la lumière : allumage, luminosité, roue de couleur et préréglages, température de couleur. La couleur est appliquée quand vous levez le doigt de la roue.

Une lumière qui n'a qu'une caractéristique allumer/éteindre garde un simple interrupteur.

## Faire dire un texte à un appareil

Depuis Gladys 5.3.5, un appareil capable de lire un texte à voix haute (une enceinte, par exemple) a un bouton « Annoncer… » dans le widget. Cliquez dessus, saisissez le texte (« Texte à dire... ») puis cliquez sur « Envoyer », ou appuyez sur Entrée. Gladys confirme avec « Annonce envoyée à ... ».

Si l'annonce échoue, votre texte est conservé : il vous attend dans « Annoncer… » pour que vous puissiez le renvoyer. La voix de Gladys Plus demande un abonnement : sinon, choisissez une autre voix dans l'intégration Intelligence Artificielle.

## Quand une commande échoue

Quand vous commandez un appareil, le widget affiche aussitôt la nouvelle valeur. Si Gladys ne peut pas envoyer la commande, un message nomme l'appareil et dit pourquoi (par exemple, l'appareil est peut-être injoignable, ou son intégration n'est pas configurée), et le widget revient à l'état réel de l'appareil. Si c'est Gladys elle-même qui n'a pas pu être jointe, le message indique que la commande n'a peut-être pas été envoyée.

## Si aucun valeur n'est affichée

Si vos appareils affichent "pas de valeur récente", cela signifie que le capteur n'a pas envoyé de valeur depuis plus de 48 heures.

![Pas de valeur récente](../../../../../static/img/docs/fr/dashboard/devices/no-recent-value.png)

Vous pouvez changer ce délai dans les paramètres de Gladys (`Paramètres` -> `Système` -> `Délai avant expiration d'un état`)

![Délai avant expiration d'un état](../../../../../static/img/docs/fr/dashboard/devices/delay-before-expiring.png)
