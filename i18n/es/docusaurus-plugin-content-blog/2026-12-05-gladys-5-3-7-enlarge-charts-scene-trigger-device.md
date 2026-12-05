---
title: "Gladys Assistant 5.3.7: gráficos que se amplían y escenas que saben qué dispositivo las activó"
description: "Gladys 5.3.7 abre un gráfico del panel en una vista grande, con sus ejes, una tabla de mín. / media / máx. y un zoom, y pasa a las acciones de una escena el dispositivo que la activó. El chat de IA muestra ahora cuándo Gladys está pensando, y las integraciones nativas obsoletas empujan hacia su sustituta antes de su eliminación a principios de 2027."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-7-es.jpg
slug: gladys-5-3-7-enlarge-charts-scene-trigger-device
---

¡Hola a todos!

Hoy llega una nueva versión de Gladys, la 5.3.7 🎉

Dos funciones pedidas desde hace tiempo en el foro llegan con esta versión: **un gráfico del panel se abre ahora en una vista grande, para leerlo de cerca**, y **una escena sabe ahora qué dispositivo la activó**.

El chat de IA **muestra también cuándo Gladys está pensando**, y las integraciones nativas obsoletas empujan ahora claramente hacia su sustituta, antes de su eliminación a principios de 2027.

![Un gráfico ampliado, las variables del disparador en una escena y Gladys pensando en el chat, en el móvil](../../../static/img/articles/gladys-assistant-5-3-7/00-hero-es.webp)

{/* truncate */}

## Panel: ampliar un gráfico

Un gráfico en un panel está hecho para un vistazo: unos centímetros de ancho, a menudo sin ejes. Los widgets de gráfico tienen ahora un botón **Ampliar el gráfico**, que abre el mismo gráfico en una vista grande encima del panel.

- **El mismo periodo que el widget**: si lo cambias en la vista grande, el widget lo conserva al cerrarla. Abrirla no cuesta ninguna petición nueva.
- **Los ejes se muestran siempre**, y el gráfico ocupa toda la altura disponible.
- **La tabla de las series es la leyenda**: mín., media, máx. y último valor de lo que se ve en pantalla. Un clic en una fila muestra u oculta su serie.
- **Hacer zoom**: arrastra una selección con el ratón, o pellizca con dos dedos en el móvil. La tabla y el eje vertical siguen el rango ampliado, y un botón lo restablece.
- En el móvil, la vista se abre como una hoja desde la parte inferior de la pantalla, y se cierra deslizando hacia abajo o con el botón «atrás».

![El gráfico ampliado en un ordenador, con sus ejes y la tabla mín. / media / máx. de sus dos series](../../../static/img/articles/gladys-assistant-5-3-7/01-chart-desktop-es.webp)

