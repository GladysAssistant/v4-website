---
id: chips
title: "Widget Chips de estado"
description: "Muestra en el dashboard de Gladys Assistant una barra compacta de chips de estado: un valor de dispositivo, puertas y ventanas abiertas, la alarma o el próximo evento del calendario."
sidebar_label: Chips de estado
---

El widget «Chips de estado» es una barra compacta de chips, colocada por ejemplo en la parte superior de un dashboard. Cada chip muestra una información de un vistazo, y los chips se reorganizan en varias líneas en una pantalla pequeña en lugar de desbordarse. Desde Gladys 5.0.

Un chip puede mostrar:

- **Un estado de dispositivo**: el valor actual de una función de dispositivo (una temperatura, la producción solar, una luz...), actualizado en vivo. La etiqueta es por defecto el nombre del dispositivo.
- **Resumen de aperturas (puertas/ventanas)**: «Todo cerrado», o el número de puertas y ventanas abiertas (el chip se resalta entonces como advertencia). Cuenta los sensores de apertura del alcance elegido y se actualiza en vivo.
- **Estado de la alarma**: el modo de alarma de una casa: «Desactivada», «Activada», «Parcialmente activada» o «Pánico».
- **Próximo evento del calendario**: el próximo evento, con su fecha, dentro de los próximos 60 días. Si no hay ninguno, el chip muestra «Sin próximos eventos».

![Un widget Chips de estado en la parte superior de un panel](../../../../../static/img/docs/es/dashboard/chips/chips-widget.webp)

## Requisitos previos

Un chip necesita lo que muestra: un dispositivo para un estado de dispositivo, sensores de apertura para el resumen de aperturas, una alarma configurada en una casa para el estado de la alarma, un calendario con eventos para el próximo evento.

## Configuración

Ve al dashboard, entra en el modo de edición y añade el widget «Chips de estado». El funcionamiento general de la edición se describe en [la página del dashboard](/es/docs/dashboard/intro).

Haz clic en «Agregar un chip» por cada chip. Cada chip tiene:

- **¿Qué muestra este chip?**: el tipo de chip (ver arriba).
- Para «Un estado de dispositivo»: la **Función del dispositivo** que se mostrará.
- Para «Resumen de aperturas (puertas/ventanas)»:
  - **Casa**: limita el recuento a las habitaciones de esta casa.
  - **Habitación (opcional, para acotar el alcance)**: limita el recuento a una sola habitación. Sin casa ni habitación, se cuentan todos los sensores de apertura de tu hogar.
- Para «Estado de la alarma»: la **Casa** cuya alarma se muestra. Una casa es obligatoria.
- Para «Próximo evento del calendario»:
  - **Calendario**: un calendario, o «Todos los calendarios».
  - **Solo eventos que contengan (opcional)**: solo se tienen en cuenta los eventos cuyo nombre contiene este texto (por ejemplo «Basura»).
- **Etiqueta (opcional)**: el texto mostrado junto al valor. En el próximo evento del calendario, la etiqueta sustituye al nombre del evento al principio, y el nombre se muestra entonces con la fecha.

El botón de papelera de un chip lo elimina. Haz clic en «Guardar» para aplicar.

## Límites

Un widget admite como máximo 20 chips. Pasado ese número, el editor te pide quitar uno antes de agregar uno nuevo.
