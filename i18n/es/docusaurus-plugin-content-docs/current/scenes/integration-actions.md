---
id: integration-actions
title: Acciones proporcionadas por integraciones
description: "Usa las acciones de escena que las integraciones de la comunidad añaden a Gladys Assistant: dónde encontrarlas, cómo funcionan sus campos y cómo leer sus resultados."
sidebar_label: Acciones de integración
---

Las integraciones de la comunidad pueden añadir sus propias acciones al editor de escenas, por ejemplo «Tomar una instantánea» para una integración de cámara o «Limpiar estas habitaciones» para un robot aspirador. Funcionan como las acciones incorporadas y están disponibles desde Gladys 5.1.

## Dónde encontrarlas

En el selector de acciones, las acciones proporcionadas por las integraciones instaladas aparecen en una categoría «Integraciones», junto a las categorías incorporadas. La categoría solo se muestra si al menos una integración instalada proporciona una acción. No se ofrece dentro de las condiciones de un bloque «Si… Entonces… Si no» ni de un bucle, que solo aceptan condiciones incorporadas.

Para obtener más acciones, instala una integración desde el [catálogo de integraciones de la comunidad](/es/docs/integrations/community-integrations). Para los activadores que proporcionan, consulta [Activadores proporcionados por integraciones](/es/docs/scenes/integration-triggers).

## Campos

Los campos los declara la integración, así que varían de una acción a otra. Se muestran con las etiquetas y los textos de ayuda de la integración, en tu idioma si está traducida. Los campos obligatorios están marcados con una estrella.

- Los **campos de texto** aceptan [variables](/es/docs/scenes/variables): escribe `{{` para insertar la información del activador o los resultados de las acciones anteriores.
- Las **listas de opciones** pueden ofrecer los dispositivos de la integración o las casas de Gladys.
- Los números, interruptores y otras opciones funcionan como en la configuración de una integración.

Si un campo obligatorio se deja vacío, la escena no se puede guardar: Gladys indica el campo y la acción.

## Resultados

Algunas acciones devuelven valores. Aparecen bajo la acción como «Resultados disponibles para los pasos siguientes», y puedes usarlos en las acciones siguientes como cualquier otra [variable](/es/docs/scenes/variables): escribe `{{` y elígelos. Si la acción se ejecuta de nuevo en la misma escena (en un bucle, por ejemplo), sus resultados se sustituyen, nunca se combinan.

## Qué ocurre cuando se ejecuta la escena

Gladys envía la acción, con los valores de sus campos, a la integración y espera su respuesta. Si la integración no responde a tiempo o notifica un fallo, solo falla esta acción.

## Si la integración se elimina o se detiene

La escena conserva la acción, pero:

- integración ya no instalada: la acción se marca con «Esta acción la proporciona una integración que ya no está instalada. Fallará hasta que la integración se instale de nuevo.»;
- integración detenida: «La integración está detenida: esta acción fallará hasta que esté en ejecución.»;
- la versión instalada ya no proporciona la acción: «Esta acción ya no está declarada por la versión instalada de la integración. Fallará cuando se ejecute la escena.»

En los tres casos, la acción falla cuando se ejecuta la escena. Reinstala o inicia la integración, o sustituye la acción.

## Límites

- Los campos y los resultados dependen de la integración: lee su página para los detalles.
- Los resultados son valores simples (un identificador, un número, un texto corto), nunca una imagen ni un archivo.
