---
id: users
title: "Usuarios y acceso remoto"
description: "Gestiona las personas que pueden iniciar sesión en Gladys: crear usuarios, elegir el rol de administrador o usuario, restablecer una contraseña y autorizar el acceso remoto con Gladys Plus."
sidebar_label: Usuarios
---

La página **Usuarios** lista las personas que pueden iniciar sesión en tu Gladys y, si usas [Gladys Plus](/es/docs/plus/intro), su acceso remoto. Desde Gladys 5.3.1, una sola página cubre los usuarios de Gladys y los de Gladys Plus.

La encuentras en `Configuración / Usuarios`.

![Los usuarios en la configuración, con el acceso remoto de Gladys Plus](../../../../../static/img/docs/es/using-gladys/users/users-settings.webp)

## Los roles

Cada usuario es **Administrador** o **Usuario**.

- Un administrador tiene todos los derechos en la instancia.
- Un usuario puede editar su propio panel, hablar con Gladys, ver sus calendarios y el mapa. No puede crear escenas, editar la configuración ni cambiar la configuración de una integración.

Solo los administradores pueden crear, editar y eliminar usuarios. No puedes cambiar tu propio rol: otro administrador puede hacerlo por ti.

## La lista de usuarios

Cada usuario tiene una tarjeta con su nombre y su rol, y «usted» aparece en tu propia tarjeta. Usa «Buscar usuarios» para filtrar la lista.

## Crear un usuario

1. Haz clic en «Nuevo».
2. Rellena el formulario: nombre, apellidos, correo electrónico, idioma, fecha de nacimiento, unidades de temperatura y de distancia, foto de perfil y una contraseña de al menos 8 caracteres escrita dos veces. Elige el «Rol».
3. Haz clic en «Crear usuario».

El correo electrónico solo sirve para iniciar sesión y se guarda únicamente de forma local. Dos usuarios no pueden tener el mismo correo ni el mismo nombre (el nombre forma el selector del usuario, que se usa en la API).

## Editar un usuario

Haz clic en «Editar» en la tarjeta de un usuario. Puedes cambiar la misma información que al crearlo, y el «Rol». Para asignar una contraseña nueva a un usuario que olvidó la suya, usa «Restablecer contraseña» al final del formulario.

## Eliminar un usuario

Haz clic en «Eliminar» y después en «¿Confirmar eliminación?». Eliminar un usuario también elimina todos los datos asociados a él: panel, ubicación, preferencias. No se puede deshacer.

## Acceso remoto con Gladys Plus

Cuando tu instancia está conectada a Gladys Plus, la tarjeta de cada usuario muestra además un bloque «Acceso remoto · Gladys Plus». Para controlar Gladys desde fuera de casa, una persona necesita una cuenta de Gladys Plus vinculada a su usuario de Gladys (incluida en tu suscripción, sin coste adicional por persona), y un administrador debe autorizar sus claves de cifrado, aquí, en casa. Cada usuario de Gladys Plus tiene sus propias claves de cifrado: validarlas localmente protege tu casa frente a ataques de intermediario. Nadie, ni siquiera los servidores de Gladys Plus, puede dar acceso a tu instancia sin esta validación.

Los estados son:

- «Sin acceso remoto»: no hay cuenta de Gladys Plus, el usuario solo puede usar Gladys desde casa.
- «Invitación enviada»: a la espera de que la persona cree su cuenta.
- «Esperando su autorización»: su cuenta está lista. Compara las «Huellas de las claves de cifrado» con las que aparecen en su página de Gladys Plus y activa después el interruptor «Autorizado».
- «Autorizado»: puede controlar Gladys desde cualquier lugar a través de Gladys Plus.
- «Claves modificadas»: sus claves han cambiado (por ejemplo tras restablecer la contraseña de Gladys Plus), por lo que su acceso se revocó. Comprueba las nuevas huellas y vuelve a autorizarla.

Acciones disponibles en la tarjeta de un usuario:

- «Invitar a Gladys Plus»: envía una invitación por correo y elige el rol en Gladys Plus («Administrador de Gladys Plus» o «Usuario de Gladys Plus», independiente del rol en Gladys). La cuenta se vincula automáticamente a este usuario de Gladys. «Cancelar invitación» desactiva el enlace de invitación.
- «Vincular»: vincula una cuenta de Gladys Plus existente que aún no está asociada a un usuario de Gladys. Estas cuentas aparecen en «Cuentas de Gladys Plus no vinculadas a un usuario».
- «Códigos de recuperación»: para una persona que ha perdido su aplicación de dos factores y sus códigos de recuperación, genera un nuevo conjunto de códigos de un solo uso, que se muestra una vez. Confirmas con tu propia contraseña de Gladys.
- «Restablecer la autenticación de dos factores»: la persona inicia sesión con su contraseña y configura una nueva aplicación de autenticación. Confirmas con el código de tu propia aplicación de autenticación.
- «Quitar de Gladys Plus»: la persona pierde el acceso remoto y se elimina de la cuenta de Gladys Plus. Su usuario de Gladys y sus datos permanecen.

Consulta [Autenticación de dos factores](/es/docs/plus/two-factor-authentication) y [Cuenta de Gladys Plus](/es/docs/plus/account).

## Páginas relacionadas

- [Perfil](/es/docs/using-gladys/profile)
- [Sesiones](/es/docs/using-gladys/sessions)
- [Conectar Gladys Plus](/es/docs/plus/connect-gladys-plus)
