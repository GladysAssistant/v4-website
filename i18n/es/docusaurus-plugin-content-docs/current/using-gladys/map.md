---
id: map
title: "Mapas y zonas"
description: "La página Mapas muestra tus usuarios, viviendas y zonas en un mapa. Crea zonas para activar escenas cuando alguien entra o sale de un lugar, en ordenador o móvil."
sidebar_label: Mapas y zonas
---

La página **Mapas** muestra dónde están las personas y las viviendas de tu instancia de Gladys, y te permite dibujar **zonas**.

La encuentras en el menú principal: `Mapas`.

![La página Mapas, con dos zonas y las personas que están en ellas](../../../../../static/img/docs/es/using-gladys/map/maps-page.webp)

## Qué muestra el mapa

- **Usuarios**: una imagen redonda en la última posición conocida de cada usuario. La posición viene de una integración que sigue los teléfonos, como [Owntracks](/es/docs/integrations/owntracks). Un usuario sin posición conocida no aparece.
- **Viviendas**: un marcador en cada [vivienda](/es/docs/using-gladys/houses-and-rooms) que tiene una posición.
- **Zonas**: un círculo de color con el nombre de la zona.

Al abrirse, el mapa se ajusta para mostrar todos estos elementos.

## ¿Qué es una zona?

Una zona es un círculo en el mapa, definido por un centro y un radio. Gladys usa las zonas para saber cuándo un usuario entra o sale de un lugar («Trabajo», «Colegio», «Casa»). Después puedes activar una escena con ese evento: consulta [Cuando un usuario entra en una zona o sale de ella](/es/docs/scenes/zone).

## Crear una zona

1. En el mapa, haz clic en «Crear nueva zona».
2. Escribe un «Nombre». Cada zona necesita su propio nombre.
3. Haz clic en el mapa para colocar el centro de la zona.
4. Escribe el «Radio (en metros)»: de 10 m a 50 km.
5. Elige un «Color».
6. Haz clic en «Crear zona».

Si falta algún campo, Gladys te lo indica en lugar de guardar.

## Editar o eliminar una zona

Haz clic en una zona del mapa para abrirla. Cambia su nombre, posición, radio o color y haz clic en «Actualizar zona». «Eliminar zona» la borra: las escenas activadas por esta zona dejarán de ejecutarse, y no se puede deshacer.

## En el móvil

En una pantalla pequeña, la página de la zona ocupa toda la pantalla, con el mapa encima de un panel.

- Toca el mapa para colocar la zona, arrastra el círculo para moverlo y arrastra el tirador de su borde para cambiar su tamaño.
- Dos botones colocan la zona en tu posición («Colocar la zona en mi posición») o en tu vivienda («Colocar la zona en mi casa»). El botón de posición necesita que el navegador conozca tu ubicación, lo que solo funciona con HTTPS (por ejemplo a través de [Gladys Plus](/es/docs/plus/intro)).
- El panel ajusta el nombre, el color y el radio (un campo, un deslizador y botones de menos y más), e indica qué falta todavía para guardar.
- Tocar el nombre de una zona en el mapa abre esa zona.

Consulta [Gladys en tu teléfono](/es/docs/installation/phone) para las demás pantallas móviles.

## Páginas relacionadas

- [Cuando un usuario entra en una zona o sale de ella](/es/docs/scenes/zone)
- [Owntracks](/es/docs/integrations/owntracks)
- [Viviendas y habitaciones](/es/docs/using-gladys/houses-and-rooms)
