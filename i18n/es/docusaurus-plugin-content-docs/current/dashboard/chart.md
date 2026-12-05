---
id: chart
title: Mostrar un gráfico en el panel de control
description: "Añade un widget de gráfico al panel de control de Gladys Assistant para visualizar los datos de tus sensores: gráficos de líneas, barras, áreas o binarios con agrupación temporal personalizada."
sidebar_label: Gráfico
---

## Requisitos previos

Debes tener configurado al menos un sensor que envíe datos a Gladys.

## Configuración

Abre el panel de control y [añade un widget](/es/docs/dashboard/intro#editar-el-panel).

Añade un widget "Gráfico":

![Editar el panel de control](../../../../../static/img/docs/en/dashboard/chart/add-chart.png)

Selecciona los dispositivos que quieres mostrar y luego configura el resto del widget:

- **Nombre**: se mostrará en la parte superior del widget en el panel de control
- **Tipo de gráfico**: en Gladys puedes mostrar varios tipos de gráficos (líneas, barras, área, línea recta, binario)
- **Mostrar ejes**: hay dos tipos de visualización, una más orientada al diseño sin ejes y otra con ejes
- **Mostrar variación**: si activas esta opción, el gráfico mostrará la variación relativa entre el primer y el último valor del intervalo seleccionado

![Configurar el gráfico](../../../../../static/img/docs/en/dashboard/chart/configure-chart.png)

Si quieres agrupar los datos por intervalo de tiempo, puedes modificar esta opción en los ajustes avanzados:

![Agrupar por intervalo de tiempo](../../../../../static/img/docs/en/dashboard/chart/group-by.png)

## Recorrer el período

Debajo del gráfico, una barra de herramientas fija el período mostrado:

- El menú de período (por ejemplo «Últimas 24 horas») ofrece «Última hora», «Últimas 12 horas», «Últimas 24 horas», «Últimos 3 días», «Últimos 7 días», «Últimos 30 días», «Últimos 3 meses» y «Último año». Un gráfico binario se detiene en «Últimas 24 horas».
- Las flechas «Período anterior» y «Período siguiente» retroceden o avanzan en el tiempo, un período cada vez.
- «En vivo» indica que estás viendo el período actual. Cuando recorres el pasado, se sustituye por las fechas mostradas. Haz clic en ellas para «Volver al presente».

## Ampliar un gráfico

Desde Gladys 5.3.7, un gráfico se puede ampliar para leerlo de cerca. Haz clic en el botón «Ampliar el gráfico» en la fila del título del widget. En el móvil el gráfico se abre en una hoja inferior, en el ordenador en una ventana grande.

La vista ampliada muestra:

- el último valor y su variación, si has activado «¿Mostrar variación?»;
- la misma barra de período que el widget. El período es compartido: la vista se abre con el período del widget, y un período elegido en la vista se queda en el widget al cerrarla;
- el gráfico, con sus ejes siempre visibles;
- una tabla de las series, que también hace de leyenda: para cada serie, su color, su nombre y sus valores «Mín», «Media», «Máx» y «Último» en el período mostrado. Haz clic o toca una fila para ocultar o mostrar una serie (la última serie visible no se puede ocultar). Un gráfico binario no tiene tabla.

Para ampliar, arrastra una selección sobre el gráfico con el ratón, o pellízcalo con dos dedos en una pantalla táctil. La tabla sigue el zoom. «Restablecer el zoom» vuelve al período completo. La rueda del ratón no hace zoom: desplaza la página.

Cuando las series tienen unidades distintas, el valor del encabezado usa solo la primera serie visible, con su propia unidad.

## Ejemplos de gráficos

Supongamos que quieres mostrar el consumo de energía de uno de tus dispositivos: el gráfico de barras es especialmente adecuado para ello:

![Visualización en barras](../../../../../static/img/docs/en/dashboard/chart/bar.jpg)

También puedes mostrar estos datos como un gráfico de área, sin ejes, para una visualización más orientada al diseño:

![Visualización en área sin ejes](../../../../../static/img/docs/en/dashboard/chart/area-without-axes.jpg)

O con ejes, para una mejor legibilidad:

![Visualización en área con ejes](../../../../../static/img/docs/en/dashboard/chart/area-with-axes.jpg)

¡Las posibilidades son infinitas!
