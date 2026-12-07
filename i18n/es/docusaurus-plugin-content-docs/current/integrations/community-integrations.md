---
id: community-integrations
title: "Instalar y gestionar integraciones de la comunidad"
description: "Instala, actualiza y desinstala integraciones de la comunidad en Gladys Assistant: permisos solicitados, actualizaciones con un clic, pestañas Supervisión y Registros."
sidebar_label: Integraciones de la comunidad
keywords:
  - integraciones comunitarias gladys
  - instalar integración externa
  - actualizar integración
---

Las integraciones de la comunidad las publican usuarios de Gladys, fuera del núcleo de Gladys. Cada una es un pequeño programa empaquetado en un contenedor Docker, que Gladys ejecuta en un entorno aislado. La lista está en [Todas las integraciones](/es/docs/integrations/), y las gestionas desde la pantalla **Integraciones** de Gladys. Si quieres crear una, consulta la [guía del desarrollador](/es/docs/dev/external-integrations/).

Solo un administrador puede instalar, actualizar y desinstalar una integración.

## Instalar una integración

1. Abre **Integraciones**, busca la integración en el catálogo (las integraciones de la comunidad llevan una insignia de comunidad) y haz clic en su tarjeta.
2. Lee la pantalla de instalación: muestra todo lo que la integración declara y te pide aprobar (consulta la sección siguiente).
3. Haz clic en «Instalar». Gladys descarga la imagen Docker, inicia el contenedor y genera la interfaz de la integración: sus pestañas de dispositivos, descubrimiento y configuración. La documentación de la integración está disponible en el enlace «Documentación».

Para instalar una integración que aún no está en el catálogo, haz clic en la tarjeta «Instalar desde GitHub», pega la «URL del repositorio de GitHub» y haz clic en «Instalar». Gladys lee el manifiesto del repositorio y lo instala. Si el manifiesto no es válido, se listan los errores exactos.

Si una integración parece otra instancia de una ya instalada, Gladys te avisa: dos instancias pueden pelearse por la misma cuenta en la nube o los mismos dispositivos.

:::warning

Una integración de la comunidad no la mantiene el equipo de Gladys y no se revisa. Se ejecuta en un contenedor aislado, pero aun así puede acceder a la red: instala solo integraciones en las que confíes. Las estrellas, la antigüedad y la última actualización del repositorio se muestran en la pantalla de instalación.

:::

## Permisos solicitados al instalar

La pantalla de instalación lista lo que solicita la integración. Los permisos declarados se muestran antes de la instalación, nunca después:

- **Contenedores adicionales**: algunas integraciones ejecutan contenedores extra (una base de datos, un puente...). La pantalla lista su imagen, sus límites y los puertos que publican en tu máquina.
- **Hardware**: acceso a hardware de tu máquina, como aceleradores Coral, una GPU o dispositivos de vídeo. Para cada uno, la pantalla indica si el hardware está «Detectado» o «No detectado», y concedes o rechazas cada acceso. Puedes cambiarlo después en la pestaña «Supervisión», con «Guardar hardware»: Gladys recrea los contenedores afectados.
- **Solicitudes de descubrimiento de red**: los anuncios de red (mDNS, SSDP...) que Gladys captura en nombre de la integración. No puede capturar nada más.
- **Acceso a Wake-on-LAN**: el permiso para enviar paquetes Wake-on-LAN en tu red local.
- **Ubicación**: acceso a las coordenadas (latitud y longitud) de las casas configuradas en Gladys.
- **Webhooks de Internet (Gladys Plus)**: la integración recibe eventos desde Internet a través del relé de Gladys Plus. Requiere una suscripción a Gladys Plus y una clave Open API, que introduces en la integración.

Según su tipo, la pantalla también indica lo que la integración añade a Gladys: widgets del panel, disparadores y acciones de escenas, contratos de energía, un proveedor de meteorología, de calendario o de voz, un canal de mensajería.

## Encontrar tus integraciones instaladas

En **Integraciones**, la entrada «Instaladas» del menú lista las integraciones de la comunidad instaladas en tu instancia, con su estado. En las demás vistas, la insignia de estado solo aparece cuando hay algo que vigilar (error, detenida...).

## Actualizar una integración

Gladys nunca actualiza una integración por sí sola: tú decides cuándo. El catálogo se reconstruye cada hora y se guarda en caché hasta 30 minutos, así que una nueva versión puede tardar hasta 1 h 30 en ofrecerse.

Cuando hay una actualización disponible:

- aparece un contador junto a **Integraciones** en la cabecera, y una entrada «Para actualizar» en el menú del catálogo;
- la tarjeta de la integración muestra la versión instalada y la ofrecida, con un botón «Actualizar». La actualización se ejecuta en el sitio, y la tarjeta te indica el resultado;
- la pestaña «Supervisión» de la integración muestra un aviso con la versión ofrecida.

Cada número de versión enlaza con el registro de cambios de la integración en GitHub.

Para actualizarlo todo con un clic, abre «Para actualizar» y haz clic en «Actualizar todo». Las integraciones se actualizan una tras otra: cada contenedor se reinicia con su nueva versión. Mantén abierto el catálogo hasta el final (puedes cambiar de vista, pero salir del catálogo detiene las actualizaciones restantes). Si una actualización falla, las demás continúan, y las que han fallado se listan para que puedas abrirlas y leer sus registros.

Si la nueva versión requiere un Gladys más reciente, la tarjeta indica «requiere Gladys» con la versión y no ofrece el botón «Actualizar»: actualiza primero Gladys. Si una actualización no puede instalar la última versión (manifiesto no válido, imagen aún no publicada), Gladys te dice qué versión se omitió y por qué.

### Forzar la actualización

Si sabes que hay una versión publicada pero aún no se ofrece, abre la pestaña «Supervisión» y haz clic en «Forzar actualización». Gladys comprueba la última versión publicada, vuelve a descargar la imagen Docker y recrea el contenedor. También sirve para desbloquear un contenedor averiado: cuando no existe una versión más reciente, se vuelve a descargar la imagen de la versión instalada.

## Pestaña Supervisión

La pestaña «Supervisión» de una integración (solo para administradores) muestra:

- el estado del contenedor y el estado de conexión que publica la integración;
- la versión instalada, la imagen Docker, el repositorio y desde cuándo funciona el contenedor;
- los botones «Iniciar», «Detener» y «Reiniciar»;
- para las integraciones con contenedores adicionales: el estado de cada uno, un enlace «Abrir» por cada puerto publicado y la sección «Hardware»;
- «Actualizar» o «Forzar actualización», y «Desinstalar».

## Pestaña Registros

Cada integración funciona en su propio contenedor y tiene sus propios registros, en la pestaña «Registros»: haz clic en «Actualizar» para recargarlos y usa el selector «Contenedor» para leer los registros de un contenedor adicional. Para enviarlos y pedir ayuda, consulta [Cómo descargar los registros (logs) de Gladys Assistant](/es/docs/installation/logs/).

## Desinstalar una integración

Abre la pestaña «Supervisión», haz clic en «Desinstalar» y confirma con «Sí, desinstalar». Se eliminan el contenedor y la configuración de la integración. Los dispositivos que creó permanecen en Gladys hasta que los elimines.

Gladys te avisa cuando desinstalar tiene otras consecuencias: se eliminan los calendarios creados por una integración de calendario, los contratos de energía que tarifaba la integración dejan de tarifarse (se conservan sus costes existentes), y el asistente vuelve a Gladys Plus si la integración era su proveedor de IA.
