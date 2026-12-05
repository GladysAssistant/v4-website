---
id: data-model
title: Data model
description: "The Gladys Assistant database model: SQLite tables grouped by topic, their relationships, and where sensor states are stored (DuckDB), for developers building on Gladys."
sibebar_label: Data model
---

Gladys stores its data in two files, next to each other in the data folder (`server/gladys-data/` in development):

- a **SQLite** database (`gladys-production.db` by default) holds everything described below: users, houses, devices, scenes, dashboards, settings...
- a **DuckDB** database (same name, `.duckdb` extension) holds the **sensor states** (`t_device_feature_state`): one row per value, with the `device_feature_id`, the `value` and the `created_at` date. DuckDB is made for the fast aggregations behind the charts. The hourly, daily and monthly aggregates (`t_device_feature_state_aggregate`) stay in SQLite.

The current value of a feature is also kept on the feature itself (`last_value`, `last_value_string`, `last_value_changed`), so reading the current state never needs the state history.

The models live in [`server/models`](https://github.com/GladysAssistant/Gladys/tree/master/server/models) in the Gladys repository, and each table is prefixed with `t_`. Most objects have a `selector`, a unique readable identifier used by the REST API.

## Houses, rooms and users

| Table | Content | Relations |
| --- | --- | --- |
| `t_house` | A house: name, coordinates, alarm mode, alarm code and delay before arming. | Has many rooms and users. |
| `t_room` | A room of a house. | Belongs to a house, has many devices. |
| `t_area` | A zone of the map: coordinates, radius and color. | |
| `t_user` | An account: name, email, language, role, password hash, unit preferences, last known position. | Belongs to a house, has many sessions, locations, life events and messages. |
| `t_session` | A login session or API key: token hash, scope, validity, last seen. | Belongs to a user (and a house). |
| `t_location` | A position reported by a user's phone. | Belongs to a user. |
| `t_life_event` | A life event of a user: sleep, presence at home, work. | Belongs to a user and a house. |
| `t_message` | A chat message between users or with the assistant, including tool calls. | Belongs to a sender and a receiver. |

## Devices

| Table | Content | Relations |
| --- | --- | --- |
| `t_service` | An integration (internal or external): name, version, status, and for an external integration its manifest and container. | Has many devices, may belong to a pod. |
| `t_pod` | A pod, attached to a room, that services can belong to. | Belongs to a room. |
| `t_device` | A device: name, model, `external_id`, polling settings. | Belongs to a service and a room, has many features and params. |
| `t_device_param` | A free key/value setting of a device. | Belongs to a device. |
| `t_device_feature` | A sensor or an actuator of a device: category, type, unit, min and max, read only, keep history, last value. | Belongs to a device, may have an energy parent feature. |
| `t_device_feature_supported_option` | An option a feature accepts (modes, sources, presets): value, label and order. | Belongs to a feature. |
| `t_device_feature_state` | The history of a feature's values (in DuckDB). | Belongs to a feature. |
| `t_device_feature_state_aggregate` | The hourly, daily and monthly aggregates used by the charts. | Belongs to a feature. |

## Scenes, dashboards and thermostats

| Table | Content | Relations |
| --- | --- | --- |
| `t_scene` | A scene: name, description, icon, `active`, `triggers` and `actions` stored as JSON. | Has many tags. |
| `t_tag_scene` | A tag of a scene. | Belongs to a scene. |
| `t_dashboard` | A dashboard: type, visibility, icon, background and its `boxes` (sections and widgets) as JSON. | Belongs to a user. |
| `t_dashboard_asset` | An image used by a dashboard (a background, a photo widget). | Belongs to a dashboard. |
| `t_thermostat_schedule` | A thermostat weekly schedule. | Belongs to a house. |
| `t_thermostat_schedule_transition` | A change of preset at a day of the week and a time. | Belongs to a schedule. |
| `t_thermostat_schedule_device` | The thermostats driven by a schedule. | Links a schedule and a device. |
| `t_script` | A script. | |

## Energy

| Table | Content | Relations |
| --- | --- | --- |
| `t_energy_contract` | An energy contract: electric meter, direction, validity period, currency, subscribed power, template and its tariff definition. | Belongs to a meter device and optionally to the service that provides the template. |
| `t_tariff_calendar` | A tariff calendar provided by an integration (peak and off-peak days, for example). | Belongs to a service, has many entries. |
| `t_tariff_calendar_entry` | A value of a calendar starting at a given date. | Belongs to a calendar. |
| `t_energy_price` | The former price table, kept for contracts not yet migrated. | Belongs to a meter device. |

## Other

| Table | Content | Relations |
| --- | --- | --- |
| `t_calendar` | A calendar (local or synchronized by an integration), shared or not. | Belongs to a user and a service, has many events. |
| `t_calendar_event` | An event of a calendar: name, start, end, location. | Belongs to a calendar. |
| `t_variable` | A setting or secret, per service and optionally per user. | Belongs to a service and a user. |
| `t_job` | A background job: type, status, progress. | |
