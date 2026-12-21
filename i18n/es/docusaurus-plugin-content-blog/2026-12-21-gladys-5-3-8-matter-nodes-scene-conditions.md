---
title: "Gladys Assistant 5.3.8: dispositivos Matter con nombres legibles y escenas que dicen lo que comprueban"
description: "Gladys 5.3.8 da a los dispositivos Matter nombres legibles, una ficha por dispositivo con su red, sus controladores y sus dispositivos, y un estado no disponible cuando un dispositivo se desconecta. En el editor de escenas del móvil, un bloque Si / Entonces / Si no dice ahora lo que comprueban sus condiciones, y los tramos de tarifa de la energía se muestran en tu idioma."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-8-es.jpg
slug: gladys-5-3-8-matter-nodes-scene-conditions
---

¡Hola a todos!

Hoy llega una nueva versión de Gladys, la 5.3.8 🎉

La gran novedad de esta versión es **Matter**: los dispositivos reciben ahora **nombres legibles** al emparejarlos, cada dispositivo Matter tiene **su propia ficha** (red, señal, controladores, dispositivos), y Gladys muestra por fin cuándo un dispositivo está **no disponible**.

En el editor de escenas del móvil, **un bloque Si / Entonces / Si no dice ahora lo que comprueban sus condiciones**, y el precio de la electricidad muestra **los tramos de tarifa en tu idioma**. Y una buena tanda de pequeñas correcciones visuales en el móvil.

![La ficha de un puente Matter, un bloque Si / Entonces / Si no que muestra sus condiciones y el precio de la electricidad en un día Tempo rojo, en el móvil](../../../static/img/articles/gladys-assistant-5-3-8/00-hero-es.webp)

{/* truncate */}

## Matter: nombres legibles, una ficha por dispositivo y un estado no disponible

### Nombres legibles

Hasta ahora, un dispositivo Matter recién emparejado se llamaba algo como `OnOff - 1`. Gladys propone ahora un nombre construido a partir del producto y del papel de cada parte, en tu idioma: «Regleta del salón – Toma 2», «Sensor del despacho – Humedad», o simplemente «Lámpara de la entrada» cuando el producto solo contiene un dispositivo. Un dispositivo detrás de un puente toma su propia etiqueta.

**Actualizar** y **Actualizar dispositivo existente** conservan también los nombres de las funcionalidades que ya están en Gladys, en lugar de sobrescribirlos. Los dispositivos existentes nunca se renombran.

### Tus dispositivos Matter, tal como los conoces

La pestaña **Configuración** de Matter lista ahora los dispositivos emparejados (los «nodos») en filas: su red, su nombre, la marca y el producto, el firmware, el número de dispositivos Gladys que contienen, y si están conectados o sin conexión.

![Los nodos Matter en la configuración: una regleta y un sensor en Thread, un puente Hue en Ethernet y un enchufe Wi-Fi sin conexión](../../../static/img/articles/gladys-assistant-5-3-8/01-matter-nodes-es.webp)

Un clic en una fila abre su ficha:

- **El estado y el último contacto**, actualizado mientras la ficha está abierta.
- **El aparato**: fabricante, producto, firmware, versión de hardware, número de serie.
- **La red**: Wi-Fi, Thread o Ethernet, calidad de la señal, rol y canal Thread, alimentación, direcciones IP.
- **Los controladores con acceso**: Gladys y las demás aplicaciones con las que se comparte el dispositivo (Apple Casa, Google Home…).
- **Sus dispositivos**, con su disponibilidad, y para un puente, **los dispositivos que hay detrás**, accesibles o no.

Abajo de la ficha hay tres acciones: **Identificar** (el dispositivo parpadea o pita durante 15 segundos, práctico para saber qué enchufe es cuál), **Compartir con otra aplicación** (una ventana de emparejamiento de 15 minutos, con un código QR y un código manual para añadir el dispositivo a Apple Casa, Google Home, Alexa o SmartThings, mientras Gladys sigue controlándolo) y **Quitar este nodo**.

El árbol de endpoints y clústeres, y la exportación JSON, siguen ahí para los curiosos: detrás de un interruptor **Modo experto**.

![La ficha de una regleta Thread con su señal, su rol Thread y sus controladores, y la ficha de un puente con un dispositivo al que no puede llegar](../../../static/img/articles/gladys-assistant-5-3-8/02-matter-sheet-es.webp)

