---
id: calendar
title: "Calendario"
description: "La página Calendario muestra los eventos de los calendarios conectados a Gladys en vista de mes, semana, día o agenda. Cómo conectar un calendario y usarlo."
sidebar_label: Calendario
---

La página **Calendario** muestra en Gladys los eventos de tus calendarios (agenda familiar, vacaciones escolares, recogida de basura...). Las escenas pueden después reaccionar a esos eventos.

La encuentras en el menú principal: `Calendario`.

![La página Calendario, en vista semanal](../../../../../static/img/docs/es/using-gladys/calendar/calendar-page.webp)

## Conectar un calendario

Gladys no tiene calendarios propios: llegan mediante integraciones de tipo «calendario», como la [integración CalDAV](/es/docs/integrations/external/caldav) (Google, iCloud, Nextcloud, Fastmail...) o un feed ICS. Para ver tus eventos:

1. Instala una integración de calendario desde el catálogo de integraciones (consulta [Integraciones de la comunidad](/es/docs/integrations/community-integrations)).
2. Ábrela y actívala para tu cuenta en su sección «Mis calendarios».

Cada usuario activa su propia cuenta. Otro miembro del hogar también puede compartir uno de sus calendarios: aparece entonces en tu página.

Mientras no haya ningún calendario conectado, un aviso «Todavía no hay ningún calendario conectado» en la parte superior de la página explica el siguiente paso, con un enlace a las integraciones de calendario ya instaladas o, para los administradores, al catálogo. A un usuario que no es administrador se le indica que pida a un administrador que instale una integración.

## Explorar tus eventos

- Cambia entre «Mes», «Semana», «Día» y «Agenda» con los botones de arriba. Gladys recuerda la última vista que usaste.
- Usa «Anterior», «Siguiente» y «Hoy» para moverte en el tiempo.
- Cada evento toma el color de su calendario. En la vista de mes, haz clic en el enlace «+N more» para ver todos los eventos de un día con mucha actividad.
- La página se actualiza sola cuando se sincroniza un calendario.

La página Calendario es solo de consulta: los eventos se crean y editan en el propio servicio de calendario (Google Calendar, Nextcloud...) y después se sincronizan.

## Usar los eventos del calendario en las escenas

- [Activar una escena cuando se acerca un evento del calendario](/es/docs/scenes/calendar-event-is-coming-trigger)
- [Condición en una escena sobre un evento del calendario](/es/docs/scenes/calendar-event-is-running-condition)
- [Acción Eventos del calendario](/es/docs/scenes/calendar-events-action)
