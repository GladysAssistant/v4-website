---
id: background-jobs
title: "Tareas en segundo plano"
description: "La página Tareas lista lo que Gladys ejecuta en segundo plano (copias, limpieza de datos, migraciones, cálculos de energía) con estado, progreso y errores, para entender qué ha pasado."
sidebar_label: Tareas en segundo plano
---

La página **Tareas en segundo plano** lista lo que Gladys ejecuta por sí sola en segundo plano: copias de seguridad, limpieza de la base de datos, migraciones de dispositivos, cálculo del coste de la energía... Es algo más técnica que el resto de Gladys. Ven aquí cuando algo parezca ir mal y quieras saber qué ha pasado.

La encuentras en `Configuración / Tareas`. Solo los administradores pueden abrirla.

![Las tareas en segundo plano en la configuración](../../../../../static/img/docs/es/using-gladys/background-jobs/background-tasks-settings.webp)

## La lista

Las tareas se listan de la más reciente a la más antigua, 15 por página: usa «Anterior» y «Siguiente» para recorrerlas. Cada línea indica:

- el «Tipo» de la tarea, por ejemplo «Copia de seguridad de Gladys Plus», «Limpieza de la base de datos», «Migración a DuckDB», «Migración de dispositivo» o la sincronización con Enedis;
- detalles cuando la tarea los tiene: el dispositivo afectado, el número de estados movidos o eliminados, la duración, el paso actual de una migración;
- el «Estado»: un «Éxito» verde, un «Fallo» rojo, o el progreso en porcentaje mientras la tarea se ejecuta.

Una tarea fallida muestra su mensaje de error. Una tarea purgada con el mensaje «Gladys Assistant se reinició mientras esta tarea seguía en curso» no ha fallado necesariamente: la interrumpió un reinicio, lo cual es normal.

## Qué verás aquí

- **Copias de seguridad de Gladys Plus**: una tarea por intento, con el error de una copia fallida. Consulta [Copias de seguridad](/es/docs/using-gladys/backups).
- **Limpieza y agregación de los estados de los dispositivos**: la agregación por hora, día y mes de los sensores, la purga de los estados más antiguos que la retención definida en la [Configuración del sistema](/es/docs/using-gladys/system-settings), y la limpieza de estados huérfanos.
- **Tareas de base de datos**: la limpieza de SQLite, la migración a DuckDB y la purga de los estados de SQLite, lanzadas desde la [Configuración del sistema](/es/docs/using-gladys/system-settings).
- **Migración de dispositivo**: el progreso de una [migración de dispositivo](/es/docs/using-gladys/devices), paso a paso. Si se corta tu conexión durante una migración, sigue en marcha: síguela aquí.
- **Energía**: el cálculo del coste, el consumo y la producción de energía.
- **Integraciones**: por ejemplo las copias de Zigbee2MQTT y Matter, la instalación de Zigbee2MQTT o la sincronización con Enedis.

## Páginas relacionadas

- [Configuración del sistema](/es/docs/using-gladys/system-settings)
- [Copias de seguridad](/es/docs/using-gladys/backups)
- [Dispositivos](/es/docs/using-gladys/devices)
