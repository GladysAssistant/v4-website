---
id: houses-and-rooms
title: "Viviendas y habitaciones"
description: "Crea viviendas y habitaciones en Gladys, indica la ubicación de tu casa para el tiempo y el amanecer, y configura el código y el retraso de activación de la alarma."
sidebar_label: Viviendas y habitaciones
---

Una **vivienda** contiene **habitaciones**, y cada dispositivo pertenece a una habitación. Las viviendas y las habitaciones organizan tus dispositivos en las páginas [Dispositivos](/es/docs/using-gladys/devices) y [Actividad](/es/docs/using-gladys/activity), en los paneles y en las escenas. La ubicación de la vivienda también se usa para el tiempo, el amanecer y el atardecer, y para saber cuándo estás en casa.

Las encuentras en `Configuración / Viviendas`.

![Las viviendas en la configuración, con una vivienda abierta](../../../../../static/img/docs/es/using-gladys/houses-and-rooms/houses-settings.webp)

## La lista de viviendas

La página lista tus viviendas, con el número de habitaciones de cada una, si tiene ubicación y si hay un código de alarma definido. Usa «Buscar viviendas» para filtrar la lista. Haz clic en «Nueva» («Crear una vivienda») para añadir una. Haz clic en una vivienda para abrirla.

Si todavía no tienes ninguna vivienda, la página te invita a crear la primera.

## Editar una vivienda

Una vivienda tiene varias secciones.

**Identidad**

- El «Nombre» de la vivienda, de 1 a 40 caracteres. Dos viviendas no pueden tener el mismo nombre.

**Ubicación** (opcional)

- Busca tu dirección o haz clic en el mapa para colocar la vivienda. La búsqueda de direcciones usa OpenStreetMap (Nominatim): la dirección que escribes se envía a este servicio externo.
- En el móvil, «Usar mi ubicación actual» pide tu posición al navegador, lo que solo funciona con HTTPS (por ejemplo a través de [Gladys Plus](/es/docs/plus/intro)). También puedes colocar la vivienda en un mapa a pantalla completa.

**Habitaciones**

- Escribe un nombre y haz clic en «Agregar» para añadir una habitación. En el móvil, una lista de habitaciones habituales (salón, cocina, dormitorio...) permite añadir habitaciones con un toque.
- El nombre de una habitación tiene de 1 a 40 caracteres. Debe ser único en toda tu instancia de Gladys, no solo en su vivienda: si tienes varias viviendas, añade el nombre de la vivienda para distinguir dos «Cocina».
- Haz clic en el botón de eliminar junto a una habitación para borrarla. La habitación se elimina al guardar la vivienda. Sus dispositivos se conservan, sin habitación.

**Alarma**

- El «Código de la alarma» que la desactiva: un código numérico de 4 a 8 dígitos. Déjalo vacío si no usas la alarma. Un botón muestra u oculta el código.
- El «Retraso antes de activar la alarma»: «Sin retraso», 5, 10, 15, 30 segundos o 1 minuto. Solo se aplica cuando la alarma se activa a mano, no desde una escena.

Consulta el [widget Alarma](/es/docs/dashboard/alarm) para usar la alarma desde el panel.

Haz clic en «Guardar casa» para guardar tus cambios. En el móvil, la lista muestra una marca «Cambios sin guardar» cuando una vivienda tiene cambios sin guardar.

## Eliminar una vivienda

Haz clic en «Eliminar casa» y después en «Confirmar eliminación de la casa». La vivienda y todas sus habitaciones se eliminan, y no se puede deshacer.

## Páginas relacionadas

- [Dispositivos](/es/docs/using-gladys/devices)
- [Mapas y zonas](/es/docs/using-gladys/map)
- [Widget Alarma](/es/docs/dashboard/alarm)
