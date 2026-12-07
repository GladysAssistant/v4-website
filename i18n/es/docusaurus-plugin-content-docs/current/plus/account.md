---
id: account
title: "Cuenta de Gladys Plus: usuarios y suscripción"
description: "Gestiona tu cuenta de Gladys Plus: invitar a la familia, dar derechos de administrador, quitar a un usuario, restablecer la 2FA de alguien y gestionar suscripción, facturas y pago."
sidebar_label: Cuenta y suscripción
---

Una cuenta de Gladys Plus la comparten las personas de un hogar. Tiene uno o varios **usuarios** y una **suscripción** (consulta [Planes de Gladys Plus](/es/docs/plus/plans)). El precio es por hogar, no por persona: invitar a las personas de tu hogar no cuesta nada más.

Cada usuario tiene un rol en Gladys Plus:

- **Administrador de Gladys Plus**: puede invitar y quitar personas, restablecer la autenticación de dos factores de alguien y gestionar la suscripción.
- **Usuario de Gladys Plus**: puede usar Gladys a distancia, nada más.

Este rol es independiente del rol de la persona en tu Gladys local. La persona que creó la cuenta es administradora.

## Usuarios

### Invitar a alguien

Solo un administrador de Gladys Plus puede invitar. Lo más sencillo es hacerlo desde tu Gladys local, porque así la persona queda vinculada enseguida a un usuario de Gladys:

1. Abre tu Gladys y ve a **Configuración > Usuarios**.
2. En la tarjeta del usuario de Gladys que quieras invitar, en la sección **«Acceso remoto · Gladys Plus»**, haz clic en **«Invitar a Gladys Plus»**.
3. Introduce el correo electrónico, elige el **«Rol en Gladys Plus»** (administrador o usuario) y haz clic en **«Enviar invitación»**.

La persona recibe un correo con un enlace para crear su cuenta de Gladys Plus. Esta cuenta se vincula automáticamente al usuario de Gladys. La persona debe crear su cuenta desde este enlace: registrarse en la [página de Gladys Plus](/es/plus/) crearía en su lugar una cuenta separada, con su propia suscripción.

Una vez creada la cuenta, un administrador de tu Gladys debe **autorizar** sus claves de cifrado, en casa: en **Configuración > Usuarios**, comprueba que las huellas de las claves coinciden con las que se muestran en la página de Gladys Plus de la persona y activa el interruptor **«Autorizado»**. Hasta entonces, la persona no puede controlar tu Gladys a distancia.

Puedes cancelar una invitación pendiente con **«Cancelar invitación»**: el enlace que recibió la persona deja de funcionar. Un correo electrónico no se puede invitar dos veces, ni si ya pertenece a la cuenta.

### Quitar a un usuario

Un administrador quita a una persona de la cuenta con **«Quitar de Gladys Plus»** en su tarjeta y luego **«Confirmar»**. La persona pierde su acceso remoto y sale de la cuenta de Gladys Plus. Su usuario de Gladys y sus datos se quedan en tu Gladys.

Cuando se quita a alguien, Gladys Plus además:

- desconecta todos sus dispositivos conectados;
- revoca sus claves de Open API;
- genera una nueva clave para los enlaces de facturación (los enlaces al portal de la suscripción que había recibido dejan de funcionar).

No puedes quitarte a ti mismo de la cuenta.

### Restablecer la autenticación de dos factores de alguien

Si una persona ha perdido su aplicación de autenticación y sus códigos de recuperación, otro administrador puede restablecer su autenticación de dos factores, con su propio código 2FA. Un administrador no puede restablecer la suya. Consulta [Pedir a otro administrador que restablezca tu 2FA](/es/docs/plus/two-factor-authentication#reset-by-another-admin).

## Suscripción

La suscripción la gestionan los administradores de la cuenta. El pago lo gestiona Stripe: Gladys nunca ve el número de tu tarjeta.

### Gestionarla en Stripe

Abre **Configuración > Facturación** y haz clic en **«Editar suscripción en Stripe»**. Se abre el portal de cliente de Stripe de tu cuenta, para gestionar tu suscripción y tus facturas. Solo los administradores de la cuenta tienen acceso.

Si un pago falla, tu suscripción se suspende: consulta [Planes de Gladys Plus](/es/docs/plus/plans) para saber qué hace Gladys, y actualiza aquí tu método de pago.

### Cancelar y volver a suscribirse

Un administrador puede cancelar la suscripción. La cancelación se aplica de inmediato: la cuenta queda marcada como cancelada y las funciones Plus dejan de funcionar. Un administrador puede volver a suscribirse más tarde desde la misma cuenta: se inicia una nueva suscripción mensual, no pierdes a tus usuarios.

### Cambiar al plan anual

Un administrador de una cuenta **Plus** con suscripción mensual puede cambiar al plan anual. El pago se calcula de forma proporcional, según tu mes en curso. El cambio no está disponible con una suscripción Lite. Los precios están en la [página de Gladys Plus](/es/plus/).

### Facturas

Gladys Plus conserva la lista de tus pagos correctos, con un enlace para ver cada factura y su PDF.
