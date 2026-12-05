---
id: integration-triggers
title: Activadores de las integraciones
description: "Usa los activadores de escena que añaden las integraciones de la comunidad en Gladys Assistant: dónde encontrarlos, cómo filtrar los eventos y usar sus detalles."
sidebar_label: Activadores de integración
---

Desde Gladys 5.1, las [integraciones de la comunidad](/es/docs/integrations/community-integrations) pueden añadir sus propios activadores al editor de escenas, para eventos que no son el estado de un dispositivo: un objeto detectado por una cámara, un timbre pulsado, una etiqueta escaneada…

## Encontrarlos en el editor

Cuando añades un activador a una escena, el selector muestra una categoría **Integraciones**. Lista los activadores declarados por las integraciones que has instalado. Un activador aparece ahí con el nombre que le da su integración, y su tarjeta muestra la descripción escrita por la integración.

## Los filtros

Un activador puede tener campos. Son filtros: la escena solo se ejecuta para los eventos que coinciden con ellos. Por ejemplo, un activador «Objeto detectado» puede pedir una cámara y los tipos de objeto a los que reaccionar.

- Un campo vacío acepta cualquier valor.
- Un campo con varias opciones acepta cualquiera de las opciones seleccionadas.
- Los campos obligatorios no pueden quedar vacíos.

La elección de dispositivos en un campo procede de los dispositivos de la integración.

## Usar los detalles del evento

Algunos activadores transmiten detalles a las acciones de la escena. La tarjeta los lista bajo «Información transmitida a las acciones de la escena». Para usarlos en un campo de texto de una acción, escribe `{{` y elige el detalle en la lista. Consulta las [variables de escena](/es/docs/scenes/variables).

Por ejemplo, una escena activada por una detección de cámara puede enviarte un mensaje con el tipo de objeto y la zona.

## Cuando un activador no puede ejecutarse

La tarjeta de un activador muestra una advertencia cuando no puede activarse:

- La integración está detenida: el activador vuelve a funcionar cuando la integración está en ejecución.
- La integración ya no está instalada: vuelve a instalarla para que el activador se active.
- La versión instalada de la integración ya no proporciona este activador.

Gladys nunca retira por sí sola un activador así de tu escena: tú decides si lo eliminas o lo conservas.

## Crea los tuyos

Los desarrolladores pueden declarar activadores y acciones en su integración, consulta [Crear una integración externa](/es/docs/dev/external-integrations). Las acciones que proporcionan las integraciones se describen en [Acciones de las integraciones](/es/docs/scenes/integration-actions).
