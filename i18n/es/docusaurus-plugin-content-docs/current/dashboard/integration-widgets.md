---
id: integration-widgets
title: "Widgets proporcionados por las integraciones"
description: "Las integraciones de la comunidad pueden añadir sus propios widgets al dashboard de Gladys Assistant: encontrarlos en el selector, configurarlos y resolver los errores habituales."
sidebar_label: Widgets de integraciones
---

Desde Gladys 5.1, una [integración de la comunidad](/es/docs/integrations/community-integrations) puede proporcionar sus propios widgets, además de sus dispositivos: una previsión de producción solar, el mapa de limpieza de un aspirador, el riesgo de polen de hoy... Estos widgets se añaden al dashboard como los integrados.

![Cuatro widgets publicados por integraciones de la comunidad, en un dashboard de Gladys](../../../../../static/img/articles/gladys-assistant-5-1/01-integration-widgets-en.webp)

La integración solo describe qué mostrar (títulos, valores, indicadores, listas de estados, un gráfico, imágenes, botones). Gladys se encarga de dibujarlo: estos widgets siguen por tanto el tema, el modo oscuro, el diseño móvil y tu idioma como cualquier otro widget. Una integración no puede inyectar HTML ni scripts en tu dashboard.

Según la integración, un widget puede tener botones. Algunos ejecutan una acción directamente, otros piden antes una confirmación («¿Ejecutar ...?») o abren un pequeño formulario que rellenas y envías con «Enviar».

## Requisitos previos

Instala una integración que proporcione widgets y comprueba que está en marcha. Consulta la página de la integración para ver los widgets que ofrece.

## Configuración

Ve al dashboard y entra en el modo de edición. En el selector de widgets, los widgets de las integraciones instaladas aparecen en su propia sección, «Widgets de integraciones», con el nombre de la integración que proporciona cada uno. El funcionamiento general de la edición se describe en [la página del dashboard](/es/docs/dashboard/intro).

Selecciona el widget. Su editor muestra el nombre, el icono y la descripción del widget, la integración que lo proporciona (con su estado si no está en marcha) y después:

- **Nombre del widget (opcional)**: el título de la tarjeta. Por defecto, el nombre del widget.
- **Configuración del widget**: los ajustes declarados por la integración, si tiene alguno (por ejemplo qué dispositivo, qué casa, qué región o qué período). El formulario lo genera Gladys a partir de la declaración de la integración. Deja un campo vacío para usar su valor por defecto.

Haz clic en «Guardar» para aplicar.

## Qué muestra el widget cuando algo falla

- **«Esta integración ya no está instalada.»**: la integración se desinstaló. El widget sigue en el dashboard: edita el dashboard para quitarlo, o reinstala la integración para recuperarlo sin cambios.
- **«La integración está detenida.»**: inicia la integración. Un botón «Abrir la integración» lleva a su página.
- **«Los datos del widget no están disponibles.»**: la integración no ha respondido. Usa «Reintentar».
- **«Compruebe la configuración de este widget.»**: un ajuste no es válido, por ejemplo tras una actualización de la integración. Edita el dashboard para corregir la configuración.
- **«Este widget necesita una versión más reciente de Gladys.»**: actualiza Gladys.
- **«Nada que mostrar por el momento.»**: la integración no ha devuelto contenido.

## Límites

- Una integración puede proporcionar como máximo 5 widgets.
- El tamaño de un widget está limitado: como máximo 8 componentes, un único componente principal (un gráfico, una lista o una imagen), 6 mosaicos de valor y 4 botones. Gladys decide el orden de visualización.
- Los ajustes de un widget se guardan en el dashboard, por lo que son visibles para todos los usuarios de un dashboard público. Las contraseñas o los tokens no pueden ser ajustes de un widget.
