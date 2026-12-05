---
id: energy-price-condition
title: Condición sobre el precio de la electricidad
description: "Continúa una escena de Gladys Assistant solo cuando el precio actual del kWh de tu contrato eléctrico es inferior, superior o igual a un umbral que fijes."
sidebar_label: Condición precio de la electricidad
---

Esta condición compara el precio actual del kWh de tu electricidad con un umbral. Si la comparación es verdadera, la escena continúa. En caso contrario, se detiene en esta acción. Uso típico: poner el lavavajillas o cargar el coche solo cuando la electricidad es barata (horas valle, un día de color ventajoso, un precio spot bajo).

![Una escena que pone el lavavajillas en cuanto el precio baja de 0,15 por kWh](../../../../../static/img/articles/gladys-assistant-5-2/06-energy-scene-es.webp)

En el selector de acciones está en la categoría «Condiciones» con el nombre «Condición sobre el precio de la electricidad».

## Requisitos

Un contrato de energía en tu contador eléctrico, creado en la [integración de Seguimiento de energía](/es/docs/integrations/energy-monitoring) (pestaña «Contratos»). El precio procede del contrato activo en el contador en el momento en que se ejecuta la acción. Sin ningún contrato, el editor muestra «Aún no hay contrato de energía: cree uno en la integración de Seguimiento de energía.»

Para ejecutar una escena cuando cambia el precio, usa el [activador de precio de la electricidad](/es/docs/scenes/energy-price-trigger). El mismo precio se muestra en el [widget de precio de la energía del panel](/es/docs/dashboard/energy-price).

## Campos

- **Contador eléctrico**: el contador cuyo precio se lee. «Contador principal» (por defecto) sigue tu contador principal, así que un cambio de tarifa (un nuevo contrato en el contador) no exige cambiar la escena. Con varios contadores, cada uno aparece con el nombre de su contrato activo.
- **Continuar si el precio es**: el operador: «igual a», «distinto de», «mayor que», «mayor o igual que», «menor que» (por defecto) o «menor o igual que».
- **Umbral (por kWh)**: el precio con el que se compara, un número como `0.20`. La moneda que aparece junto al campo es la del contrato.

## Qué ocurre cuando se ejecuta la escena

Gladys lee el precio unitario actual del contador y lo compara con el umbral. La escena se detiene si:

- la condición no se cumple;
- el contador no tiene contrato activo en ese momento;
- el precio actual es desconocido;
- no se puede leer el contador o el contrato (eliminado, integración detenida);
- el umbral no es un número.

La condición no produce ninguna [variable](/es/docs/scenes/variables).

## Ejemplo

Poner la lavadora en las horas baratas: activador «Cambio de precio de la electricidad» (o un [activador programado](/es/docs/scenes/scheduled-trigger)), condición sobre el precio de la electricidad «menor que» `0.15`, y después una acción «Encender los interruptores» sobre el enchufe de la lavadora.

## Límites

- El precio se compara por kWh, en la moneda del contrato. Si cambias de moneda, actualiza el umbral.
- Solo se compara el precio actual, no el siguiente.
