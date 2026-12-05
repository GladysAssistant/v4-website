---
id: link
title: "Widget de enlace"
description: "Añade un widget de enlace al panel de Gladys Assistant para abrir Zigbee2MQTT, Tasmota, tu router, tu NAS o una cámara con un clic, con un título y un icono."
sidebar_label: Enlace
---

El widget «Enlace» es un botón en tu panel que abre una dirección web en una pestaña nueva: la interfaz de Zigbee2MQTT, de un enchufe Tasmota, de tu router, de tu NAS, de una cámara...

![El widget de enlace en el panel](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/03.jpg)

Muestra un icono, el título y una pequeña flecha que indica que el enlace se abre fuera de Gladys. Sin título, se muestra la propia dirección. El widget está disponible desde Gladys 4.78.

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Enlace» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición).

![La configuración del widget de enlace](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/02.png)

El editor ofrece:

| Opción | Qué hace |
| --- | --- |
| «Título» | El texto del widget («Ej.: Tasmota - Enchufe de la sala»). Vacío: se muestra la dirección en su lugar. |
| «URL» | La dirección a abrir («http://192.168.1.50»). |
| «Icono» | Uno de ocho iconos: «Enlace» (por defecto), «Sitio web», «Servidor», «Almacenamiento (NAS)», «Red Wi-Fi», «Interfaz web», «Dispositivo conectado» o «Casa». |

Haz clic en «Guardar» cuando termines.

## Límites

- Sin dirección, el widget muestra «No hay ninguna URL configurada.».
- El enlace se abre en una pestaña nueva de tu navegador, que debe poder alcanzar la dirección. Una dirección de tu red local (`192.168.x.x`) se abre desde tu red doméstica, pero no desde fuera sin una VPN, aunque uses Gladys a través de Gladys Plus.
- El widget no comprueba que la dirección responda.
