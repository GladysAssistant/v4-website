---
id: calendar
title: "Calendrier"
description: "La page Calendrier affiche les événements des calendriers connectés à Gladys en vue mois, semaine, jour ou agenda. Comment connecter un calendrier et l'utiliser."
sidebar_label: Calendrier
---

La page **Calendrier** affiche dans Gladys les événements de vos calendriers (agenda familial, vacances scolaires, ramassage des déchets...). Les scènes peuvent ensuite réagir à ces événements.

Vous la trouvez dans le menu principal : `Calendrier`.

![La page Calendrier, en vue semaine](../../../../../static/img/docs/fr/using-gladys/calendar/calendar-page.webp)

## Connecter un calendrier

Gladys ne détient pas de calendriers par elle-même : ils arrivent par des intégrations de type « calendrier », comme l'[intégration CalDAV](/fr/docs/integrations/external/caldav) (Google, iCloud, Nextcloud, Fastmail...) ou un flux ICS. Pour voir vos événements :

1. Installez une intégration de calendrier depuis le catalogue d'intégrations (voir [Intégrations communautaires](/fr/docs/integrations/community-integrations)).
2. Ouvrez-la et activez-la pour votre compte dans sa section « Mes calendriers ».

Chaque utilisateur active son propre compte. Un autre membre du foyer peut aussi partager l'un de ses calendriers : il apparaît alors sur votre page.

Tant qu'aucun calendrier n'est connecté, un message « Aucun calendrier connecté pour le moment » en haut de la page explique la suite, avec un lien vers les intégrations de calendrier déjà installées, ou vers le catalogue pour les administrateurs. Un utilisateur qui n'est pas administrateur est invité à en demander l'installation à un administrateur.

## Parcourir vos événements

- Passez de « Mois » à « Semaine », « Jour » et « Agenda » avec les boutons en haut. Gladys retient la dernière vue utilisée.
- Utilisez « Précédent », « Suivant » et « Aujourd'hui » pour vous déplacer dans le temps.
- Chaque événement prend la couleur de son calendrier. Dans la vue mois, cliquez sur le lien « +N more » pour voir tous les événements d'une journée chargée.
- La page se rafraîchit toute seule quand un calendrier est synchronisé.

La page Calendrier est en lecture seule : les événements se créent et se modifient dans le service de calendrier lui-même (Google Agenda, Nextcloud...), puis sont synchronisés.

## Utiliser les événements du calendrier dans les scènes

- [Déclencher une scène quand un évènement arrive dans le calendrier](/fr/docs/scenes/calendar-event-is-coming-trigger)
- [Condition dans une scène sur un évènement du calendrier](/fr/docs/scenes/calendar-event-is-running-condition)
- [Action Événements du calendrier](/fr/docs/scenes/calendar-events-action)
