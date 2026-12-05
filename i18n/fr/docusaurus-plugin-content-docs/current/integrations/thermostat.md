---
id: thermostat
title: "Thermostat : des plannings de chauffage hebdomadaires dans Gladys Assistant"
description: "Transformez un capteur de température et un relais en thermostat programmable, ou mettez votre thermostat Netatmo, Zigbee ou Matter sur un planning hebdomadaire, en local avec Gladys Assistant."
sidebar_label: Thermostat
keywords:
  - thermostat domotique
  - thermostat programmable
  - planning de chauffage
  - thermostat virtuel
  - programmation netatmo
  - tête thermostatique zigbee
---

L'intégration « Thermostat » fait deux choses, disponibles depuis Gladys Assistant 5.2 :

- **Gladys devient le thermostat.** Un [capteur de température](https://www.amazon.fr/s?k=Aqara%20capteur%20temp%C3%A9rature%20humidit%C3%A9) et un interrupteur (un relais, une prise connectée, un contact de chaudière) suffisent pour créer une zone de chauffage régulée : Gladys lit la température et allume ou éteint le chauffage pour atteindre la consigne.
- **Gladys programme les thermostats que vous avez déjà.** Un [Netatmo](https://www.amazon.fr/s?k=thermostat%20Netatmo), une [tête thermostatique Zigbee](https://www.amazon.fr/s?k=Sonoff%20TRVZB), un thermostat Matter ou MQTT régule très bien tout seul : Gladys écrit sa consigne selon un planning hebdomadaire, juste à côté du reste de votre maison.

Dans les deux cas, vous obtenez la même chose : des préréglages (Hors-gel, Absence, Éco, Nuit, Confort), des plannings hebdomadaires par maison, un widget de tableau de bord, et des fonctionnalités que les scènes, l'IA et les assistants vocaux savent lire et écrire.

Tout fonctionne en local, sans aucun cloud.

## Créer un thermostat

Rendez-vous dans `Intégrations / Thermostat`, onglet « Mes thermostats », et cliquez sur « Nouveau ».

![Les thermostats de la maison, avec leur planning et leur consigne](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-list.webp)

Donnez un nom et une pièce au thermostat, puis choisissez son **type** : thermostat virtuel, thermostat réel ou radiateur à fil pilote. Les listes d'appareils du formulaire ne proposent que les appareils de la pièce du thermostat : l'interrupteur « Afficher les appareils de toutes les pièces » les élargit, pratique pour un salon ouvert sur la cuisine.

### Thermostat virtuel (Gladys régule)

Gladys joue le rôle du thermostat. Il vous faut :

- un **capteur de température**, celui qui mesure la température de la pièce. Un capteur qui remonte une autre unité que le thermostat (°F et °C) est converti automatiquement ;
- un **actionneur** : un **commutateur** (le relais, la prise ou le contact de chaudière qui allume et éteint le chauffage) ou, pour un radiateur électrique français, un **fil pilote** (voir plus bas) ;
- éventuellement un **capteur d'humidité**, affiché dans le widget ;
- éventuellement un ou plusieurs **capteurs d'ouverture de fenêtre** (« Ajouter un capteur d'ouverture ») : quand l'un d'eux reste ouvert plus longtemps que le « Délai avant coupure », le chauffage est coupé, et reprend quand tous sont fermés. Le délai est de 60 secondes par défaut, pour qu'ouvrir une porte pour entrer et la refermer derrière soi ne coupe rien. Mettez 0 pour couper aussitôt, jusqu'à 3600 secondes (une heure).

Dans « Réglage fin », choisissez comment Gladys régule :

- **Hystérésis** (par défaut) : le chauffage s'allume sous la consigne moins le seuil de démarrage, et s'éteint au-dessus de la consigne plus le seuil d'arrêt. Avec une consigne de 21 °C et des seuils de 0,5 °C, il s'allume sous 20,5 °C et s'éteint au-dessus de 21,5 °C.
- **TPI** (Time Proportional Integral) : sur un cycle fixe (30 minutes par défaut), le chauffage reste allumé pendant une part du cycle proportionnelle à l'écart avec la consigne. Plus la pièce est loin de la consigne, plus il chauffe longtemps. Ça évite les dépassements d'un radiateur qui a beaucoup d'inertie.

![Le formulaire d'un thermostat virtuel : capteur, interrupteur, régulation et préréglages](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-edit-virtual.webp)

### Thermostat réel (l'appareil régule lui-même)

Votre thermostat régule déjà : Gladys écrit seulement la consigne de son planning, et affiche l'état de l'appareil. Vous choisissez :

- la **consigne du thermostat réel** : la fonctionnalité sur laquelle Gladys écrit la température de consigne. Certains appareils en exposent plusieurs (chauffage / refroidissement, présent / absent) : choisissez celle qui pilote réellement votre chauffage ;
- l'**état de chauffe** (facultatif), pour afficher dans le widget si l'appareil chauffe. Un état de fonctionnement comme un contact de chaudière conviennent ;
- le **mode de fonctionnement** (facultatif), si le thermostat en a un : Gladys le bascule sur Arrêt quand le thermostat est arrêté, et le rétablit dès qu'une consigne reprend la main ;
- l'**alimentation** (facultatif), pour une climatisation ou une pompe à chaleur : l'interrupteur qui allume et éteint l'appareil. Le mode d'une climatisation n'a pas de position Arrêt : Gladys l'arrête donc par son alimentation, quand le thermostat est arrêté, quand une fenêtre s'ouvre ou quand un créneau Arrêt s'applique, et la rallume dès qu'une consigne reprend la main. Quand vous choisissez la consigne d'une climatisation, son mode et son alimentation sont remplis pour vous, et le formulaire vous prévient s'il manque l'alimentation.

![Le formulaire d'un thermostat réel : la consigne, l'état de chauffe et le mode de l'appareil qu'il pilote](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-edit-external.webp)

:::warning
Désactivez le programme du fabricant sur l'appareil (application Netatmo, Tado...) avant de le piloter depuis Gladys. Sinon le programme de l'appareil et celui de Gladys écrivent tour à tour la consigne, et le thermostat suit celui qui a écrit en dernier.
:::

Si vous changez la consigne directement sur l'appareil (sa molette, son application), Gladys le voit et le traite comme un changement manuel : elle ne l'écrase pas une minute plus tard.

### Radiateur à fil pilote (le radiateur régule lui-même) {/* #pilot-wire-heater */}

Un radiateur électrique français à fil pilote garde son propre thermostat et reçoit un **ordre** (confort, éco, hors-gel, arrêt...) plutôt qu'une température. Voir [la page fil pilote](/fr/docs/integrations/pilot-wire) pour choisir et appairer le module. Pour ce type, vous choisissez :

- le **fil pilote** du module, l'actionneur auquel Gladys envoie les ordres ;
- éventuellement un **capteur de la pièce**, seulement affiché dans le widget.

Le tableau des préréglages a alors une colonne **« Ordre envoyé »** à la place des consignes : chaque préréglage envoie l'ordre que vous choisissez. Par défaut Hors-gel et Absence envoient hors-gel, Éco et Nuit envoient éco, et Confort envoie confort (les ordres confort -1 et confort -2 sont proposés aussi, si le module les a). « Arrêt » arrête toujours le radiateur. Les plannings, les scènes et les préréglages du widget fonctionnent comme pour tout autre thermostat : le planning envoie simplement l'ordre de son préréglage en cours.

![Un thermostat à fil pilote et son widget, sans molette](../../../../../static/img/articles/gladys-assistant-5-3-1/02-pilot-wire-fr.webp)

Le widget de ce type n'a pas de molette, puisque le radiateur ne prend pas de consigne en degrés : il affiche la température de la pièce et l'ordre en cours. Le réglage fin, l'usage et la plage de température sont masqués dans le formulaire.

Si vous préférez que Gladys régule à partir d'un capteur de la pièce, créez un **thermostat virtuel** et choisissez le fil pilote comme actionneur : Gladys envoie l'ordre confort sous la consigne, et un ordre de repos une fois la pièce assez chaude. Cet ordre de repos est hors-gel par défaut. Certains radiateurs verrouillent alors leurs propres fonctions, comme le boost d'un sèche-serviettes : cochez « Forcer un autre ordre que hors-gel au repos » (depuis Gladys 5.3.3) pour envoyer éco ou arrêt à la place (avec un repos en éco, le radiateur régule sur sa propre consigne éco ; avec arrêt, la pièce n'a plus de protection hors-gel si Gladys s'arrête). Réglez la consigne confort du radiateur lui-même assez haut (24 °C par exemple) : il obéit alors à Gladys, et cette valeur reste un plafond de sécurité si Gladys s'arrête. Un fil pilote ne fait que chauffer : la climatisation et le TPI ne sont pas proposés.

:::warning
Désactivez le programme ou le mode thermostat propre au module (programmation Heatzy, programme Tuya...) avant de le piloter depuis Gladys. Sinon chaque ordre écrit par le programme est pris pour un changement fait sur le module, et le module et Gladys écrivent tour à tour l'ordre.
:::

Un ordre changé sur le module (son bouton, l'application du fabricant) est pris pour ce préréglage choisi à la main.

### Réglages communs à tous les types

- **Usage** : chauffage ou climatisation.
- **Unité** (°C ou °F) et **plage de température** de la molette. Pour un thermostat réel, Gladys propose de reprendre la plage annoncée par l'appareil.
- **Presets de température** : la consigne de chaque préréglage. Par défaut Hors-gel 7 °C, Absence 16 °C, Éco 18 °C, Nuit 17 °C et Confort 21 °C. Pour un thermostat utilisé en climatisation, les valeurs par défaut sont adaptées : Hors-gel 30 °C, Absence 28 °C, Éco 26 °C, Nuit 25 °C et Confort 24 °C.
- **Planning actif** : le planning hebdomadaire que suit ce thermostat.
- **Fin du mode manuel** : quand vous changez la température à la main, au bout de combien de temps le planning reprend la main. « Au prochain créneau du planning » (par défaut, comme chez Tado et Netatmo) ou « Après une durée fixe » en minutes. Sans planning, un changement manuel reste jusqu'à ce que vous le changiez à nouveau, comme sur un thermostat classique.

## Les plannings hebdomadaires

Dans l'onglet « Plannings », cliquez sur « Nouveau planning ».

![Les plannings de la maison, avec un aperçu de la semaine et les thermostats qui suivent chacun d'eux](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-schedules.webp)

Un planning appartient à une **maison** : avec deux maisons, chacune a ses propres plannings, et deux maisons peuvent avoir chacune leur « Semaine ». Pour chaque jour, ajoutez des créneaux (« Ajouter une plage ») avec un début, une fin et un préréglage. Un créneau peut passer minuit : une nuit de 22:30 à 06:30 est un seul créneau, marqué « +1j ».

![L'éditeur de planning : une barre colorée par jour, et les créneaux du lundi](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-schedule-editor.webp)

Quelques règles rendent l'édition simple :

- **« Copier vers… »** copie un jour sur d'autres jours : écrivez le lundi, copiez-le sur toute la semaine.
- **Ajouter un créneau n'échoue jamais** : le créneau ajouté prend sa place, et raccourcit ou coupe en deux les créneaux qu'il recouvre.
- **Supprimer un créneau prolonge le précédent** : ça ne coupe jamais le chauffage. Pour arrêter le chauffage sur une période, utilisez le préréglage **Arrêt**.
- **Un jour sans créneau à lui garde le dernier préréglage de la veille.** Un planning dont le seul point est le vendredi soir « Absence » reste en Absence tout le week-end. Les barres de l'éditeur le montrent exactement comme il sera appliqué.

Sous « Thermostats qui suivent ce planning », ajoutez les thermostats de la maison qui doivent le suivre. Un thermostat suit un seul planning à la fois : l'ajouter à un planning le retire de celui qu'il suivait.

Les horaires sont ceux de votre maison, dans le fuseau horaire réglé dans `Paramètres / Système`.

## Le widget du tableau de bord

Sur votre tableau de bord, ajoutez un widget « Thermostat » et choisissez le thermostat.

![Le widget thermostat : la température de la pièce, la consigne, le créneau en cours et les préréglages](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-widget.webp)

Le widget affiche la température de la pièce (et l'humidité), la consigne en grand, et un halo quand l'appareil chauffe. Vous pouvez :

- tourner la molette ou utiliser **+** et **−** pour changer la consigne : c'est un changement manuel, qui dure jusqu'à la fin que vous avez configurée ;
- choisir un **préréglage** dans la barre du bas : Arrêt, Hors-gel, Absence, Éco, Nuit ou Confort. Sur un thermostat qui suit un planning, le préréglage s'applique jusqu'au prochain créneau, puis le planning reprend la main ;
- lire ce que fait le thermostat dans le bandeau : « Confort jusqu'à 22:30 » quand il suit son planning, « Mode manuel » pour une température réglée à la main, « Fenêtre ouverte — chauffage suspendu » quand une fenêtre est ouverte. Le ✕ du bandeau annule le mode manuel.

Le widget d'un thermostat « Radiateur à fil pilote » n'a pas de molette, car un tel radiateur ne prend pas de consigne en degrés : il affiche la température de la pièce et l'ordre envoyé (« Ordre : Confort »).

## Dans vos scènes

Un thermostat créé par cette intégration est un appareil comme les autres, avec une **consigne**, un **préréglage** et un **mode**. Avec l'action « Contrôler un appareil », une scène peut :

- choisir un **préréglage**, par exemple « Absence » quand la maison est vide, ou « Confort » quand la première personne rentre. Choisir la valeur « Planning » rend le thermostat à son planning ;
- écrire une **consigne**, qui agit comme un changement manuel ;
- **arrêter** le thermostat (mode Arrêt) et le redémarrer.

Les mêmes fonctionnalités sont visibles par l'IA, MQTT, Gladys Plus et les assistants vocaux.

## Bon à savoir

- Gladys régule toutes les minutes. Un capteur d'ouverture coupe le chauffage une fois son délai écoulé (60 secondes par défaut), et le chauffage reprend dès que la fenêtre se ferme.
- Un thermostat ne peut pas piloter un autre thermostat de cette intégration : les sélecteurs de fonctionnalités ne proposent que les appareils des autres intégrations.
- Les radiateurs à **fil pilote** ont leur propre type de thermostat, voir [la section ci-dessus](#pilot-wire-heater) et [la page fil pilote](/fr/docs/integrations/pilot-wire).
- Un thermostat réversible (chauffage et climatisation) est piloté sur une seule consigne : créez deux thermostats si vous voulez programmer les deux.
