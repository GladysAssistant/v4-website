---
id: set-device-value-action
title: Establecer valor del dispositivo
description: "Controla cualquier dispositivo desde una escena de Gladys Assistant: envía un valor fijo, una opción de una lista, un color, un texto o un valor calculado."
sidebar_label: Establecer valor del dispositivo
---

Esta acción envía una orden a cualquier dispositivo controlable: poner un regulador al 40 %, un termostato a 21 °C, cerrar una persiana, elegir el modo de un aire acondicionado, mostrar un texto en una pantalla. En el selector de acciones está en la categoría «Dispositivos y luces» con el nombre «Establecer valor del dispositivo».

## Campos

- **Dispositivo** (obligatorio): la característica del dispositivo que se controla. Las características de solo lectura (sensores) no se ofrecen.
- Pestaña **Simple** o **Calculado**: cómo se indica el valor. Ambas pestañas se ocultan para una característica de texto, que siempre recibe texto libre.

### Valor simple

El control depende de la característica elegida:

- un interruptor para las características de encendido/apagado (interruptor binario, refuerzo de un calentador de agua, etc.);
- un selector de color para el color de una luz;
- botones para el estado de una persiana o una cortina;
- una lista específica para el modo hilo piloto de un radiador, el modo de un calentador de agua, y el modo y los ajustes de un ventilador;
- una lista de valores con nombre para las características que tienen un conjunto de valores conocido (estado de una cerradura, modo de un robot aspirador, modo de una sirena...). El enlace «Introducir un valor personalizado» permite escribir otro valor, y «Elegir de la lista de valores» recupera la lista;
- en los demás casos, un campo para el valor, con su unidad, y un control deslizante entre el mínimo y el máximo de la característica (brillo, temperatura, volumen...).

### Valor calculado

En lugar de un valor fijo, introduce un cálculo basado en [variables de escena](/es/docs/scenes/variables). Escribe `{{` para insertar una variable, por ejemplo la temperatura leída por una acción «Obtener valor del dispositivo». Puedes usar operadores y funciones: consulta [Funciones matemáticas disponibles](/es/docs/scenes/math-functions).

### Texto

Para una característica de texto (un mensaje para mostrar en un televisor, un sensor virtual de texto...), escribe el texto y usa `{{` para insertar variables. No se hace ningún cálculo.

## Qué ocurre cuando se ejecuta la escena

El valor se envía al dispositivo. Un valor calculado debe dar un número finito: si la fórmula no se puede evaluar o no da un número, la escena se interrumpe en lugar de continuar con el valor anterior. Una característica de texto no debe estar vacía, de lo contrario la escena también se interrumpe.

La acción no produce ninguna variable.

## Ejemplo

Ajustar el brillo de una lámpara del salón a partir del valor de un sensor:

1. Añade una acción «Obtener valor del dispositivo» sobre un sensor de luminosidad.
2. Añade una acción «Establecer valor del dispositivo» sobre el brillo de la lámpara, en la pestaña «Calculado», e introduce el valor del sensor, por ejemplo `round({{0.0.last_value}} / 2)`. Escribe `{{` en el campo para elegir la variable exacta.

## Límites

- Una acción controla una sola característica. Para controlar varias luces o enchufes a la vez, consulta [Encender/apagar las luces en una escena](/es/docs/scenes/turn-on-off-the-lights-action) y [Encender/apagar enchufes inteligentes en una escena](/es/docs/scenes/turn-on-off-the-switches-action).
- Para cambiar qué horario semanal sigue un termostato, usa [Cambiar el horario de los termostatos](/es/docs/scenes/thermostat-schedule-action).
