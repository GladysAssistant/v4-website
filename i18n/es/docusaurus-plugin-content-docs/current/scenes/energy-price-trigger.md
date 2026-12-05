---
id: energy-price-trigger
title: Activador de cambio de precio de la electricidad
description: "Ejecuta una escena de Gladys Assistant cuando cambia el precio del kWh o el tramo tarifario de un contador eléctrico, por ejemplo al empezar las horas punta o valle."
sidebar_label: Precio de la electricidad
---

El activador «Cambio de precio de la electricidad» ejecuta una escena cuando cambia el precio actual del kWh (o el tramo tarifario, como las horas punta o valle) de un contador eléctrico.

Sirve para poner en marcha un aparato grande cuando baja el precio, o para cortar los consumos no esenciales cuando sube.

Lo encuentras en la categoría «Energía» del selector de activadores.

## Requisitos previos

Tu contador eléctrico y su contrato de energía deben estar configurados en [Monitorización de energía](/es/docs/integrations/energy-monitoring). El precio que sigue Gladys es el del contrato activo en el contador.

## Parámetros

- **Contador eléctrico**: el contador que se vigila. Elige «Cualquier contador» para ejecutar la escena con cualquiera de tus contadores.

El activador sigue el contrato activo del contador: si cambia tu tarifa, la escena sigue funcionando sin modificaciones.

## ¿Cuándo se ejecuta?

Gladys compara el precio actual y el tramo tarifario de cada contador con los últimos valores que vio. La escena se ejecuta cuando alguno es distinto.

- La comprobación se hace cada 30 minutos, y en los cuartos de hora para los contratos cuya tarifa cambia en esos momentos.
- El primer valor visto de un contador solo se registra. Reiniciar Gladys nunca ejecuta la escena.

Consulta también la [condición de precio de la electricidad](/es/docs/scenes/energy-price-condition), para comprobar el precio en mitad de una escena, y el [widget de precio de la electricidad](/es/docs/dashboard/energy-price).
