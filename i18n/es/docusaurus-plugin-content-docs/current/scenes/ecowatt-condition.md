---
id: ecowatt-condition
title: Condición sobre Ecowatt (Francia)
description: "Continúa una escena de Gladys Assistant solo cuando la red eléctrica francesa tiene el estado Ecowatt elegido: normal, en alerta o crítica."
sidebar_label: Condición Ecowatt
---

Ecowatt es la señal que publica RTE, el gestor de la red eléctrica francesa, para indicar cuándo el consumo de electricidad pone la red bajo tensión. Esta condición continúa la escena solo si el estado de la hora actual es el que eliges. En caso contrario, la escena se detiene en esta acción.

Úsala para cortar consumos no esenciales cuando la red está tensa, o para enviarte un aviso. La misma señal se muestra en el [widget Ecowatt del panel](/es/docs/dashboard/ecowatt).

En el selector de acciones está en la categoría «Condiciones» con el nombre «Condición sobre Ecowatt (Francia)».

## Requisitos

Los datos de Ecowatt llegan a través de [Gladys Plus](/es/docs/plus/plans): tu instancia debe estar conectada. Si no se pueden obtener los datos, la escena se detiene en esta acción.

## Campo

**Continuar la escena si la red está**: el estado que debe tener la red en la hora actual:

- «Red normal» (por defecto);
- «Red en alerta»;
- «Red crítica».

## Qué ocurre cuando se ejecuta la escena

Gladys lee la señal Ecowatt de hoy y de la hora actual (en la zona horaria de tu Gladys). Si el estado es el que elegiste, la escena continúa. Si es distinto, o si no hay datos para hoy o para esta hora, la escena se detiene.

La condición no produce ninguna [variable](/es/docs/scenes/variables).

## Ejemplo

Escena «Red tensa»: activada todos los días a las 18:00, con una «Condición sobre Ecowatt» en «Red en alerta», y después una acción «Enviar mensaje»: «La red está tensa, evita poner el lavavajillas ahora.»

Para actuar tanto con «alerta» como con «crítica», crea una escena por estado o usa una [condición Si / entonces / si no](/es/docs/scenes/if-then-else-action) por estado.

## Límites

- Un solo estado por condición: «Red en alerta» no incluye «Red crítica».
- El estado se lee cuando se ejecuta la acción, solo para la hora actual.
- Es un servicio francés: solo resulta útil si vives en Francia.
