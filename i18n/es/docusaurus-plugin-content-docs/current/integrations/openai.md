---
id: openai
title: Usar la IA para controlar tu casa conectada
sidebar_label: IA
description: "Controla tu hogar inteligente con Gladys en lenguaje natural gracias a modelos de IA de pesos abiertos alojados en Francia (Scaleway). Habla por chat, Telegram o con el widget de asistente de voz. Incluido en Gladys Plus, o con el proveedor de IA que elijas."
---

Gladys puede controlar tu hogar inteligente en lenguaje natural. No hay una lista fija de órdenes: habla con Gladys como lo harías con una persona y la IA se encarga de averiguar qué hacer.

Por defecto, esta función se basa en **modelos de IA de pesos abiertos** (open-weight) alojados en una **nube europea soberana** (Scaleway, Francia) a través de [Gladys Plus](/es/plus/). La inferencia de la IA se queda en Europa, en una infraestructura operada conforme al RGPD. Desde Gladys 5.3, también puedes elegir otro proveedor de IA, con o sin Gladys Plus.

## Requisitos previos

Gladys necesita un proveedor de IA. Tienes dos opciones:

- **Gladys Plus** (por defecto): la IA está incluida en la suscripción a **Gladys Plus** (plan Plus). Se activa automáticamente en cuanto tu instancia está conectada a Gladys Plus. [Crea tu cuenta](/es/plus/) si todavía no la tienes.
- **Una integración «Proveedor de IA»** (desde Gladys 5.3): instala una desde el [catálogo de integraciones de asistentes de voz e IA](/es/docs/integrations/?category=assistants), por ejemplo [Claude](/es/docs/integrations/external/claude-ai/), [Mistral AI](/es/docs/integrations/external/mistral-ai/), [OpenAI](/es/docs/integrations/external/openai/), o un modelo que funciona en tu propia máquina con [LocalAI](/es/docs/integrations/external/local-ai/). Configúrala en su página de integración (el modelo, y una clave de API si el proveedor la pide), luego ve a `Integraciones / Inteligencia artificial` y elígela en «Proveedor utilizado para las solicitudes de IA». El chat, la acción «Preguntar a la IA» de las escenas y el resumen semanal del hogar pasan entonces por este proveedor, **sin suscripción a Gladys Plus**.

:::warning
Un proveedor de IA recibe todas las conversaciones con el asistente (mensajes, historial, estados de los dispositivos, imágenes del chat), y sus respuestas desencadenan acciones en tu casa. Si no está disponible, las solicitudes de IA fallan: nunca se redirigen a Gladys Plus.
:::

Los anuncios de las escenas en tus altavoces funcionan igual: en «Voz (proveedor de síntesis de voz)», mantén Gladys Plus o elige una integración de síntesis de voz del catálogo. Según la integración, la voz se genera en tu propia máquina (con [Piper](/es/docs/integrations/external/piper-wyoming/), por ejemplo) o en un servicio en la nube, que recibe entonces el texto de tus anuncios.

Puedes hablar con Gladys desde:

- La pestaña **Chat**
- La [integración de Telegram](/es/docs/integrations/external/telegram/)
- El widget del panel de control [Asistente de voz](/es/docs/dashboard/voice-assistant) (requiere Gladys Plus)

## ¿Cómo funciona?

Entre bastidores, Gladys utiliza grandes modelos de lenguaje (LLM) que entienden el lenguaje natural. No necesitas aprender una lista fija de órdenes: describe lo que quieres con tus propias palabras y Gladys averigua qué hacer.

El LLM entiende una gran variedad de peticiones: controlar dispositivos, leer sensores, lanzar o crear escenas, analizar imágenes de cámaras, pedir consejo y mucho más. Cuantos más dispositivos tengas en Gladys, más podrá hacer Gladys por ti.

## Ejemplos {/* #examples */}

