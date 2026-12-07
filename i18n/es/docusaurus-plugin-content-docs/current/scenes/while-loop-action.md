---
id: while-loop-action
title: "Bucle: Mientras... repetir..."
description: "Usa la acción de bucle en una escena de Gladys Assistant para repetir un grupo de acciones mientras se cumplan condiciones, con un límite de seguridad."
sidebar_label: Bucle
---

Esta acción repite un grupo de acciones mientras se cumplan sus condiciones. Es útil para esperar a que un valor alcance un umbral o para repetir una notificación hasta que algo cambie. Está disponible desde Gladys 4.86.

La encuentras en el selector de acciones, en la categoría «Condiciones», con el nombre «Bucle: Mientras... repetir...».

## Los bloques

- **Número máximo de iteraciones (límite de seguridad)**: el número máximo de veces que se pueden repetir las acciones. Entre 1 y 10000. Si se deja vacío, el valor por defecto es 1000.
- **Condiciones**: las pruebas que mantienen el bucle. Haz clic en «Añadir condición» para añadir una.
- **Repetir...**: las acciones que se repiten. El bloque se puede contraer; entonces muestra el número de acciones que contiene.

## Cómo funciona el bucle

1. Gladys evalúa las condiciones. Si se cumplen todas, ejecuta una vez las acciones del bloque «Repetir...». Si alguna no se cumple, el bucle termina con normalidad y la escena continúa con la siguiente acción.
2. Vuelve al paso 1.

Las condiciones se combinan con un Y y se vuelven a evaluar **antes de cada iteración**. A diferencia de otros bloques, se evalúan una tras otra, en el orden en que se muestran.

Por eso puedes añadir una acción «Obtener valor del dispositivo» entre las condiciones, antes de una «Condición sobre variables»: el valor se actualiza en cada iteración, en lugar de comparar un valor leído una sola vez antes del bucle. Las demás condiciones posibles son las mismas que en [Si... Entonces... Si no...](/es/docs/scenes/if-then-else-action).

## Límite de seguridad

Cuando se alcanza el número máximo de iteraciones, solo se detiene el bucle: las siguientes acciones de la escena se siguen ejecutando. Aunque las acciones del bucle sean instantáneas, Gladys deja al menos 100 milisegundos entre dos iteraciones.

## Ejemplo: calentar hasta que la habitación esté lo bastante caliente

1. Añade una acción «Encender los interruptores» sobre el radiador.
2. Añade una acción «Bucle: Mientras... repetir...».
3. En «Condiciones», añade una acción «Obtener valor del dispositivo» sobre el sensor de temperatura de la habitación y después una «Condición sobre variables» que compruebe que la variable «Último valor del dispositivo» es inferior a 20 °C.
4. En «Repetir...», añade una acción «Esperar» de 1 minuto.
5. Después del bucle, añade una acción «Apagar los interruptores» sobre el radiador.

El radiador permanece encendido hasta que la habitación alcance 20 °C o hasta que el bucle se haya ejecutado 1000 veces.

Consulta las [variables de escena](/es/docs/scenes/variables) y las [funciones matemáticas](/es/docs/scenes/math-functions) para usar valores en las condiciones.

## Límites

- Sin ninguna condición, la escena se detiene con un error: el bucle no se ejecuta.
- Un bucle sin ninguna acción en «Repetir...» también detiene la escena con un error.
- Gladys no ejecuta las iteraciones en paralelo: una iteración debe terminar antes de que se vuelvan a evaluar las condiciones. Una acción «Esperar» en el bucle marca el ritmo.
