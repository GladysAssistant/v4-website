---
id: system-settings
title: "Configuración del sistema"
description: "La página Sistema: estado y actualizaciones de Gladys, comprobación del reloj, zona horaria, conservación del historial, limpieza de la base de datos, migración a DuckDB, registros y reinicio."
sidebar_label: Configuración del sistema
---

La página **Sistema** muestra el estado de la máquina que ejecuta Gladys y reúne los ajustes que afectan a toda la instancia. Solo los administradores pueden abrirla.

La encuentras en `Configuración / Sistema`.

![La pestaña Sistema de la configuración](../../../../../static/img/docs/es/using-gladys/system-settings/system-settings.webp)

## Estado y actualizaciones

La parte superior de la página muestra la conexión con Gladys, el uso del disco, la dirección IP del host, el tiempo de actividad, la versión de Gladys y, cuando la máquina la expone, la temperatura de la CPU.

En la sección «Operaciones»:

- Gladys comprueba las nuevas versiones por sí sola. «Buscar actualizaciones» comprueba al instante.
- Cuando hay una nueva versión, «Actualizar ahora» inicia la actualización con Watchtower: solo se actualiza el contenedor de Gladys, los demás contenedores de la máquina no se tocan. Gladys se reinicia y no está disponible unos minutos. Los «Mensajes de Watchtower» muestran el progreso.
- Si tu contenedor se creó a partir de una imagen que apunta a una versión fija, Gladys no puede actualizarse: la página te indica qué imagen usar para recrear el contenedor. Tus datos no se guardan en el contenedor.
- Si Gladys no está conectada a Docker, la página indica que hay que iniciar Gladys con el volumen del socket de Docker (consulta la [instalación con Docker](/es/docs/installation/docker)).

La sección «Contenedores» lista los contenedores Docker de la máquina con su estado.

## Reloj

Gladys se apoya en el reloj de la máquina en la que se ejecuta para las escenas programadas, el historial y la energía. Si ese reloj es incorrecto, las escenas programadas se ejecutan a la hora equivocada y los estados se guardan con una fecha errónea.

Desde Gladys 5.3.3, Gladys compara su reloj con el del dispositivo que estás usando. Con más de 20 segundos de diferencia, aparece en el menú el aviso «La hora de Gladys es incorrecta», con un botón «Comprobar el reloj», y la tarjeta «Reloj» de esta página muestra la diferencia medida y el estado de la sincronización horaria de la máquina. Gladys no contacta con ningún servicio externo para esta comprobación.

- Si la sincronización horaria automática de la máquina está desactivada, haz clic en «Activar la sincronización horaria automática»: el reloj debería corregirse en unos minutos.
- Si la máquina ya está sincronizada, lo más probable es que el reloj del dispositivo que usas sea el incorrecto.
- En un contenedor (LXC por ejemplo), el reloj es el de la máquina anfitriona: comprueba allí la sincronización horaria.

Cuando el reloj esté corregido, reinicia Gladys para que las escenas programadas se recalculen con la hora correcta. Haz clic en «Comprobar de nuevo» para volver a medir la diferencia.

## Hora y red

- **Zona horaria**: la usan las escenas programadas.
- **Dirección local (mDNS)**: Gladys se anuncia en la red local con un nombre, y la página muestra la dirección en la que se puede acceder a Gladys. Cambia el nombre si hay varias instancias de Gladys en tu red. Usa solo minúsculas, dígitos y guiones, hasta 63 caracteres. El cambio se aplica de inmediato.

## Notificaciones

- **Canal de los mensajes del sistema**: Gladys envía sus propios mensajes a los administradores (actualización de Gladys, fallo de una copia de seguridad, baterías bajas, suscripción a Gladys Plus, resumen semanal de IA). Elige qué canal de mensajería los recibe. Siempre permanecen visibles en la conversación de Gladys, consulta [Chat](/es/docs/using-gladys/chat). Disponible desde Gladys 5.2.
- **Alerta de nivel de batería**: cada sábado a las 9:00, Gladys envía un mensaje a todos los administradores si el nivel de batería de un dispositivo cae por debajo del umbral que elijas, en porcentaje. Puedes activar o desactivar la alerta.

## Historial y datos

- **Conservar el historial de estados de los dispositivos**: cuánto tiempo guarda Gladys los estados de tus dispositivos: 1 semana, 1 mes, 3 meses, 6 meses, 1 año, 2 años o para siempre. Los estados más antiguos se eliminan. Este historial alimenta los gráficos, la página [Actividad](/es/docs/using-gladys/activity) y la [exportación CSV](/es/docs/using-gladys/devices).
- **Tiempo de caducidad de un estado**: número de horas tras las cuales el estado de un sensor se considera «caducado» y deja de mostrarse en el panel.
- **Limpieza de la base de datos SQLite**: «Iniciar limpieza de la base de datos» elimina físicamente los datos borrados antiguos de la base SQLite para liberar espacio en disco. No se elimina ningún dato, pero Gladys no está disponible hasta que termine la limpieza.

### Migración a DuckDB

Los estados de tus sensores se guardan en una base de datos dedicada, DuckDB, más rápida para el historial. Gladys migra automáticamente tus datos antiguos y no los borra de SQLite para evitar pérdidas. La tarjeta «Migración a DuckDB» muestra el progreso, con el número de estados en SQLite y en DuckDB. «Reiniciar migración» la vuelve a lanzar y «Purgar estados de SQLite» elimina los estados de SQLite una vez terminada la migración: lanza después una limpieza de la base de datos para liberar el espacio en disco. La migración, la limpieza de estados huérfanos y otras tareas largas aparecen en las [Tareas en segundo plano](/es/docs/using-gladys/background-jobs).

## Mantenimiento

- **Descargar registros**: descarga un archivo con los últimos registros del contenedor de Gladys (los últimos 20 MB), útil para pedir ayuda. Consulta [Logs](/es/docs/installation/logs).
- **Reiniciar/Apagar el host**: reinicia o apaga la máquina que aloja Gladys. Tras un apagado, Gladys y todas tus automatizaciones se detienen hasta que se vuelva a encender la máquina. Se pide confirmación antes. No está disponible en todas las instalaciones: los botones se desactivan cuando el host no lo permite.

## Páginas relacionadas

- [Tareas en segundo plano](/es/docs/using-gladys/background-jobs)
- [Copias de seguridad](/es/docs/using-gladys/backups)
- [Solución de problemas](/es/docs/installation/troubleshooting)