### Dispositivos no disponibles

Gladys vigila ahora cada dispositivo Matter. Cuando uno se desconecta, o cuando un puente indica que ya no puede llegar a uno de sus dispositivos, el dispositivo aparece **No disponible** con el motivo, en directo, en las páginas de Matter. Una orden enviada a ese dispositivo se rechaza al instante, con un mensaje de error, en lugar de esperar en vano.

Una reconexión corta no hace parpadear el dispositivo: Gladys espera 30 segundos antes de declararlo no disponible. Y el último contacto se conserva tras un reinicio de Gladys. El panel todavía no muestra este estado.

También en Matter: un sensor de luminosidad a pilas que aún no conoce su valor ya no envía **1 lux**, una «oscuridad total» que podía activar tus escenas de oscuridad sin motivo.

## Escenas: un bloque Si / Entonces / Si no dice lo que comprueba

En el editor de escenas del móvil, la cabecera de un bloque **Si / Entonces / Si no** (o **Mientras**) solo listaba el tipo de sus condiciones: «Condición de hora», «Condición sobre variables»… Había que abrir el bloque para saber lo que comprobaba de verdad.

La cabecera muestra ahora sus condiciones, una línea por condición: la primera sola, y las siguientes precedidas por la **Y** del bloque:

- `Entre las 06:30 y las 22:30 · Lun → Vie`
- `Y Living room sensor (Temperature) < 19 °C`
- `Y Si la vivienda no está vacía · Home`

![Una escena con un bloque Si / Entonces / Si no cuya cabecera muestra sus tres condiciones, en el editor del móvil](../../../static/img/articles/gladys-assistant-5-3-8/03-scene-conditions-es.webp)

Los resúmenes son más claros en todas partes, también en el ordenador: una condición de hora muestra `Entre las 06:00 y las 20:00`, `Después de las 06:00` o `Antes de las 20:00`, los días son cortos (`Lun → Vie`, `Cada día`), una condición sobre variables con varias filas muestra `… O +1` (sus filas se combinan con una O), y una condición de planificación horaria dice si comprueba que estamos dentro o fuera de las franjas.

La acompañan dos correcciones de escenas:

- **Alternar una luz**: una luz que nunca había enviado su estado (una bombilla emparejada sin conexión, una luz MQTT sin su primer mensaje) se quedaba apagada al alternarla. Ahora se enciende, como ya hacía un interruptor.
- **Disparadores «durante N minutos»**: cuando el dispositivo se eliminaba o se volvía a emparejar durante la espera, el disparador podía quedarse bloqueado hasta reiniciar Gladys. Ahora vuelve a arrancar con normalidad.

## Energía: los tramos de tarifa en tu idioma

El widget **Precio de la electricidad** mostraba el tramo de tarifa tal como se guarda en el contrato, en inglés: `red off-peak` para un contrato Tempo. Los tramos de los contratos modelo se muestran ahora en tu idioma: **Rojo punta**, **Rojo valle**, **Azul valle**, **Horas valle**… en la insignia del widget, junto al próximo precio y en la vista previa del asistente de contratos.

![El panel de Energía, con el precio de la electricidad en un día Tempo rojo y su tramo de tarifa](../../../static/img/articles/gladys-assistant-5-3-8/04-energy-price-es.webp)

