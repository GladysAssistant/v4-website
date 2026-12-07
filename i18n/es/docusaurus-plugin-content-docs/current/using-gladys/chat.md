---
id: chat
title: "Chatear con Gladys"
description: "Habla con Gladys en lenguaje natural desde la página Chat: envía un mensaje, elige el modelo de IA, dicta por voz y sigue lo que hace la IA."
sidebar_label: Chat
---

La página **Chat** sirve para hablar con Gladys por escrito. Pides algo con tus propias palabras («apaga las luces del salón», «¿qué temperatura hay en el dormitorio?») y Gladys responde. Consulta la [página de IA](/es/docs/integrations/openai) para saber qué puede hacer la IA.

La encuentras en el menú principal: `Chat`.

![La página Chat, con una conversación con Gladys](../../../../../static/img/docs/es/using-gladys/chat/chat-page.webp)

## Antes de empezar

El chat necesita una IA para responder. Hay dos opciones:

- [Gladys Plus](/es/docs/plus/intro), con el [plan Plus](/es/docs/plus/plans): la IA está incluida.
- Un proveedor de IA externo, seleccionado en la integración de IA (consulta la [página de IA](/es/docs/integrations/openai)).

Sin ninguno de los dos, la página Chat muestra una breve presentación de Gladys Plus en lugar de la conversación.

## Enviar un mensaje

Escribe tu mensaje en el campo de abajo y pulsa Intro o haz clic en el botón de envío. Mayús + Intro añade un salto de línea. El campo crece con tu texto, hasta unas 11 líneas.

El botón de envío permanece desactivado mientras el campo está vacío. Durante el envío se muestra «Enviando...».

Cuando la IA usa una herramienta para responder (por ejemplo para leer un dispositivo o crear una escena), aparece en la conversación una pequeña tarjeta con el nombre de la herramienta y un estado, «Utilizado» o «Error». Haz clic en «Mostrar detalles» para ver el detalle y en «Ocultar detalles» para plegarlo.

## Indicador «Gladys está pensando»

Mientras la IA prepara una respuesta, el avatar de Gladys gira bajo el último mensaje y una frase corta cambia cada pocos segundos («Pensando…», «Reflexionando…»). Pasados unos segundos aparece un contador de tiempo transcurrido. Una respuesta larga, con varias llamadas a herramientas o una escena por crear, nunca parece un chat bloqueado. El indicador también aparece cuando una escena hace una pregunta a la IA (consulta la [acción Preguntar a la IA](/es/docs/scenes/ask-ai-action)).

## Elegir el modelo de IA

Con el plan Plus de Gladys Plus y sin proveedor de IA externo, aparece un selector «Modelo de IA» encima del campo de mensaje.

- «Auto» deja que Gladys elija el modelo. Es la opción por defecto.
- Cada uno de los demás modelos se muestra con un nivel de precio: «€ económico · €€ medio · €€€ premium».

La elección se aplica a los mensajes que envías desde esta página y vuelve a «Auto» al recargarla. Con un proveedor de IA externo, el selector se oculta: el proveedor usa su propio modelo.

## Dictar un mensaje

Con Gladys Plus configurado en el plan Plus y un navegador capaz de grabar el micrófono, aparece un botón de micrófono en el campo de mensaje.

1. Haz clic en el botón («Dictar un mensaje») y habla. Gladys graba hasta que dejas de hablar.
2. Vuelve a hacer clic en el botón («Detener el dictado») para terminar tú la grabación, o cancélala («Cancelar el dictado»).
3. La transcripción se añade al campo. No se envía automáticamente: léela, corrígela si hace falta y envíala.

El campo es de solo lectura durante el dictado. Si algo falla, un mensaje de error indica el motivo (micrófono denegado, sin micrófono, sin voz detectada, Gladys Plus no conectado o suspendido).

Tu navegador pide acceso al micrófono la primera vez. La grabación de voz solo funciona con una conexión segura (HTTPS o localhost): [Gladys Plus](/es/docs/plus/intro) te da una.

## Páginas relacionadas

- [IA](/es/docs/integrations/openai)
- [Widget de asistente de voz](/es/docs/dashboard/voice-assistant)
- [Actividad](/es/docs/using-gladys/activity)
