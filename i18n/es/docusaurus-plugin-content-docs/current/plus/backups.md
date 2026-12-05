---
id: backups
title: "Copias de seguridad de Gladys Plus"
description: "Cómo funcionan las copias de seguridad de Gladys Plus: copias cifradas diarias, contenido, clave, alertas de estado, tiempo de conservación y restauración."
sidebar_label: Copias de seguridad
---

Con el plan **Plus** (consulta [Planes de Gladys Plus](/es/docs/plus/plans)), Gladys hace una copia de seguridad de tu instancia cada día y la guarda, cifrada, en Gladys Plus. Si tu disco falla o cambias de máquina, la restauras en unos pocos clics.

## Cuándo se hacen las copias

- Gladys crea **una copia por día natural**, en tu zona horaria. Cada noche se ejecuta una comprobación (empieza entre las 2 y las 4 de la madrugada) que lanza la copia tras un retraso aleatorio, para que todas las instancias no suban sus datos a la vez.
- La comprobación también se ejecuta una vez durante el día y unos minutos después de cada arranque: un día perdido por cualquier motivo (corte de luz, sin internet) se recupera.
- Puedes lanzar una copia tú mismo: ve a **Configuración > Copias de seguridad** y haz clic en **«Copia de seguridad ahora»**.

Las copias solo se hacen si tu instancia está [conectada a Gladys Plus](/es/docs/plus/connect-gladys-plus) y tu suscripción está activa. Cuando está suspendida, las copias quedan en pausa hasta que se pague, consulta [Planes de Gladys Plus](/es/docs/plus/plans).

## Qué contiene una copia

- **La base de datos SQLite**: usuarios, casas y habitaciones, dispositivos, escenas, paneles, ajustes de las integraciones...
- **El historial de los sensores**, exportado desde DuckDB en archivos Parquet (comprimidos con ZSTD).

Ambos se reúnen en un único archivo, **cifrado con tu clave de copia de seguridad** antes de salir de tu Gladys. Gladys Plus solo guarda el archivo cifrado: no puede leerlo.

Lo que no está en la copia: los archivos que viven fuera de la base de datos de Gladys, como tus flujos de Node-RED o los datos de Matterbridge. Consulta [Trasladar Gladys a una nueva máquina](/es/docs/installation/migrate) para ver la lista.

## La clave de copia de seguridad

Las copias se cifran con una clave que guardas en tu Gladys: **Configuración > Gladys Plus**, sección **«Clave de copia de seguridad»**. Gladys Plus no conoce esta clave. **Sin ella, una copia no se puede restaurar**: apúntala fuera de Gladys, en un gestor de contraseñas por ejemplo.

Desconectar Gladys Plus de tu instancia borra la clave de la instancia: guárdala antes.

## Estado de las copias y alertas

Si ninguna copia tiene éxito, **Configuración > Copias de seguridad** muestra el mensaje **«Sus copias de seguridad fallan»**, con la fecha de la última copia correcta y el último error.

- Gladys lo reintenta cada noche y unos minutos después de cada arranque.
- Los administradores reciben un aviso en el chat de Gladys a partir de la **segunda noche fallida**, y luego una vez por semana mientras siga fallando.
- Una vez avisados, se les informa en cuanto una copia vuelve a funcionar.

Encontrarás más detalles en la pestaña **«Tareas»** de la configuración.

## Cuánto tiempo se conservan las copias

Gladys Plus no conserva todas las copias para siempre: las **3 copias más recientes** se conservan siempre, y después una copia por mes durante los últimos 6 meses. Las más antiguas se eliminan.

## Tamaño máximo

La copia cifrada tiene un tamaño máximo: Gladys Plus rechaza la subida de un archivo demasiado grande. La copia falla entonces y se aplican las alertas descritas más arriba.

## Restaurar una copia

En una instancia conectada a Gladys Plus, abre **Configuración > Copias de seguridad**, haz clic en **«Restaurar copia de seguridad»** en la copia que quieras y en **«Confirmar»**. Gladys vuelve al estado de esa copia y se reinicia: todo lo que haya cambiado desde entonces se pierde.

En una instalación nueva, haz clic en **«Restaurar copia de seguridad de Gladys Plus»** en la pantalla de bienvenida, inicia sesión con tu cuenta de Gladys Plus, introduce tu clave de copia de seguridad y elige una copia. El procedimiento completo está en [Trasladar Gladys a una nueva máquina](/es/docs/installation/migrate).

Durante una restauración, Gladys sustituye la base de datos SQLite y reconstruye después el historial de los sensores a partir de los archivos Parquet (la restauración de este paso se corrigió en Gladys 5.3.7).

Si la restauración falla, comprueba que la clave de copia de seguridad es la que se usó al hacer la copia: puedes cambiarla en **Configuración > Gladys Plus**.
