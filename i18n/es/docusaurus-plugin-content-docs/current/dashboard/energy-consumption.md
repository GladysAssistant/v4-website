---
id: energy-consumption
title: "Widget de consumo de energía"
description: "Muestra el coste y el consumo de tus contadores eléctricos en el panel de Gladys Assistant, por día, mes o año, con el período de facturación de tu proveedor."
sidebar_label: Consumo de energía
---

El widget «Consumo de energía» muestra lo que cuesta tu electricidad, o cuántos kWh has consumido, como un gráfico de barras que puedes recorrer por día, mes o año.

![El widget de consumo de energía en el panel](../../../../../static/img/docs/en/configuration/energy-monitoring/dashboard-energy-widget.png)

Muestra:

- tres botones, «Año», «Mes» y «Día», para elegir la escala del gráfico;
- flechas y un calendario para pasar al período anterior o siguiente, o ir a una fecha;
- un selector entre «Costo (€)» y «Consumo (kWh)»;
- el total del período («Costo total de consumo» o «Consumo total»);
- una serie de barras apiladas por dispositivo seleccionado, con su información emergente.

El widget está disponible desde Gladys 5.2.

## Requisitos

El widget lee el coste calculado por la integración Supervisión de energía: necesitas al menos un dispositivo con su consumo y un contrato de energía en su contador. Sigue primero la [guía de supervisión de energía](/es/docs/integrations/energy-monitoring) (contratos y luego recálculo del historial).

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Consumo de energía» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición). El editor ofrece:

| Opción | Qué hace |
| --- | --- |
| «Nombre del widget (opcional)» | Un título mostrado arriba del widget («Nombre mostrado en el panel»). Vacío: sin título. |
| «Seleccionar un dispositivo de consumo de energía» | Uno o varios dispositivos a mostrar. Solo se listan los dispositivos que tienen un costo de consumo cada 30 minutos. Varios dispositivos se apilan en el mismo gráfico. |
| Un color por dispositivo | «Seleccione el color del gráfico» con un dispositivo, «Seleccione el color para ...» con varios. |
| «Día de inicio del período de facturación» | El día del mes en que empieza tu período de facturación (de 1 a 31, 1 por defecto). Las vistas mensual y anual van entonces desde este día hasta el mismo día del período siguiente (del 5 al 5), para poder compararlas con tu factura. Si un mes es más corto que este día, el período empieza el último día del mes. Cuando el día no es el 1, el rango exacto se muestra bajo el calendario. |
| «Mostrar precios de suscripción» | Añade al gráfico el costo mensual de la suscripción del contrato del contador, como serie gris, junto al consumo. |

Al final del editor se muestra una vista previa del widget. Haz clic en «Guardar» cuando termines.

## Límites

- Sin dispositivo seleccionado, o sin datos para el período mostrado, el widget muestra «No hay datos de consumo de energía disponibles para este período». Si falla la carga: «Error al cargar los datos de consumo de energía».
- Cuando el widget muestra costes, la suscripción añadida es la de un solo contador: el contador del primer dispositivo seleccionado. Con varios contadores, crea un widget por contador.
- El período (día, mes, año), la fecha y el modo «Costo» o «Consumo» no se guardan: el widget se abre en el mes actual, en costo.
- El precio del momento lo muestra el [widget de precio de la electricidad](/es/docs/dashboard/energy-price).
