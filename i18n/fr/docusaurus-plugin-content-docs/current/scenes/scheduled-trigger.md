---
id: scheduled-trigger
title: Programmer une scène
description: "Planifiez vos scènes Gladys Assistant chaque mois, semaine, jour, à intervalles ou un jour précis pour une automatisation entièrement basée sur le temps."
sidebar_label: Programmer une scène
---

Il est récurrent en domotique de vouloir programmer une scène : tous les jours ? Une fois par jour ? une fois par semaine ? Une fois par mois ? Toutes les 15 minutes ?

Gladys propose un déclencheur qui permet de programmer l'exécution d'une scène.

Il y a 6 types de programmations possibles :

- Tous les mois
- Toutes les semaines
- Tous les jours
- A intervalle
- A un jour précis
- Plages horaires

Présentation des différentes possibilités :

## Tous les mois

Ce déclencheur vous permet de programmer l'exécution d'une scène, tous les mois à un jour précis du mois.

C'est utile si vous voulez par exemple exécuter une scène tous les 1er du mois.

![Scène programmée tous les mois](../../../../../static/img/docs/fr/scenes/scheduled-trigger/scheduled-trigger-every-month.jpg)

## Toutes les semaines

Ce déclencheur vous permet de programmer l'exécution d'une scène certains jours de la semaine, à une heure précise.

C'est probablement le déclencheur le plus utilisé, car il permet de mettre en place tout ce qui est "routine quotidienne".

Si vous voulez vous réveiller avec une scène personnalisées, tous les jours de la semaine (lundi-vendredi) à 7h, voilà à quoi cela ressemblera :

![Scène programmée toutes les semainse](../../../../../static/img/docs/fr/scenes/scheduled-trigger/scheduled-trigger-every-week.jpg)

## Tous les jours

Ce déclencheur vous permet de déclencher une scène tous les jours à un horaire précis.

Utile pour toutes les tâches récurrentes qui interviennent tous les jours de la semaine.

![Scène programmée tous les jours](../../../../../static/img/docs/fr/scenes/scheduled-trigger/scheduled-trigger-every-day.jpg)

## Intervalle

Ce déclencheur est particulier. Il vous permet de programmer une scène, non pas par "jour" mais à un intervalle particulier (toutes les 30 secondes, toutes les 15 minutes, toutes les heures).

Exemple :

![Scène programmée à intervalle](../../../../../static/img/docs/fr/scenes/scheduled-trigger/scheduled-trigger-interval.jpg)

## A une date précise

Ce déclencheur vous permet de programmer votre scène à un jour précis et à une heure précise.

Exemple : le 4 juin 2020 à 14h00

![Scène programmée tous les jours](../../../../../static/img/docs/fr/scenes/scheduled-trigger/scheduled-trigger-specific-day.jpg)

## Plages horaires

Depuis Gladys 5.3.1, ce déclencheur lance la scène **au début et à la fin de chaque plage** d'un planning hebdomadaire. Une seule scène suffit pour allumer un appareil le matin et l'éteindre le soir, au lieu de deux scènes à synchroniser à la main.

![Le déclencheur « Plages horaires »](../../../../../static/img/articles/gladys-assistant-5-3-1/04-time-ranges-fr.webp)

- **Jours** : cochez les jours de la semaine auxquels le planning s'applique. Au moins un jour doit rester sélectionné. Les jours sont communs à toutes les plages du déclencheur : pour des jours différents (semaine et week-end), ajoutez un second déclencheur « Plages horaires » à la scène.
- **Plages horaires** : utilisez « Ajouter une plage », puis réglez le « Début » et la « Fin ». La « Durée » est calculée pour vous. Une plage qui se termine avant son début passe minuit et affiche « J+1 » : les jours s'appliquent à son début, donc une plage réglée le lundi de 22h00 à 06h00 dure jusqu'au mardi 06h00.
- **Réévaluer au démarrage de Gladys** : quand cette case est cochée, la scène se lance aussi une fois au démarrage de Gladys, avec l'état réel du planning. Après une coupure de courant, vos appareils retrouvent le bon état.

Une plage est active de son début inclus à sa fin exclue : deux plages consécutives (10h00 à 12h00, puis 12h00 à 14h00) ne laissent donc aucun trou. Gladys refuse d'enregistrer la scène si une plage est incomplète, si elle commence et finit à la même heure, ou si le déclencheur n'a aucune plage.

La scène se lance à chaque limite, mais elle doit savoir laquelle : utilisez la [condition Planning horaire](/fr/docs/scenes/time-range-condition) dans un bloc « Si… Alors… Sinon ». « On est dans une plage horaire » est vrai à un début : « Alors » allume l'appareil, et « Sinon » l'éteint à la fin.