¡Gracias al miembro de la comunidad que [lo pidió en el foro](https://community.gladysassistant.com/t/etre-capable-de-zoomer-sur-la-vue-graphique-du-dashboard-pour-lafficher-en-grand/7033)!

## Escenas: saber qué dispositivo activó la escena

Para saber qué puerta se acababa de abrir, hacía falta una escena por puerta. Una escena iniciada por un disparador **Cambio de estado del dispositivo** pasa ahora cuatro variables a sus acciones:

| Variable | Lo que contiene |
|---|---|
| Nombre del dispositivo disparador | el nombre del dispositivo cuya función cambió |
| Nombre de la función disparadora | el nombre de esa función |
| Nuevo valor del disparador | el valor que activó la escena |
| Valor anterior del disparador | el valor justo antes |

Pulsa `{{` en un mensaje, un SMS, una petición HTTP, un mensaje MQTT, una acción «Preguntar a la IA», una fórmula… y elígelas en la lista. Una sola escena que vigila todas tus puertas envía ahora «La puerta del garaje se acaba de abrir» 🎯

![Las variables del disparador propuestas en el mensaje de una escena](../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-es.webp)

Los textos de ayuda del editor de escenas también lo dicen ahora: una variable viene de una casilla situada antes de la acción, **o del disparador de la escena**. ¡Gracias al miembro de la comunidad que [lo pidió en el foro](https://community.gladysassistant.com/t/avoir-la-possibilite-de-recuperer-qui-a-declencher-la-scene/8534)!

## Chat de IA: ver que Gladys está pensando

Cuando le hacías una pregunta a la IA, solo una pequeña línea gris mostraba que había una petición en curso, y desaparecía en cuanto la IA usaba una herramienta, aunque siguiera trabajando. Ahora, mientras Gladys prepara su respuesta:

- **Un aura** con los colores de Gladys gira alrededor de su avatar.
- **Una frase corta** cambia cada pocos segundos: «Pensando…», «Atando cabos…», «Calentando mis neuronas…»
- **El tiempo de espera** aparece a los 3 segundos, así que una respuesta larga (varias herramientas, una escena que crear) nunca parece un chat congelado.
- **Salir del chat y volver** mientras Gladys trabaja mantiene el indicador.

![Gladys pensando en el chat, con su aura, su frase y el tiempo de espera](../../../static/img/articles/gladys-assistant-5-3-7/03-chat-thinking-es.webp)

Las respuestas también llegan antes: el pequeño retraso aleatorio que imitaba la escritura ha desaparecido. Con «reducir movimiento» activado en tu sistema, nada se mueve, y los lectores de pantalla anuncian una sola vez «Gladys está pensando».

## Integraciones obsoletas: es hora de migrar

19 integraciones nativas (Tuya, Philips Hue, TP-Link, eWeLink, Tasmota, Broadlink, Netatmo, Sonos, Z-Wave JS UI, Nuki, MELCloud, Google Cast, Telegram, OpenWeather…) se sustituyen por integraciones externas mantenidas por la comunidad. **Se eliminarán de Gladys a principios de 2027**.

- **Un banner rojo** en estas integraciones lo indica, con un botón **Instalar la nueva integración** y un enlace a su documentación.
- **Ya no se pueden añadir dispositivos** en las 13 integraciones de dispositivos obsoletas: las pestañas de descubrimiento explican ahora por qué y remiten a la nueva integración. Tus dispositivos existentes siguen funcionando y se pueden seguir editando.
- **Una vez instalada la nueva integración** y añadidos tus dispositivos en ella, haz clic en **Migrar** en cada dispositivo antiguo y comprueba el emparejamiento de sus funciones: una función emparejada conserva su historial, sus escenas y sus paneles, pero una función sin emparejar pierde su historial y hay que editar sus escenas. Algunas funciones se emparejan a mano: sigue la guía de migración en la documentación de la nueva integración.
- **Xiaomi** no tiene sustituta externa: su página remite a Zigbee2MQTT y Matter.

![El banner rojo y la pestaña de descubrimiento cerrada de la integración Tuya obsoleta](../../../static/img/articles/gladys-assistant-5-3-7/04-deprecated-es.webp)

Si un dispositivo no es compatible con la nueva integración, ahora es el momento de decírselo a su autor, mientras la integración nativa sigue funcionando 🙏

## Y también

- **Widget del tiempo**: sus iconos animados hacían que el navegador redibujara la página sin parar, hasta más de un núcleo de procesador entero mientras el panel estaba en pantalla. Los iconos son ahora estáticos: mismos dibujos, sin animación. ¡Gracias al miembro de la comunidad que [lo midió](https://github.com/GladysAssistant/Gladys/issues/3461)!
- **Editor de escenas**: cuando una acción detenía la escena (una fórmula que falla, por ejemplo), su paso se quedaba resaltado en azul. Corregido, ¡gracias al miembro de la comunidad que [lo comunicó](https://github.com/GladysAssistant/Gladys/issues/3456)!
- **Gladys Plus**: una copia de seguridad restaurada reconstruye ahora la base de datos del historial directamente a partir de sus datos, lo que es más fiable. Las páginas de registro y de recuperación ya no remiten al correo del soporte, porque ahora todo se puede hacer por tu cuenta, y sus mensajes de error son más claros.
- **Zigbee2MQTT** pasa a la 2.14.4 (nuevos dispositivos, muchas correcciones de dispositivos). Zigbee2MQTT se reinicia una vez tras la actualización, y tu red y tus dispositivos se conservan.
- **«Anunciar…» en el widget de dispositivos**: en una pantalla táctil, el foco vuelve al botón al cerrar la hoja, y la API rechaza un texto leído en voz alta en una función que no sabe hablar.
- **Ajustes de las casas**: lo que escribías en la búsqueda podía borrarse mientras se cargaba la lista. Corregido.
- **Seguridad**: dependencias actualizadas (`cross-spawn`, `ws`, `dompurify`).

Son 21 pull requests desde la versión 5.3.6.

## Gracias a los colaboradores

Muchas gracias a [@Pierre-Gilles](https://github.com/Pierre-Gilles) por los gráficos ampliados, las variables del disparador, el indicador de la IA, las integraciones obsoletas y la mayoría de las correcciones, a [@smuteau](https://github.com/smuteau) por las correcciones de «Anunciar…», y a [@cicoub13](https://github.com/cicoub13) por la actualización de Zigbee2MQTT. ¡Y gracias a todos los que habéis comunicado errores e ideas en el foro y en GitHub!

Nos vemos en [el foro](https://community.gladysassistant.com/) si quieres hablar de esta versión :)

## ¿Cómo actualizar?

Como siempre, Gladys se actualiza automáticamente en un plazo de 24 horas si usas Watchtower; si no, puedes hacerlo con un clic desde los ajustes.

El [CHANGELOG completo de la 5.3.7](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.7) está en GitHub.