- "Enciende la luz de la cocina"
- "¿Qué temperatura hace en el jardín?"
- "Muéstrame la cámara del salón"
- "Activa el modo cine"
- "Crea una escena que apague todas las luces a las 23:00 todas las noches"
- "¿Quién inventó la bombilla?"

Estos son solo algunos ejemplos para empezar. En la práctica, puedes preguntar casi cualquier cosa relacionada con tu casa o tu día a día. Experimenta sin miedo.

## En tus escenas

La acción «Preguntar a la IA» envía tu pregunta a la IA, con una imagen de cámara si quieres, y Gladys responde al usuario que elijas. Consulta [la acción «Preguntar a la IA»](/es/docs/scenes/ask-ai-action).

Su campo «Enviar mediante» decide adónde va la respuesta:

- «Todos los servicios configurados» (por defecto): la respuesta se queda en la conversación de Gladys y se envía además a cada servicio de mensajería del usuario, Telegram por ejemplo;
- «Solo la conversación de Gladys» (desde Gladys 5.1): la respuesta se queda en Gladys y no va a ningún otro sitio. Útil si instalas Telegram más tarde y no quieres que tus escenas antiguas empiecen a notificar a tu móvil. Funciona incluso sin ningún servicio de mensajería;
- un único servicio de mensajería.

## Resumen semanal del hogar

Cada semana, la IA redacta un resumen de tu hogar y Gladys te lo envía: la temperatura y la humedad de las habitaciones, la energía consumida en los últimos siete días comparada con la semana anterior (con su coste si tu contrato de energía está configurado), las pilas bajas, los sensores que han dejado de enviar datos, las escenas ejecutadas recientemente y uno o dos consejos.

En `Integraciones / Inteligencia artificial`, la tarjeta «Resumen semanal del hogar» tiene un interruptor para activarlo o desactivarlo, y el «Día» y la «Hora» de envío. Está activado por defecto, todos los domingos a las 18:00. «Enviar resumen ahora» lo envía de inmediato, para ver qué aspecto tiene.

- La tarjeta aparece cuando Gladys Plus está conectado o hay un proveedor de IA seleccionado, y solo la ven los administradores. Con Gladys Plus, el resumen requiere el plan Plus (consulta [los planes](/es/docs/plus/plans)).
- Cada administrador recibe el resumen en su propio idioma. Llega a la conversación de Gladys y al canal elegido en «Canal de los mensajes del sistema», en [los ajustes del sistema](/es/docs/using-gladys/system-settings).

## Cuotas de la IA

Con Gladys Plus, las solicitudes de IA de tu cuenta están limitadas, con un contador para las solicitudes de texto y otro para las imágenes. La tarjeta «Uso de la cuota de IA» de `Integraciones / Inteligencia artificial` muestra, para «Solicitudes de texto a la IA» y «Análisis de imágenes por IA en escenas», cuántas solicitudes quedan y cuándo se restablece el contador.

Cuando se alcanza una cuota, las solicitudes de IA se rechazan hasta que se restablece el contador: el asistente responde «¡Usted ha realizado demasiadas solicitudes este mes a la API de Inteligencia Artificial!», y el resumen semanal se omite. Con una integración de proveedor de IA, las solicitudes no pasan por Gladys Plus: esta cuota no se aplica y la tarjeta se oculta.

## ¿Dónde se procesan mis datos?

Los modelos de pesos abiertos que utiliza Gladys Plus están alojados por Scaleway en centros de datos franceses. Tus peticiones se procesan en Europa.

Si has elegido otro proveedor de IA, tus conversaciones se envían a ese proveedor y se procesan según sus propias condiciones. Con un modelo que funciona en tu propia máquina, la IA procesa tus peticiones en casa, pero un mensaje enviado por Telegram sigue pasando por los servidores de Telegram.

Más información en la [página de Gladys Plus](/es/plus/) y en la [documentación de Gladys Plus](/es/docs/plus/intro).
