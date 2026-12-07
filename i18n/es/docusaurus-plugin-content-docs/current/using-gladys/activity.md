---
id: activity
title: "Actividad: sigue lo que pasa en tu casa"
description: "La página Actividad es una cronología en directo de todo lo que informan tus dispositivos: filtra por familia, habitación o dispositivo y consulta una fecha pasada."
sidebar_label: Actividad
---

La página **Actividad** muestra una cronología de todo lo que ocurre en tu casa, en tiempo real: puertas que se abren, movimientos detectados, luces que se encienden y se apagan, valores de los sensores. Se añadió en Gladys 4.82.

La encuentras en el menú principal: `Actividad`.

![La página Actividad y su cronología](../../../../../static/img/docs/es/using-gladys/activity/activity-page.webp)

## Leer la cronología

- Los eventos se agrupan por día: «Hoy», «Ayer» y después la fecha completa.
- Cada evento tiene un icono y un color según su familia, el nombre del dispositivo, lo que ha pasado («Movimiento detectado», «Encendido», «Bloqueado»...) o el valor con su unidad, y la hora. Pasa el ratón por la hora para ver la fecha y la hora completas, con segundos.
- Los eventos consecutivos de un mismo sensor se fusionan en una línea con una insignia `×N`, para que un sensor muy activo no inunde la página. Haz clic en la línea para desplegarla y ver cada aparición con su hora.
- Un indicador «En directo» junto al título indica que los nuevos eventos se añaden a medida que ocurren. Si has bajado por la página, aparece un botón «N eventos nuevos»: haz clic para mostrarlos.
- Baja hasta el final para cargar eventos más antiguos, o haz clic en «Cargar más».

## Filtrar la cronología

- **Familias**: «Todo», «Aperturas», «Movimiento y presencia», «Botones y mandos», «Luces e interruptores», «Meteorología y entorno», «Seguridad», «Energía» y «Otro».
- **Habitación**: elige una habitación, o deja «Todas las habitaciones».
- **Buscar un dispositivo**: escribe una parte del nombre del dispositivo.
- **Ir a una fecha**: elige un día en el campo de fecha. Un aviso te recuerda que estás consultando el historial de ese día, y «Volver al directo» te devuelve a la vista en directo.

En bases de datos grandes, Gladys carga el historial por ventanas de tiempo: los primeros eventos se muestran de inmediato y un mensaje «Buscando actividad» indica hasta dónde ha llegado la búsqueda.

## Si la lista está vacía

Solo aparecen aquí las funciones cuyo historial se conserva. Si la página sigue vacía, comprueba que el historial esté activado en las funciones de tus dispositivos: consulta [Dispositivos](/es/docs/using-gladys/devices). El tiempo que se conserva el historial se ajusta en la [Configuración del sistema](/es/docs/using-gladys/system-settings).

## Páginas relacionadas

- [Dispositivos](/es/docs/using-gladys/devices)
- [Viviendas y habitaciones](/es/docs/using-gladys/houses-and-rooms)
- [Configuración del sistema](/es/docs/using-gladys/system-settings)
