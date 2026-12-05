---
id: ecowatt
title: "Widget Ecowatt (Francia)"
description: "Sigue el estado de la red eléctrica francesa en el panel de Gladys Assistant con el widget Ecowatt: previsión hora a hora de hoy y de los próximos días, por RTE."
sidebar_label: Ecowatt
---

El widget «Ecowatt (Francia)» muestra el estado de la red eléctrica francesa, según las señales Ecowatt publicadas por RTE. Te indica cuándo la red está tensionada, para que puedas desplazar tu consumo.

El widget muestra dos bloques:

- «Previsiones diarias»: las próximas 8 horas, una casilla por hora, coloreada según el nivel;
- «Previsiones de los próximos días»: una línea por día próximo, con su nivel.

Los tres niveles son:

| Nivel | Texto en el widget |
| --- | --- |
| 1 | «Red normal» |
| 2 | «Red en alerta» |
| 3 | «Red en estado crítico» |

Las casillas horarias del primer bloque toman el color del nivel de esa hora. Cuando quedan menos de 8 horas hoy, la franja continúa con las horas de mañana.

![El widget Ecowatt, con las próximas horas y los próximos días](../../../../../static/img/docs/es/dashboard/ecowatt/ecowatt-widget.webp)

## Requisitos

Las señales se obtienen a través de Gladys Plus: tu Gladys debe estar conectada a una cuenta de [Gladys Plus](/es/docs/plus/plans). El widget solo concierne a Francia, ya que Ecowatt es la señal de la red francesa.

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Ecowatt (Francia)» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición).

El widget no tiene ninguna opción: su editor solo muestra una breve descripción y un enlace «Más información» a [monecowatt.fr](https://www.monecowatt.fr/). Haz clic en «Guardar».

## Límites

- Si no se pueden obtener las señales, el widget muestra «Ocurrió un error al consultar la API de RTE. Vuelva a intentarlo.»
- Sin Gladys Plus, las señales no están disponibles.

Para reaccionar automáticamente al estado de la red, usa la condición Ecowatt en [las escenas](/es/docs/scenes/ecowatt-condition).
