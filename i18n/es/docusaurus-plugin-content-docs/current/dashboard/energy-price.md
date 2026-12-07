---
id: energy-price
title: "Widget de precio de la electricidad"
description: "Muestra el precio actual del kWh de tu contrato de electricidad en el panel de Gladys Assistant: tramo en curso, fin del tramo, próximo precio y consumo de hoy."
sidebar_label: Precio de la electricidad
---

El widget «Precio de la electricidad» muestra el precio de tu electricidad en este momento, según el contrato de energía de tu contador.

![El widget de precio de la electricidad: el precio actual, hasta cuándo se aplica y el siguiente](../../../../../static/img/articles/gladys-assistant-5-2/05-energy-price-widget-es.webp)

Muestra:

- el precio actual del kWh, con la moneda del contrato (por ejemplo 0,1609 €/kWh);
- una insignia con el tramo en curso, cuando el contrato tiene uno (por ejemplo «Azul punta»);
- «Hasta ...», la hora del cambio de precio, seguida del próximo precio y de su tramo. Si el cambio no es hoy, también se indica el día;
- «Hoy: ... kWh», el consumo del contador desde el inicio del día.

Funciona con cualquier contrato, sea cual sea el proveedor o el país, y se actualiza cada 5 minutos (y justo después de un cambio de tramo). El widget está disponible desde Gladys 5.2.

## Requisitos

Necesitas un contador eléctrico con un contrato de energía, creado en la integración Supervisión de energía. Sigue la [guía de supervisión de energía](/es/docs/integrations/energy-monitoring) (paso «Crear tu contrato de energía»). Sin ningún contrato, el widget muestra «Todavía no hay ningún contrato de electricidad.» y el editor enlaza a la integración.

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Precio de la electricidad» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición). El editor ofrece:

| Opción | Qué hace |
| --- | --- |
| «Nombre del widget (opcional)» | El título del widget («Nombre mostrado en el panel»). Vacío: el widget toma el nombre del contrato, si no el del contador. |
| «Contador eléctrico» | El contador a seguir. Por defecto, «Contador principal». El widget muestra el precio del contrato activo en este contador: cuando cambie tu tarifa, crea el nuevo contrato y el widget lo seguirá, sin reconfigurar nada. |

Al final del editor se muestra una vista previa. Haz clic en «Guardar» cuando termines.

## Límites

- Si el contador no tiene ningún contrato que cubra la fecha de hoy, el widget muestra «Ningún contrato activo en ... en este momento.» y un enlace «Gestionar los contratos». Nunca muestra el precio de un contrato caducado.
- «Precio desconocido» se muestra cuando el contrato no puede dar un precio en ese momento.
- Si el contador o sus contratos se eliminaron, el widget muestra «No se pudo cargar el precio de la electricidad. Compruebe que el contador y sus contratos siguen existiendo.»
- Con varios contadores, crea un widget por contador.

El precio también puede iniciar una escena: consulta el [disparador](/es/docs/scenes/energy-price-trigger) «Cambio de precio de la electricidad» y la [condición](/es/docs/scenes/energy-price-condition) «Condición sobre el precio de la electricidad». Para ver lo que has gastado, usa el [widget de consumo de energía](/es/docs/dashboard/energy-consumption).
