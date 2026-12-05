---
id: sun
title: "Widget del sol"
description: "Muestra el amanecer, el atardecer, el alba, el mediodía solar, el anochecer y la posición del sol sobre tu casa en el panel de Gladys Assistant, como una curva de horizonte."
sidebar_label: Sol
---

El widget «Sol» muestra la posición del sol a lo largo del día, para una de tus casas. Gladys lo calcula a partir de la latitud y la longitud de la casa: no hace falta ninguna integración meteorológica ni ningún servicio de internet.

![El widget del sol junto al widget del tiempo en un panel](../../../../../static/img/articles/gladys-4-86-biggest-release/02-weather-sun-widgets-en.png)

Desde Gladys 4.86, muestra:

- las horas del «Amanecer» y del «Atardecer», en grande;
- una curva de la elevación del sol a lo largo del día, trazada alrededor del horizonte, con un sol que marca la posición actual;
- las horas del «Alba», del «Mediodía solar» y del «Anochecer»;
- el «Azimut» y la «Elevación» actuales del sol, en grados.

El widget se actualiza cada minuto.

## Requisitos

Tu casa debe tener una ubicación. Abre la casa en los ajustes y colócala en el mapa, para que tenga coordenadas (consulta [el widget del tiempo](/es/docs/dashboard/weather), que necesita lo mismo).

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Sol» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición).

El widget tiene una única opción: «Seleccione una casa. Usaré su latitud/longitud para calcular la posición del sol.». Elige tu casa en la lista y haz clic en «Guardar».

## Límites

- Sin casa seleccionada, el widget muestra «Seleccione una casa en la configuración del widget.».
- Si la casa no tiene coordenadas: «Esta casa no tiene coordenadas. Configure primero la ubicación de la casa.».
- Ante cualquier otro error: «Ocurrió un error al obtener los datos solares. Vuelva a intentarlo.».
- En una región polar, cuando el sol no cruza el horizonte un día dado, las horas que no se pueden calcular se muestran como «--:--».
