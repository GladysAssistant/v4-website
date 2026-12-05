---
id: data-model
title: Modelo de datos
description: "El modelo de base de datos de Gladys Assistant: tablas SQLite por tema, sus relaciones y dónde se guardan los estados de los sensores (DuckDB), para desarrolladores que construyen sobre Gladys."
sibebar_label: Modelo de datos
---

Gladys guarda sus datos en dos archivos, uno junto al otro en la carpeta de datos (`server/gladys-data/` en desarrollo):

- una base **SQLite** (`gladys-production.db` por defecto) contiene todo lo que se describe abajo: usuarios, casas, dispositivos, escenas, paneles, ajustes...
- una base **DuckDB** (mismo nombre, extensión `.duckdb`) contiene los **estados de los sensores** (`t_device_feature_state`): una fila por valor, con el `device_feature_id`, el `value` y la fecha `created_at`. DuckDB está pensada para las agregaciones rápidas que hay detrás de los gráficos. Los agregados por hora, día y mes (`t_device_feature_state_aggregate`) se quedan en SQLite.

El valor actual de una función también se guarda en la propia función (`last_value`, `last_value_string`, `last_value_changed`): leer el estado actual nunca necesita el historial.

Los modelos están en [`server/models`](https://github.com/GladysAssistant/Gladys/tree/master/server/models), en el repositorio de Gladys, y cada tabla lleva el prefijo `t_`. La mayoría de los objetos tienen un `selector`, un identificador legible y único que usa la API REST.

## Casas, habitaciones y usuarios

| Tabla | Contenido | Relaciones |
| --- | --- | --- |
| `t_house` | Una casa: nombre, coordenadas, modo de alarma, código de alarma y retardo antes de armarla. | Tiene varias habitaciones y usuarios. |
| `t_room` | Una habitación de una casa. | Pertenece a una casa, tiene varios dispositivos. |
| `t_area` | Una zona del mapa: coordenadas, radio y color. | |
| `t_user` | Una cuenta: nombre, correo, idioma, rol, hash de la contraseña, preferencias de unidades, última posición conocida. | Pertenece a una casa, tiene varias sesiones, posiciones, eventos de vida y mensajes. |
| `t_session` | Una sesión de inicio de sesión o una clave de API: hash del token, alcance, validez, última actividad. | Pertenece a un usuario (y a una casa). |
| `t_location` | Una posición enviada por el teléfono de un usuario. | Pertenece a un usuario. |
| `t_life_event` | Un evento de vida de un usuario: sueño, presencia en casa, trabajo. | Pertenece a un usuario y a una casa. |
| `t_message` | Un mensaje del chat entre usuarios o con el asistente, incluidas las llamadas a herramientas. | Pertenece a un remitente y a un destinatario. |

## Dispositivos

| Tabla | Contenido | Relaciones |
| --- | --- | --- |
| `t_service` | Una integración (interna o externa): nombre, versión, estado y, en una integración externa, su manifiesto y su contenedor. | Tiene varios dispositivos, puede pertenecer a un pod. |
| `t_pod` | Un pod, asociado a una habitación, al que pueden pertenecer servicios. | Pertenece a una habitación. |
| `t_device` | Un dispositivo: nombre, modelo, `external_id`, ajustes de sondeo. | Pertenece a un servicio y a una habitación, tiene varias funciones y parámetros. |
| `t_device_param` | Un ajuste libre clave/valor de un dispositivo. | Pertenece a un dispositivo. |
| `t_device_feature` | Un sensor o un actuador de un dispositivo: categoría, tipo, unidad, mín. y máx., solo lectura, guardar historial, último valor. | Pertenece a un dispositivo, puede tener una función padre de energía. |
| `t_device_feature_supported_option` | Una opción que acepta una función (modos, fuentes, preajustes): valor, etiqueta y orden. | Pertenece a una función. |
| `t_device_feature_state` | El historial de valores de una función (en DuckDB). | Pertenece a una función. |
| `t_device_feature_state_aggregate` | Los agregados por hora, día y mes que usan los gráficos. | Pertenece a una función. |

## Escenas, paneles y termostatos

| Tabla | Contenido | Relaciones |
| --- | --- | --- |
| `t_scene` | Una escena: nombre, descripción, icono, `active`, `triggers` y `actions` guardados como JSON. | Tiene varias etiquetas. |
| `t_tag_scene` | Una etiqueta de escena. | Pertenece a una escena. |
| `t_dashboard` | Un panel: tipo, visibilidad, icono, fondo y sus `boxes` (secciones y widgets) como JSON. | Pertenece a un usuario. |
| `t_dashboard_asset` | Una imagen usada por un panel (un fondo, un widget de foto). | Pertenece a un panel. |
| `t_thermostat_schedule` | Una programación semanal de termostato. | Pertenece a una casa. |
| `t_thermostat_schedule_transition` | Un cambio de preajuste en un día de la semana y una hora. | Pertenece a una programación. |
| `t_thermostat_schedule_device` | Los termostatos que gobierna una programación. | Une una programación y un dispositivo. |
| `t_script` | Un script. | |

## Energía

| Tabla | Contenido | Relaciones |
| --- | --- | --- |
| `t_energy_contract` | Un contrato de energía: contador eléctrico, sentido, periodo de validez, moneda, potencia contratada, plantilla y su definición tarifaria. | Pertenece a un dispositivo contador y, opcionalmente, al servicio que proporciona la plantilla. |
| `t_tariff_calendar` | Un calendario tarifario proporcionado por una integración (días punta y valle, por ejemplo). | Pertenece a un servicio, tiene varias entradas. |
| `t_tariff_calendar_entry` | Un valor de un calendario a partir de una fecha dada. | Pertenece a un calendario. |
| `t_energy_price` | La antigua tabla de precios, conservada para los contratos aún no migrados. | Pertenece a un dispositivo contador. |

## Otras

| Tabla | Contenido | Relaciones |
| --- | --- | --- |
| `t_calendar` | Un calendario (local o sincronizado por una integración), compartido o no. | Pertenece a un usuario y a un servicio, tiene varios eventos. |
| `t_calendar_event` | Un evento de un calendario: nombre, inicio, fin, lugar. | Pertenece a un calendario. |
| `t_variable` | Un ajuste o un secreto, por servicio y opcionalmente por usuario. | Pertenece a un servicio y a un usuario. |
| `t_job` | Una tarea en segundo plano: tipo, estado, progreso. | |
