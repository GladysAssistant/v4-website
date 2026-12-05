---
id: devices
title: Mostrar dispositivos en el panel
description: "Controla tus dispositivos y consulta los valores de tus sensores directamente desde el panel de Gladys Assistant con el widget \"Dispositivos\"."
sidebar_label: Dispositivos
---

En Gladys Assistant puedes controlar tus dispositivos directamente desde el panel y mostrar los valores de tus sensores en la interfaz.

## Requisitos previos

Debes haber añadido al menos algunos dispositivos a Gladys (sin ellos es mucho menos emocionante 😄).

## Configuración

Abre el panel de control y [añade un widget](/es/docs/dashboard/intro#editar-el-panel).

Selecciona el widget "Dispositivos":

![Añadir el widget de dispositivos](../../../../../static/img/docs/en/dashboard/devices/select-widget.png)

Selecciona los dispositivos que quieres mostrar. Un widget «Dispositivos» nuevo se abre directamente en el selector de dispositivos:

- búsqueda por nombre y filtro por habitación;
- los dispositivos se listan por habitación, con sugerencias primero: dispositivos del mismo tipo que los que ya están en el widget y las principales características de los dispositivos añadidos en los últimos 7 días;
- una luz es una sola fila. Marcarla selecciona la luz entera.

Las características que ya están en el widget aparecen marcadas: puedes añadir y quitar dispositivos de una vez y luego validar.

Una vez elegidos los dispositivos, los ajustes del widget los muestran como una lista. Haz clic en una fila para darle un nombre para mostrar (si no, Gladys usa un nombre predeterminado), subirla o bajarla, o quitarla del widget. Reordena las filas arrastrando su asa. Tras quitar un dispositivo, se ofrece «Deshacer» durante unos segundos. El nombre del widget es opcional.

Haz clic en «Guardar».

![El widget de dispositivos](../../../../../static/img/articles/gladys-assistant-5-3-3/01-devices-widget-es.webp)

## Uso

Ahora puedes ver tus dispositivos en el panel, consultar sus últimos valores si son sensores o controlarlos directamente.

![Widget de dispositivos](../../../../../static/img/docs/en/dashboard/devices/devices-with-value.png)

## Luces

Los controles de una misma luz (encendido/apagado, brillo, color, temperatura de color) se agrupan en una sola fila: el tono de la lámpara, su nombre, su estado y un interruptor. Haz clic en la fila para abrir el panel de la luz: encendido, brillo, rueda de color y preajustes, temperatura de color. El color se aplica cuando levantas el dedo de la rueda.

Una luz que solo tiene una característica de encendido/apagado conserva un interruptor simple.

## Decir un texto en un dispositivo

Desde Gladys 5.3.5, un dispositivo capaz de leer un texto en voz alta (un altavoz, por ejemplo) tiene un botón «Anunciar…» en el widget. Haz clic en él, escribe el texto («Texto para decir...») y haz clic en «Enviar», o pulsa Intro. Gladys confirma con «Anuncio enviado a ...».

Si el anuncio falla, tu texto se conserva: te espera en «Anunciar…» para que puedas volver a enviarlo. La voz de Gladys Plus requiere una suscripción: si no, elige otra voz en la integración Inteligencia Artificial.

## Cuando falla un comando

Cuando controlas un dispositivo, el widget muestra el nuevo valor al instante. Si Gladys no puede enviar el comando, un mensaje nombra el dispositivo y dice por qué (por ejemplo, el dispositivo puede estar inaccesible, o su integración no está configurada), y el widget vuelve al estado real del dispositivo. Si es la propia Gladys la que no ha podido ser contactada, el mensaje indica que puede que el comando no se haya enviado.

## Si no se muestra ningún valor

Si tus dispositivos muestran "ningún valor reciente", significa que el dispositivo no ha enviado ningún valor recientemente.

![Dispositivos sin valor reciente](../../../../../static/img/docs/en/dashboard/devices/no-recent-value.png)

El umbral predeterminado es de 48 horas sin valores, pero puedes cambiarlo en `Ajustes` -> `Sistema` -> `Tiempo de caducidad de un estado`:

![Tiempo de caducidad de un estado](../../../../../static/img/docs/en/dashboard/devices/delay-before-expiring.png)
