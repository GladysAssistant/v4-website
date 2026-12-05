---
id: thermostat
title: "Widget Termostato"
description: "Añade el widget de termostato al dashboard de Gladys Assistant para leer la temperatura de la habitación, cambiar la consigna, elegir un preajuste y seguir la programación."
sidebar_label: Termostato
---

El widget «Termostato» muestra y controla un termostato creado con [la integración Termostato](/es/docs/integrations/thermostat). Desde Gladys 5.2.

![El widget de termostato: la temperatura de la habitación, la consigna, el tramo en curso y los preajustes](../../../../../static/img/docs/en/configuration/thermostat/thermostat-widget.webp)

## Qué muestra el widget

- La **temperatura de la habitación** (y la humedad, si el termostato tiene un sensor de humedad) y la **consigna** en un dial. Un resplandor indica que el aparato está calentando.
- Un **banner** que dice qué hace el termostato: el tramo en curso de su programación («Confort hasta las 22:30»), «Modo manual» para una temperatura fijada a mano, o «Ventana abierta — calefacción suspendida» cuando hay una ventana abierta.
- Una barra de **preajustes** abajo: Apagado, Antihielo, Ausencia, Eco, Noche y Confort.

## Qué puedes hacer

- Girar el dial, o usar **+** y **−**, para cambiar la consigna. Es un cambio manual, que dura hasta el final que configuraste en el termostato.
- Elegir un **preajuste**. En un termostato que sigue una programación, el preajuste se aplica hasta el siguiente tramo y después la programación retoma el control.
- Cancelar el modo manual con la cruz del banner, o con «Volver a la programación».
- Cuando el termostato está detenido («Apagado»), «Encender el termostato» lo vuelve a poner en marcha. Un preajuste elegido mientras tanto se aplica al encenderlo.

El funcionamiento de las programaciones, los preajustes y el modo manual se describe en [la página Termostato](/es/docs/integrations/thermostat).

## Requisitos previos

Debes haber creado un termostato en `Integraciones / Termostato`, virtual (Gladys regula) o real (el aparato se regula solo).

## Configuración

Ve al dashboard, entra en el modo de edición y añade el widget «Termostato». El funcionamiento general de la edición se describe en [la página del dashboard](/es/docs/dashboard/intro).

El widget tiene estas opciones:

- **Nombre del widget (opcional)**: el título del widget. Por defecto, «Termostato».
- **Función del termostato (consigna)**: el termostato que se mostrará (obligatorio). Selecciona la consigna de uno de tus termostatos: «Selecciona la función que controla la temperatura de consigna.»

Haz clic en «Guardar» para aplicar. Si el termostato se elimina más tarde, el widget muestra «Este termostato ya no existe. Edita este widget para seleccionar un termostato.»

## Radiadores con hilo piloto

Un radiador con hilo piloto no tiene consigna de temperatura, solo una orden (Confort, Eco, Antihielo, Apagado...). Cuando el radiador se regula solo, el widget no tiene una consigna que girar:

- el dial no se puede girar y muestra la temperatura de la habitación en el centro. Su anillo toma el color de la orden que lleva el radiador;
- un banner muestra la orden: «Orden: Eco». Mientras una orden está en camino, muestra «Enviando la orden Eco…»;
- los preajustes siguen funcionando: cada uno envía la orden configurada para él.

Cuando Gladys regula el radiador con hilo piloto a partir de un sensor de temperatura de la habitación, el dial funciona como de costumbre y un banner muestra «Calentando» o «En espera: consigna alcanzada».

Para configurar radiadores con hilo piloto, consulta [la página de hilo piloto](/es/docs/integrations/pilot-wire).