Solo cambia la visualización: tus contratos, tus escenas y la API conservan los mismos valores. Una etiqueta que hayas renombrado tú mismo se muestra tal como la escribiste. ¡Gracias al miembro de la comunidad que lo [pidió en el foro](https://community.gladysassistant.com/t/libelles-des-tarifs-dans-la-langue-de-l-utilisateur-bleu-hc-plutot-que-blue-off-peak/11564)!

**EDF Tempo**: el color del día siguiente llega ahora al calendario Tempo en cuanto se anuncia. Hasta ahora solo llegaba al día siguiente: la víspera por la noche, el widget mostraba el precio azul valle como próximo precio, y desde las 6:00 hasta el anuncio el precio actual era incorrecto, de modo que una escena que esperaba el precio rojo punta se activaba hacia las 11:30 en lugar de las 6:00. Los costes acababan siendo correctos, pero no el precio mostrado mientras tanto. Consulta la [documentación del seguimiento de energía](/es/docs/integrations/energy-monitoring) para configurar tu contrato.

## Pequeñas correcciones visuales en el móvil

Se corrige una tanda de pequeños fallos visuales señalados en el foro:

- **Actividad**: el campo de fecha era una píldora vacía en iPhone. Ahora tiene un icono de calendario y la etiqueta «Fecha».
- **Dispositivos**: los filtros vuelven a alinearse cuando pasan a otra línea, y los iconos de búsqueda y de orden se ven en modo claro. La primera y la última tarjeta de la lista están redondeadas como las demás.
- **Integraciones**: el orden es una píldora, como en todas partes.
- **Panel**: un widget de dispositivos sin nombre tiene el mismo espacio por encima y por debajo de sus filas.
- **Filas de chips** (filtros de la actividad, menú de ajustes, pestañas de una integración): los chips ya no saltan cuando aparece o desaparece una flecha al desplazarse.

![La página de Actividad con su campo de fecha y la página de Dispositivos con sus filtros alineados, en el móvil](../../../static/img/articles/gladys-assistant-5-3-8/05-visual-fixes-es.webp)

¡Gracias al miembro de la comunidad que los [listó en el foro](https://community.gladysassistant.com/t/petites-corrections-graphiques/11773)!

También se corrigen los **indicadores de los widgets de las integraciones externas**: el valor está ahora centrado en el arco, y un valor largo (`1 250 W`) se reduce para caber dentro en lugar de desbordarse. ¡Gracias al miembro de la comunidad que lo [pidió](https://community.gladysassistant.com/t/demande-amelioration-des-jauges-des-integrations-externes/11740)!

## Y además

- **Búsqueda de dispositivos**: ahora ignora los acentos. `habitacion` encuentra «Habitación», `coeur` encuentra «Cœur de maison» y `strasse` encuentra «Straße». Funciona en la pestaña Dispositivos de cada integración, en la página Dispositivos, en el historial en directo y en la búsqueda de escenas.
- **Gladys Plus**: la tarjeta **Reloj** de **Ajustes → Sistema** mostraba siempre un error a través de Gladys Plus, aunque funcionaba en local. ¡Corregido, gracias al miembro de la comunidad que lo [señaló](https://community.gladysassistant.com/t/erreur-horaire-sur-un-capteur-sonoff/11698)!
- **Gladys Plus**: la página de Usuarios, la invitación y la página de precios lo dicen claramente: **una suscripción por hogar**, y las cuentas de tu familia están incluidas sin coste adicional. Un miembro de la familia debe crear su cuenta desde el enlace del email de invitación: registrarse en la web crea una cuenta separada, con su propia suscripción.
- **Integraciones externas**: una contraseña dentro de una URL (el flujo `rtsp://usuario:contraseña@…` de una cámara, por ejemplo) se oculta en los parámetros técnicos del dispositivo: `rtsp://admin:••••••@192.168.1.10:554/…`. El valor guardado no cambia.
- **Integraciones externas**: una tarjeta de widget recarga ahora su contenido cuando vuelve la conexión en directo (un ordenador o una tableta que se despierta, un corte de red), en lugar de quedarse desfasada hasta una hora.
- **Bluetooth**: una pequeña corrección en la codificación de los valores, sin cambio visible hoy.

Son 17 pull requests desde la versión 5.3.7.

## Gracias a los colaboradores

Muchas gracias a [@bertrandda](https://github.com/bertrandda) por todo el trabajo en Matter (nombres, fichas, estado no disponible), a [@Pierre-Gilles](https://github.com/Pierre-Gilles) por las cabeceras de los bloques de escena y las correcciones de Gladys Plus, a [@smuteau](https://github.com/smuteau) por los tramos de tarifa, EDF Tempo, la búsqueda sin acentos y las correcciones de las integraciones externas, a [@huangkongsheng](https://github.com/huangkongsheng) por las correcciones de escenas, Matter y Bluetooth, y a [@cicoub13](https://github.com/cicoub13) por los indicadores y las pequeñas correcciones visuales. ¡Y gracias a todos los que han señalado errores e ideas en el foro y en GitHub!

Nos vemos en [el foro](https://community.gladysassistant.com/) si quieres hablar de esta versión :)

## ¿Cómo actualizar?

Como siempre, Gladys se actualiza automáticamente en 24 horas si usas Watchtower; si no, puedes hacerlo con un clic desde los ajustes.

El [CHANGELOG completo de la 5.3.8](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.8) está en GitHub.
