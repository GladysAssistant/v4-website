---
id: alarm-trigger
title: Activadores de la alarma
description: "Ejecuta escenas de Gladys Assistant con los seis eventos de la alarma de una vivienda: armando, armada, parcial, desarmada, pánico y demasiados códigos no válidos."
sidebar_label: Alarma
---

La alarma de una vivienda en Gladys envía eventos que pueden iniciar una escena. Hay seis activadores de alarma, en la categoría «Alarma» del selector de activadores. Todos tienen un único parámetro: la **Vivienda** afectada.

Para configurar la alarma en sí (modos, código, retardo, modo tableta), consulta [la página de la alarma](/es/docs/dashboard/alarm).

## Los seis activadores

- **La alarma se está armando**: se ha pedido armar la alarma. Si la vivienda tiene un retardo antes del armado, la escena se ejecuta al inicio de ese retardo, así que puedes por ejemplo emitir un sonido para avisarte de que salgas de casa. Sin retardo, se ejecuta justo antes de «La alarma está armada».
- **La alarma está armada**: la alarma está armada, tras el retardo si lo hay.
- **La alarma está parcialmente armada**: la alarma pasa al modo parcial (noche).
- **La alarma está desarmada**: la alarma se desarma.
- **La alarma está en modo pánico**: se activa el modo pánico.
- **Alarma: demasiados códigos no válidos**: alguien ha introducido un código de alarma incorrecto demasiadas veces. La escena se ejecuta en cada fallo a partir del tercero, mientras el teclado está bloqueado.

## Ejemplos

- Cuando la alarma esté armada, apagar todas las luces y enviarte un mensaje.
- Cuando se active el modo pánico, enviar la imagen de una cámara a un allegado y hacer sonar la sirena.
- Con demasiados códigos no válidos, enviarte un mensaje: alguien intenta desbloquear la alarma desde una tableta de pared.

Para comprobar el modo actual en una escena, o cambiarlo, consulta las [acciones de la alarma](/es/docs/scenes/alarm-actions).
