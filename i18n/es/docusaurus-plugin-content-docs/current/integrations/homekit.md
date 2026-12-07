---
id: homekit
title: Conecta Gladys a HomeKit y usa Siri
description: "Conecta Gladys Assistant a Apple HomeKit y controla tus dispositivos con Siri: escanea el código QR, añade Gladys como puente HomeKit e importa tus dispositivos."
sidebar_label: HomeKit
---

## En Gladys

Para conectar tu instancia de Gladys a HomeKit, ve al menú `Integraciones` y haz clic en `HomeKit`.

Allí encontrarás un código QR que permite a la app Casa de Apple añadir Gladys como puente HomeKit.

## App Casa

En tu iPhone, iPad o iPod touch, abre la app **Casa**.

1. Pulsa el icono `+` arriba a la derecha y selecciona `Añadir accesorio`.
2. Escanea el **código QR** que aparece en la página de la integración HomeKit de Gladys.
3. La app detectará Gladys como **puente HomeKit** e importará automáticamente todos los dispositivos compatibles.

Durante esta configuración inicial, la app te pedirá que asignes cada dispositivo a una habitación. Puedes seleccionar una habitación existente o crear una nueva.

Ahora ya puedes **controlar tus dispositivos desde la app Casa o con comandos de voz de Siri** 🗣️✨

## Dispositivos compatibles

Gladys expone todos los dispositivos que tienen al menos una función conocida por HomeKit:

- 💡 Bombillas (encendido/apagado, brillo, color, temperatura de color)
- 🔌 Enchufes e interruptores (encendido/apagado), y sirenas (mostradas como interruptor)
- 🌡️ Sensores de temperatura, humedad y luminosidad
- 🚪 Sensores de puertas/ventanas, movimiento, presencia, fugas, humo, monóxido de carbono y dióxido de carbono
- 🌬️ Calidad del aire: el índice de calidad del aire y las densidades de PM2.5, PM10, NO2, O3 y SO2 se agrupan en un único sensor de calidad del aire de HomeKit
- 🔒 Cerraduras
- 🔥 Termostatos (temperatura objetivo, modo, estado de funcionamiento) y aires acondicionados (encendido/apagado, modo, temperatura objetivo)
- 🌀 Ventiladores (velocidad, encendido/apagado, oscilación, dirección)
- 🪟 Persianas y cortinas
- 🔘 Botones (pulsación simple, doble y larga)
- 🔋 Nivel de batería y aviso de batería baja
- 🚨 La alarma de cada casa (armada, parcialmente armada, desarmada)

Las funciones de un dispositivo que HomeKit no conoce se ignoran, el resto del dispositivo se expone. Un termostato que también tiene un sensor de temperatura muestra la temperatura en el mismo accesorio de HomeKit.

Añadimos regularmente compatibilidad con nuevos tipos de dispositivos en función de los comentarios de la comunidad. ¡No dudes en proponer los tuyos en el [foro de Gladys](https://community.gladysassistant.com/)!

## Añadir nuevos dispositivos después del emparejamiento inicial

Si añades un nuevo dispositivo en Gladys después de haberlo vinculado ya a HomeKit:

- Si el dispositivo es **compatible**, se añadirá automáticamente a HomeKit en una **habitación predeterminada**. Después podrás moverlo manualmente a la habitación correcta.
- Si el nuevo dispositivo **no aparece**, prueba a reiniciar la integración HomeKit con el botón `Recargar` y espera unos segundos a que el puente se recargue.

## Elegir qué dispositivos se exponen

Por defecto, Gladys expone todos los dispositivos compatibles. Para elegir cuáles aparecen en la app Casa, selecciona «Exponer solo los dispositivos seleccionados» en la página de HomeKit, elige los dispositivos de la lista y haz clic en «Guardar los dispositivos expuestos». La alarma de cada casa está en la misma lista, con la etiqueta «Alarma». El puente de HomeKit se reinicia automáticamente y tu emparejamiento se conserva.

Selecciona «Exponer todos los dispositivos compatibles» para volver al comportamiento por defecto.

## La app Casa no encuentra Gladys

Si a la app Casa le cuesta encontrar el puente de Gladys, quizá tu red local lleve mal la forma en que se anuncia (mDNS). En la página de HomeKit, cambia el anunciador mDNS: las opciones son `avahi`, `bonjour-hap` (por defecto), `ciao` y `resolved`. Haz clic en «Guardar», espera unos segundos a que el servicio HomeKit se reinicie y vuelve a añadir Gladys en la app Casa.

## Restablecer el puente

Si el problema continúa, haz clic en «Restablecer» en la página de HomeKit. Gladys restablece el puente: debes **eliminar el puente de Gladys de la app Casa y añadirlo de nuevo** escaneando el código QR.

🛠️ ¿Necesitas ayuda? Únete a nosotros en el [foro de la comunidad de Gladys](https://community.gladysassistant.com/), ¡estamos aquí para ayudarte!
