---
id: devices
title: "Página Dispositivos: lista, exporta y migra tus dispositivos"
description: "La página Dispositivos lista todos los dispositivos de tu instancia de Gladys: búsqueda, filtros, dispositivos muy activos, exportación CSV del historial y migración."
sidebar_label: Dispositivos
---

La página **Dispositivos** lista **todos los dispositivos de tu instancia** en un solo lugar, sea cual sea su integración. Se añadió en Gladys 4.86. Antes había que recorrer cada integración para ver sus dispositivos.

La encuentras en el menú principal: `Dispositivos`.

![La página Dispositivos, con la lista de dispositivos](../../../../../static/img/docs/es/using-gladys/devices/devices-page.webp)

## Encontrar un dispositivo

Cada fila muestra el nombre del dispositivo y su selector, su habitación, su integración y un icono por función. El número de dispositivos mostrados aparece bajo el título.

- **Búsqueda**: escribe una parte del nombre en «Buscar dispositivos».
- **Habitación**: elige una habitación, «Todas las habitaciones» o «Sin habitación» para encontrar los dispositivos que aún no están en ninguna habitación (consulta [Viviendas y habitaciones](/es/docs/using-gladys/houses-and-rooms)).
- **Integración**: elige una integración o deja «Todas las integraciones». La lista separa «Integraciones nativas» e «Integraciones de la comunidad».
- **Orden**: «A - Z» o «Z - A». También se ofrece «Más activos primero» cuando Gladys tiene las estadísticas (ver más abajo).

## Editar un dispositivo

Haz clic en el nombre del dispositivo para abrirlo en su integración (en las integraciones que tienen una página para ello), donde puedes renombrarlo, cambiar su habitación, sus funciones o sus ajustes. Cada integración tiene su propia pantalla de dispositivo: consulta la página de tu [integración](/es/docs/integrations/).

## Detectar los dispositivos muy activos

Cada estado guardado en el historial hace crecer la base de datos. Cuando algunos dispositivos guardan muchos estados, un aviso indica cuántos son y qué parte del historial ocupan en las últimas horas: un dispositivo se señala como «Muy activo» cuando una de sus funciones guarda muchísimos estados en poco tiempo. Haz clic en «Mostrar solo estos dispositivos» para listarlos y en «Mostrar todos los dispositivos» para volver.

Si no necesitas el historial de un dispositivo así, desactívalo desde la página del dispositivo en su integración: la base de datos se mantiene más ligera. Consulta la [Configuración del sistema](/es/docs/using-gladys/system-settings) para la limpieza automática del historial.

## Exportar el historial a CSV

En cualquier dispositivo que conserve historial, un botón «Exportar como CSV» abre una ventana para descargar su historial y analizarlo en una hoja de cálculo.

1. Elige las «Funciones a exportar». Todas están seleccionadas por defecto.
2. Elige el «Período», de «Desde» a «Hasta». Por defecto, los últimos 30 días. La fecha de fin está incluida.
3. Haz clic en «Exportar». Un contador indica cuántos estados se han exportado. Puedes cancelar en cualquier momento.

Un dispositivo sin ninguna función que conserve historial no tiene botón de exportación.

## Migrar un dispositivo a otra integración

Varias integraciones integradas están [obsoletas](/es/docs/integrations/deprecated-integrations), a favor de una [integración de la comunidad](/es/docs/integrations/community-integrations) o de otra forma de conectar el dispositivo (MQTT, Zigbee2MQTT, Matter...). Si vuelves a crear tus dispositivos en la nueva integración, pierdes el historial, las escenas y los paneles que los usan. El botón **Migrar** lo traslada todo al nuevo dispositivo con un clic.

El botón está en los dispositivos de las integraciones obsoletas, en la página de la integración. Para migrar un dispositivo:

1. Crea primero el dispositivo de destino en su nueva integración y déjalo funcionar un tiempo.
2. Haz clic en «Migrar» en el dispositivo antiguo y elige el «Dispositivo de destino»: sirve cualquier dispositivo de otra integración, agrupado por integración y habitación.
3. Revisa la «Coincidencia de funciones»: Gladys propone una correspondencia entre las funciones de los dos dispositivos (misma categoría, mismo tipo, misma unidad). Ajusta una fila o elige «No migrar» para dejar una función fuera. Unas advertencias avisan cuando los tipos o las unidades difieren (los valores se mueven sin conversión), cuando una función no tiene correspondencia (su historial se elimina y las escenas y paneles que la usan no se actualizan) y cuando una escena que reproduce notificaciones o música en el dispositivo antiguo puede no funcionar en el nuevo.
4. Haz clic en «Migrar y eliminar el dispositivo antiguo».

Entonces Gladys:

- mueve el historial de estados de las funciones emparejadas al destino. Si ambos dispositivos registraron estados en el mismo período, solo se mueve el historial anterior al primer estado del destino, para que nada se cuente dos veces;
- reescribe las escenas y los paneles de todos los usuarios que usaban el dispositivo antiguo, así como los contratos de energía y los ajustes de termostato que lo referenciaban;
- da al destino la habitación del dispositivo antiguo, si el destino no tenía ninguna;
- elimina el dispositivo antiguo.

Un informe indica el número de estados movidos y de escenas y paneles actualizados. Un historial grande puede tardar: el progreso se ve en las [Tareas en segundo plano](/es/docs/using-gladys/background-jobs). Si se corta la conexión durante la migración, esta sigue en el servidor: comprueba la página de tareas y la lista de dispositivos antes de reintentar. Volver a lanzarla solo mueve lo que queda. Solo un administrador puede migrar un dispositivo.

## Páginas relacionadas

- [Actividad](/es/docs/using-gladys/activity)
- [Viviendas y habitaciones](/es/docs/using-gladys/houses-and-rooms)
- [Integraciones obsoletas](/es/docs/integrations/deprecated-integrations)
