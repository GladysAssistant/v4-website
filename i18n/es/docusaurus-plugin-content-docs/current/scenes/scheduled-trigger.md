---
id: scheduled-trigger
title: Disparador programado
description: "Programa escenas de Gladys Assistant para que se ejecuten cada mes, cada semana, cada día, a intervalos o en un día concreto, para una domótica totalmente basada en el tiempo."
sidebar_label: Disparador programado
---

En domótica es habitual querer programar una escena: ¿todos los días? ¿Una vez al día? ¿Una vez a la semana? ¿Una vez al mes? ¿Cada 15 minutos?

Gladys ofrece un disparador que te permite programar la ejecución de una escena.

Hay 6 tipos de programación posibles:

- Cada mes
- Cada semana
- Cada día
- A intervalos
- En un día concreto
- Franjas horarias

Veamos las distintas opciones disponibles:

## Cada mes

Este disparador te permite programar la ejecución de una escena cada mes, en un día concreto del mes.

Es útil, por ejemplo, si quieres ejecutar una escena el día 1 de cada mes.

![Escena programada cada mes](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-month.jpg)

## Cada semana

Este disparador te permite ejecutar una escena ciertos días de la semana a una hora concreta.

Probablemente es el disparador más utilizado, porque te permite configurar cualquier elemento de tu "rutina diaria".

Si quieres despertarte con una escena personalizada todos los días laborables (de lunes a viernes) a las 7:00, tu escena tendrá este aspecto:

![Escena programada cada semana](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-week.jpg)

## Cada día

Este disparador te permite ejecutar una escena todos los días a una hora concreta.

Es útil para todas las tareas recurrentes que se repiten todos los días de la semana.

![Escena programada cada día](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-day.jpg)

## Intervalo

Este disparador es especial. Te permite programar una escena no por "día", sino a un intervalo determinado (por ejemplo: cada 30 segundos, cada 15 minutos, cada hora).

Ejemplo:

![Escena programada a intervalos](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-interval.jpg)

## En una fecha concreta

Este disparador te permite programar tu escena en un día concreto y a una hora concreta.

Ejemplo: 4 de junio de 2020 a las 14:00.

![Escena programada en una fecha concreta](../../../../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-specific-day.jpg)

## Franjas horarias

Desde Gladys 5.3.1, este disparador ejecuta la escena **al inicio y al final de cada franja** de una planificación semanal. Una sola escena basta para encender un dispositivo por la mañana y apagarlo por la noche, en lugar de dos escenas sincronizadas a mano.

![El disparador «Franjas horarias»](../../../../../static/img/articles/gladys-assistant-5-3-1/04-time-ranges-es.webp)

- **Días**: marca los días de la semana a los que se aplica la planificación. Debe quedar al menos un día seleccionado. Los días son comunes a todas las franjas del disparador: para días distintos (entre semana y fin de semana), añade un segundo disparador «Franjas horarias» a la escena.
- **Franjas horarias**: usa «Añadir una franja» y luego define el «Inicio» y el «Fin». La «Duración» se calcula por ti. Una franja que termina antes de empezar cruza la medianoche y muestra «+1d»: los días se aplican a su inicio, así que una franja definida el lunes de 22:00 a 06:00 dura hasta el martes a las 06:00.
- **Reevaluar al iniciar Gladys**: si está marcada, la escena también se ejecuta una vez al iniciar Gladys, con el estado real de la planificación. Tras un corte de luz, tus dispositivos recuperan el estado correcto.

Una franja está activa desde su inicio incluido hasta su fin excluido, así que dos franjas consecutivas (10:00 a 12:00 y luego 12:00 a 14:00) no dejan hueco. Gladys se niega a guardar la escena si una franja está incompleta, si empieza y termina a la misma hora o si el disparador no tiene ninguna franja.

La escena se ejecuta en cada límite, pero tiene que saber cuál: usa la [condición Planificación horaria](/es/docs/scenes/time-range-condition) en un bloque «Si… Entonces… Si no». «Estamos dentro de una franja horaria» es verdadero en un inicio, así que «Entonces» enciende el dispositivo y «Si no» lo apaga al final.
