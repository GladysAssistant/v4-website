---
id: set-variable-action
title: Establecer una variable
description: "Usa la acción Establecer una variable en una escena de Gladys Assistant para guardar un texto o un valor calculado y reutilizarlo en las acciones siguientes."
sidebar_label: Establecer una variable
---

Esta acción define una variable que puedes reutilizar en las siguientes acciones de la escena. Es útil para calcular un valor una sola vez y usarlo en varios sitios, o para dar un nombre legible a un valor. Está disponible desde Gladys 4.86.

La encuentras en el selector de acciones, en la categoría «Avanzado», con el nombre «Establecer una variable».

## Campos

- **Nombre de la variable**: el nombre con el que la variable aparece en el selector de variables de las acciones siguientes (por ejemplo «tiempo de espera»). Si lo dejas vacío, la variable se llama «Variable».
- **Tipo de valor**: «Texto» o «Calculado». Cambiar de uno a otro borra el valor del otro tipo.
  - **Texto**: el valor es un texto. Puede contener otras variables: pulsa `{{` para insertar una, procedente de una acción situada antes de esta o del activador de la escena. Si el texto es un simple número (por ejemplo `123`), se guarda como número y se puede comparar con otros números en una «Condición sobre variables».
  - **Calculado**: el valor es el resultado de un cálculo, por ejemplo `2 * 3`. Puedes insertar variables y usar las [funciones matemáticas](/es/docs/scenes/math-functions).

## Variable producida

La acción produce una variable, con el nombre que hayas elegido. Úsala en las siguientes acciones de la escena como cualquier otra variable: consulta las [variables de escena](/es/docs/scenes/variables).

## Ejemplo: un tiempo de espera calculado una sola vez

Quieres esperar 5 minutos antes de apagar una luz e indicarlo en el mensaje enviado a tu teléfono.

1. Añade una acción «Establecer una variable» llamada «tiempo de espera», de tipo «Calculado», con el valor `5 * 60` (segundos).
2. Añade una acción «Esperar» con una duración calculada e inserta la variable «tiempo de espera».
3. Añade una acción «Enviar mensaje» cuyo texto contenga la variable «tiempo de espera».
4. Añade una acción «Apagar las luces».

Para cambiar el retraso más adelante, solo modificas la primera acción.

## Límites

- Un valor «Calculado» debe dar un número. Si el cálculo falla o no devuelve un número, la escena se detiene con un error.
- Un texto que no se puede interpretar también detiene la escena.
- La variable solo existe durante la ejecución de la escena, para las acciones que siguen a «Establecer una variable». No se conserva entre dos ejecuciones.
