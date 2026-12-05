---
id: actions
title: "Widget Acciones rápidas"
description: "Añade botones de acciones rápidas al dashboard de Gladys Assistant para iniciar una escena, alternar un interruptor o abrir y cerrar persianas con un toque."
sidebar_label: Acciones rápidas
---

El widget «Acciones rápidas» muestra una fila de botones compactos en el dashboard. Cada botón hace una cosa cuando lo pulsas:

- **Iniciar una escena**: se inicia la escena. El botón muestra una breve confirmación.
- **Controlar un dispositivo**: se alterna un interruptor (encendido pasa a apagado, apagado pasa a encendido), o una persiana o cortina recibe un comando: abrir, detener o cerrar.

Un botón que controla un dispositivo se resalta mientras el dispositivo está encendido (o mientras la persiana está en el estado del comando), y se actualiza en vivo. Cada botón muestra un icono, tomado de la escena o del tipo de dispositivo. Desde Gladys 5.0.

Si no se puede enviar un comando, el botón vuelve al último estado conocido y Gladys indica el motivo.

![Un widget Acciones rápidas con escenas, luces y una persiana](../../../../../static/img/docs/es/dashboard/actions/actions-widget.webp)

## Requisitos previos

Debes tener al menos una escena, o un dispositivo que se pueda encender y apagar (o una persiana/cortina).

## Configuración

Ve al dashboard, entra en el modo de edición y añade el widget «Acciones rápidas». El funcionamiento general de la edición se describe en [la página del dashboard](/es/docs/dashboard/intro).

El widget tiene estas opciones:

- **Nombre del widget (opcional)**: un título mostrado encima de los botones (por ejemplo «Persianas» o «Luces»).

Después, haz clic en «Agregar una acción» por cada botón. Cada acción tiene:

- **Tipo de acción**: «Iniciar una escena» o «Controlar un dispositivo».
- **Escena** (para «Iniciar una escena»): la escena que se iniciará.
- **Función del dispositivo** (para «Controlar un dispositivo»): la función que se controlará. Solo se ofrecen las funciones que Gladys sabe comandar: interruptores de encendido/apagado con escritura y estados de persianas o cortinas. No se ofrecen sensores, termostatos ni reguladores.
- **Comando** (para una persiana o cortina): «Abrir», «Detener» o «Cerrar». Añade una acción por comando para obtener tres botones.
- **Etiqueta del botón (opcional)**: el texto del botón. Por defecto, Gladys usa el nombre de la escena o del dispositivo.

El botón de papelera de una acción la elimina. Haz clic en «Guardar» para aplicar.

## Límites

Un widget admite como máximo 20 acciones. Pasado ese número, el editor te pide quitar una antes de agregar una nueva.
