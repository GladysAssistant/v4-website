---
id: sessions
title: "Sesiones: dispositivos conectados a Gladys"
description: "La página Sesiones lista los dispositivos conectados a tu cuenta de Gladys y tus claves de API, y permite revocar una para cerrar la sesión de un dispositivo o cortar una clave."
sidebar_label: Sesiones
---

La página **Sesiones** lista todo lo que está conectado a tu cuenta de Gladys: los navegadores y teléfonos donde has iniciado sesión y las claves de API creadas para tu usuario. Aquí cortas un acceso que ya no quieres. Cada usuario ve sus propias sesiones.

La encuentras en `Configuración / Sesiones`.

![La lista de sesiones en la configuración](../../../../../static/img/docs/es/using-gladys/sessions/sessions-settings.webp)

## La lista

Cada línea indica:

- el dispositivo: un nombre construido a partir de su navegador y su sistema, o «Dispositivo desconocido» cuando Gladys no puede determinarlo. Las claves de API se llaman «Clave de API».
- cuándo se registró («Registrada: hace 3 días»).

En el móvil, la lista se divide en «Este dispositivo», «Otros dispositivos» y «Claves de API».

## Revocar una sesión

Haz clic en «Revocar» (el icono de papelera) en una línea y confirma.

- En un dispositivo, se cierra su sesión en Gladys. Tendrá que volver a iniciar sesión.
- En una clave de API, lo que la use ya no podrá acceder a Gladys: consulta la [API HTTP](/es/docs/api/rest-api).
- Si revocas la sesión del dispositivo que estás usando, se cierra tu sesión.

Revoca una sesión que no reconozcas, o cuando se pierda un teléfono. Si crees que alguien conoce tu contraseña, cámbiala también: consulta [Perfil](/es/docs/using-gladys/profile). Con Gladys Plus, añade la [autenticación de dos factores](/es/docs/plus/two-factor-authentication).

## Páginas relacionadas

- [Perfil](/es/docs/using-gladys/profile)
- [Usuarios](/es/docs/using-gladys/users)
- [API HTTP](/es/docs/api/rest-api)
