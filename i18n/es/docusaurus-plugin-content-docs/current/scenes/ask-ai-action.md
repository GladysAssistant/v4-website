---
id: ask-ai-action
title: Preguntar a la IA
description: "Usa la acción Preguntar a la IA en una escena de Gladys Assistant para enviar una pregunta, con imagen de cámara opcional, y reutilizar la respuesta."
sidebar_label: Preguntar a la IA
---

Esta acción envía una pregunta a la IA de Gladys y responde a un usuario con la respuesta en un mensaje. Si adjuntas una imagen de cámara, la IA puede ver lo que aparece en ella e incluso actuar en consecuencia. La respuesta también está disponible como variable para las siguientes acciones de la escena.

La encuentras en el selector de acciones, en la categoría «Avanzado», con el nombre «Preguntar a la IA».

## Qué necesitas

La acción usa el proveedor de IA de tu instancia de Gladys:

- **[Gladys Plus](/es/docs/plus/intro)** (por defecto), o
- una **integración de proveedor de IA** (desde Gladys 5.3), seleccionada en `Integraciones / Inteligencia artificial`, en la sección «Proveedor de IA». Con tu propio proveedor, la acción funciona sin suscripción a Gladys Plus.

Consulta [Inteligencia artificial](/es/docs/integrations/openai) para los detalles. Si no hay ningún proveedor disponible, el editor muestra una invitación a suscribirse a Gladys Plus.

## Campos

- **Mi pregunta para la IA** (obligatorio): el texto enviado a la IA. Puedes insertar variables: pulsa `{{` en el campo para insertar una variable producida por una acción situada antes de esta o por el activador de la escena.
- **Gladys responderá a** (obligatorio): el usuario que recibe la respuesta. Por defecto, el primer usuario de la lista.
- **Enviar mediante**: dónde se entrega la respuesta. La respuesta siempre permanece en la conversación de Gladys. «Todos los servicios configurados» (por defecto) la envía además a cada servicio de mensajería configurado por el usuario, «Solo la conversación de Gladys» la mantiene en Gladys, o puedes elegir un único servicio de mensajería.
- **Adjuntar una imagen de cámara (opcional)**: una cámara cuya última imagen se envía junto con la pregunta. La IA puede analizarla.

## Variable producida

| Variable | Contenido |
| --- | --- |
| Respuesta de la IA | El texto de la respuesta de la IA |

Úsala en las siguientes acciones de la escena, por ejemplo en «Enviar mensaje», «Hablar en un altavoz» o «Condición sobre variables». Consulta las [variables de escena](/es/docs/scenes/variables).

## Ejemplo: comprobar la cámara de la puerta de entrada

1. Activador: el sensor de la puerta de entrada se abre.
2. Añade una acción «Preguntar a la IA» con la pregunta «¿Hay alguien en la puerta? Responde en una frase corta.» y adjunta la cámara de la entrada.
3. Añade una acción «Hablar en un altavoz» con la variable «Respuesta de la IA» como texto, para oír la respuesta en el salón. Consulta [Hablar en un altavoz](/es/docs/scenes/play-notification-action).

## Límites

- La escena solo entrega a la IA la pregunta y la imagen, no las demás variables de la escena. Incluye en la pregunta todo lo que necesita saber, usando variables.
- Si la solicitud falla (proveedor no disponible, tiempo de espera agotado, ninguna respuesta utilizable), la escena se detiene después de la acción.
- Con Gladys Plus, las solicitudes están limitadas a 3000 solicitudes de texto y 500 solicitudes de imagen al mes por cuenta. Tu consumo aparece en la página de la integración Inteligencia artificial.
- Con un proveedor de IA externo, el proveedor ve la pregunta y la imagen. Elígelo con cuidado.
