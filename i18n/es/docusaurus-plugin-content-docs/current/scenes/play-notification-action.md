---
id: play-notification-action
title: Hablar en un altavoz
description: "Usa la acción Hablar en un altavoz en una escena de Gladys Assistant para que Gladys lea un texto en voz alta en un altavoz, con volumen fijo o calculado."
sidebar_label: Hablar en un altavoz
---

Esta acción hace que Gladys hable en un altavoz: el texto que escribes se convierte en voz y se reproduce en el altavoz que elijas. Es útil para anuncios, por ejemplo «la lavadora ha terminado» o los eventos del día.

La encuentras en el selector de acciones, en la categoría «Mensajes y notificaciones», con el nombre «Hablar en un altavoz».

## Qué necesitas

- **Un altavoz** integrado en Gladys y capaz de reproducir anuncios: [AirPlay](/es/docs/integrations/airplay), [Sonos](/es/docs/integrations/external/sonos), [Google Cast](/es/docs/integrations/external/google-cast) u otra integración de altavoz que admita anuncios. En la lista «Altavoz» solo aparecen los altavoces capaces de reproducir anuncios.
- **Una voz** para convertir el texto en habla. Por defecto, Gladys usa la voz de [Gladys Plus](/es/docs/plus/intro), que requiere una suscripción. Desde Gladys 5.3, puedes instalar en su lugar una integración de síntesis de voz y elegirla como voz de tu instancia en `Integraciones / Inteligencia artificial`. El editor de la acción muestra un enlace a este ajuste.

El anuncio se sirve en tu red local: el altavoz debe poder acceder a tu Gladys.

## Campos

- **Altavoz** (obligatorio): el altavoz que reproduce el anuncio.
- **Volumen** (obligatorio): el volumen del anuncio, de 0 a 100 %.
  - **Simple**: un volumen fijo, ajustado con un control deslizante. Si nunca tocas el control, no se envía ningún volumen y el altavoz conserva el suyo por defecto.
  - **Calculado**: un cálculo basado en variables de la escena, por ejemplo para hablar más bajo por la noche. El resultado se redondea y se mantiene entre 0 y 100. Pulsa `{{` para insertar una variable y consulta las [funciones matemáticas](/es/docs/scenes/math-functions).
- **Mensaje que se dirá en el altavoz** (obligatorio): el texto que se lee. Pulsa `{{` para insertar variables, producidas por una acción situada antes de esta o por el activador de la escena. Consulta las [variables de escena](/es/docs/scenes/variables).

## Variables producidas

La acción no produce ninguna variable.

## Ejemplo: anunciar los eventos del día

1. Activador: cada día laborable a las 7:30.
2. Añade una acción «Obtener eventos del calendario» para «Hoy». Consulta [Obtener eventos del calendario](/es/docs/scenes/calendar-events-action).
3. Añade una acción «Hablar en un altavoz» en el altavoz de la cocina, con un texto compuesto por «Hoy:» y la variable «Frase resumen de los eventos». Elige el volumen «Calculado» con un cálculo si quieres un volumen más bajo a primera hora de la mañana.

## Límites

- Si no se puede acceder al altavoz o a la voz, la acción falla y la escena se detiene.
- Con la voz de Gladys Plus, el anuncio falla si la suscripción no está activa. Puedes elegir otra voz en la integración Inteligencia artificial.
- Un volumen «Calculado» que no da un número detiene la escena con un error.
- Para reproducir una canción, un álbum, una lista de reproducción o una radio, consulta [Reproducir música en un altavoz](/es/docs/scenes/play-media-action).
