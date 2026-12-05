---
id: weather-alert-trigger
title: Activadores de alerta meteorológica
description: "Ejecuta una escena de Gladys Assistant cuando se activa o termina una alerta meteorológica en tu hogar: viento, lluvia, tormenta, ola de calor, con gravedad mínima."
sidebar_label: Alerta meteorológica
---

Dos activadores permiten que una escena reaccione a las alertas meteorológicas (tormenta, viento fuerte, ola de calor…) de tu hogar:

- **Alerta meteorológica activada**: cuando una alerta meteorológica empieza o empeora.
- **Alerta meteorológica finalizada**: cuando una alerta meteorológica termina.

Los encuentras en la categoría «Clima» del selector de activadores.

## Requisitos previos

- Una integración meteorológica instalada y configurada que proporcione alertas. Consulta el [widget del tiempo](/es/docs/dashboard/weather).
- Tu vivienda debe tener una ubicación (latitud y longitud). Gladys solo comprueba las alertas de las viviendas que la tienen.

## Parámetros

- **Vivienda**: la vivienda cuyas alertas meteorológicas quieres seguir.
- **Tipo de alerta**: «Cualquier tipo de alerta», o uno de estos: «Viento fuerte», «Lluvia intensa», «Inundación», «Tormentas», «Nieve y hielo», «Ola de calor», «Frío extremo», «Avalanchas», «Fenómeno costero», «Niebla».
- **Gravedad mínima**: la escena solo se ejecuta para alertas al menos tan graves como este nivel: «Menor (azul)», «Moderada (amarillo)», «Grave (naranja)» o «Extrema (rojo)». Por defecto es «Menor (azul)», así que todas las alertas coinciden.

## ¿Cuándo se ejecuta?

Gladys comprueba el tiempo de tus viviendas cada 30 minutos, o en cuanto la integración meteorológica indique un cambio.

- «Alerta meteorológica activada» se ejecuta cuando aparece una alerta nueva o cuando una alerta existente se agrava.
- «Alerta meteorológica finalizada» se ejecuta cuando una alerta deja de estar presente en el tiempo.
- Si una alerta solo se vuelve menos grave sin desaparecer, no se ejecuta nada.

Conviene saber:

- La primera comprobación tras el arranque de Gladys solo registra las alertas en curso. Si Gladys se reinicia durante una alerta, la escena no se vuelve a ejecutar.
- Si no hay ninguna integración meteorológica disponible, o si está caída, no se ejecuta nada y se conserva el estado anterior.
- Gladys solo consulta el tiempo para las alertas si al menos una escena activa usa uno de estos activadores.

## Ejemplo

Para bajar las persianas cuando empieza una alerta de viento grave, crea una escena con un activador «Alerta meteorológica activada», elige tu vivienda, «Viento fuerte» y «Grave (naranja)», y añade las acciones que cierran las persianas. Una segunda escena con un activador «Alerta meteorológica finalizada» puede volver a abrirlas.
