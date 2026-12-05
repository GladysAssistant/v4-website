---
id: plans
title: "Planes de Gladys Plus: Lite y Plus"
description: "Gladys Plus tiene dos planes, Lite y Plus. Descubre qué incluye cada uno y qué hace Gladys cuando se rechaza una función Plus o se suspende la suscripción."
sidebar_label: Planes (Lite y Plus)
---

Gladys Plus tiene dos planes: **Lite** y **Plus**. Plus incluye todo lo de Lite y añade las funciones que necesitan más recursos por nuestra parte (copias de seguridad, IA, cámaras...). Los precios dependen de tu región: consúltalos en la [página de Gladys Plus](/es/plus/).

## Qué incluye cada plan

### Lite

- [Acceso remoto cifrado de extremo a extremo](/es/docs/plus/intro).
- Una alerta por correo cuando tu Gladys está desconectado.
- [Google Home](/es/docs/integrations/google-home) y Amazon Alexa.
- La [Open API](/es/docs/plus/open-api).
- El [servidor MCP](/es/docs/integrations/mcp).
- Cuentas para toda la familia: [invita a las personas de tu hogar](/es/docs/plus/account).

### Plus

Todo lo de Lite, y además:

- [Copias de seguridad diarias cifradas](/es/docs/plus/backups).
- Streaming de cámaras a distancia.
- La [IA](/es/docs/integrations/openai) de Gladys Plus: el chat, el asistente de voz y el resumen semanal.
- Síntesis de voz (la voz de Gladys Plus) y reconocimiento de voz.
- La integración Enedis (consumo eléctrico, Francia).

Una integración de IA o de síntesis de voz instalada desde el catálogo de integraciones funciona en local: no necesita una suscripción a Gladys Plus.

## Cuando se llama a una función Plus

Cada función Plus pasa por una comprobación en el lado de Gladys Plus. Hay dos rechazos distintos:

- **Tu cuenta está en el plan Lite**: la función simplemente no forma parte de tu plan. Gladys Plus rechaza la petición con un error 403. No se suspende nada y tus funciones Lite siguen funcionando. Para tenerla necesitas el plan Plus: consulta la [página de Gladys Plus](/es/plus/).
- **Tu suscripción Plus no está activa** (pago fallido, suscripción cancelada): Gladys Plus responde con un error 402, «pago requerido». Las cuentas en periodo de prueba se consideran activas.

## Qué ocurre en Gladys cuando la suscripción está suspendida

Cuando Gladys Plus responde 402 a una función Plus, tu instancia marca la suscripción como suspendida y recuerda desde cuándo (la variable del sistema `GLADYS_GATEWAY_PAYMENT_REQUIRED_SINCE`). A partir de ahí:

- Gladys rechaza localmente las llamadas Plus con un error 402, sin volver a contactar con Gladys Plus. Por ejemplo, la entrada de voz del chat y el widget del asistente de voz muestran «Su suscripción a Gladys Plus está suspendida: se requiere un pago. El asistente de voz está en pausa hasta que se pague.»
- Las copias de seguridad, la sincronización de Enedis y las funciones de IA quedan en pausa. No se pierde nada.
- Se muestra un aviso «Gladys Plus suspendido», con los botones «Actualizar mi método de pago» y «Comprobar la suscripción». Los administradores de tu Gladys también reciben un mensaje.

El bloqueo se levanta solo: tu instancia vuelve a comprobar una vez al día, y tú mismo puedes pulsar «Volver a comprobar» (o «Comprobar la suscripción»). Una vez recibido el pago, pueden pasar unos minutos hasta que se tenga en cuenta. Cuando la suscripción vuelve a estar activa, se avisa a los administradores y todo se reanuda.

Para resolver un problema de pago, consulta [Cuenta y suscripción](/es/docs/plus/account).
