---
id: phone
title: "Gladys Assistant en tu móvil: instalación en iPhone y Android"
description: "Usa Gladys Assistant como app en tu móvil: instala la PWA en iPhone y Android, con acceso remoto seguro a través de Gladys Plus, cifrado de extremo a extremo."
sidebar_label: En tu móvil
keywords:
  - gladys app
  - app domótica
  - app hogar inteligente
  - gladys ios
  - gladys android
  - acceso remoto domótica
---

import JsonLd from '@site/src/components/seo/JsonLd';

Gladys Assistant es una PWA ([Progressive Web App](https://en.wikipedia.org/wiki/Progressive_web_application)), es decir, una aplicación web que se puede instalar en cualquier dispositivo: en iOS, Android, macOS, Windows y Linux.

Como Gladys se ejecuta en la red de tu casa, por defecto solo está disponible cuando estás conectado a tu red local.

Ofrecemos [Gladys Plus](/es/plus), un servicio que redirige el tráfico desde [plus.gladysassistant.com](https://plus.gladysassistant.com/) hacia tu red local, todo cifrado de extremo a extremo para máxima privacidad y sin ninguna configuración.

Si quieres usar Gladys solo en local, o con tu propio dominio, puedes seguir este tutorial con la dirección de tu instancia de Gladys.

Así se ve Gladys en un móvil: la página de inicio de sesión de Gladys Plus y, después, tu panel una vez que Gladys está instalado como una app.

![La página de inicio de sesión de Gladys Plus y el panel de Gladys en un móvil](../../../../../static/img/docs/en/installation/phone/gladys-plus-on-phone.jpg)

## En Android

Instalar Gladys en un móvil o tablet Android es superfácil.

1. Abre [plus.gladysassistant.com](https://plus.gladysassistant.com/) en Chrome e inicia sesión con tu cuenta de Gladys Plus.
2. Es posible que Chrome te proponga instalar Gladys con un aviso en la parte inferior de la pantalla: tócalo.
3. Si no aparece el aviso, toca los tres puntos de la esquina superior derecha, luego "Instalar aplicación" (o "Añadir a pantalla de inicio", según tu versión de Chrome) y confirma.

¡Listo! Gladys ya tiene su propio icono en tu pantalla de inicio y se abre a pantalla completa, como una app nativa.

## En iOS

Instalar Gladys en un dispositivo iOS (iPhone/iPad) es superfácil.

1. Abre [plus.gladysassistant.com](https://plus.gladysassistant.com/) en Safari e inicia sesión con tu cuenta de Gladys Plus.
2. Toca el botón de compartir. En las versiones recientes de iOS, está en el menú "⋯" junto a la barra de direcciones.
3. Toca "Añadir a pantalla de inicio".
4. Ponle un nombre a la app y toca "Añadir".

¡Listo! Ya tienes Gladys Plus en tu pantalla de inicio.

## Usar Gladys en el teléfono

Por debajo de 768 píxeles de ancho (o en un teléfono en horizontal), Gladys cambia a un diseño pensado para el dedo: zonas táctiles grandes, campos que no hacen que el iPhone amplíe la pantalla, nada que se desplace hacia los lados, nada que se elimine con un solo toque y una confirmación antes de perder cambios sin guardar, también con el gesto de volver atrás del teléfono. En el ordenador no cambia nada.

### Panel

Desde Gladys 5.3.6, el contenido de un panel se cambia desde el propio panel, y cada cambio se guarda al instante, con «Deshacer».

- Una pulsación larga en un widget abre su menú: añadir dispositivos, renombrarlos y reordenarlos, mover o quitar el widget, editar el diseño.
- El «+» en la parte inferior de la pantalla añade un dispositivo o un widget.
- En la página de un dispositivo, «Añadir a un panel» te deja elegir el panel.

El editor de diseño se queda para el diseño: un botón «Mover a…» mueve un widget a cualquier columna de cualquier sección, y «Reorganizar» pliega los widgets para recolocar rápidamente un panel largo (desde Gladys 5.3.3). Los paneles de edición suben desde la parte inferior de la pantalla. Consulta [Panel](/es/docs/dashboard/intro).

### Escenas

La lista de escenas tiene un buscador, etiquetas y una fila por escena con su última ejecución y un botón para iniciarla. Desliza una escena hacia la izquierda para desactivarla o duplicarla. El editor es una línea de tiempo numerada («Cuando», luego «Entonces»), y cada disparador, acción o condición se abre en un panel con el mismo formulario que en el ordenador. Consulta [Escenas](/es/docs/scenes/intro).

### Dispositivos, viviendas y zonas

- La página [Dispositivos](/es/docs/using-gladys/devices), las páginas de dispositivo y las pestañas «Dispositivos» y «Descubrimiento» de las integraciones muestran una fila por dispositivo. Un toque abre el dispositivo en un panel.
- [Viviendas y habitaciones](/es/docs/using-gladys/houses-and-rooms): las habitaciones se añaden con sugerencias de habitaciones habituales, «Usar mi ubicación actual» coloca la vivienda y el código de alarma se escribe en un teclado numérico.
- [Mapas y zonas](/es/docs/using-gladys/map): el mapa ocupa toda la pantalla. Toca para colocar una zona, arrástrala para moverla, arrastra su tirador para cambiar su tamaño. Dos botones la colocan en tu posición o en tu casa.

### Configuración

[Sesiones](/es/docs/using-gladys/sessions), [Copias de seguridad](/es/docs/using-gladys/backups), [Tareas en segundo plano](/es/docs/using-gladys/background-jobs), [Configuración del sistema](/es/docs/using-gladys/system-settings), servicios y claves de la Open API son listas de filas. Revocar una sesión, restaurar una copia, reiniciar o apagar el host pide antes una confirmación. La primera configuración también está pensada para el teléfono: cinco pasos a pantalla completa con una barra de progreso.

## Preguntas frecuentes

### ¿Existe una app móvil de Gladys para iPhone y Android?

Gladys es una Progressive Web App, así que la instalas directamente desde tu navegador en lugar de desde una tienda de aplicaciones. Una vez añadida a la pantalla de inicio de tu iPhone o Android, se ve y se comporta como una app nativa, con su propio icono y vista a pantalla completa.

### ¿Puedo acceder a Gladys desde mi móvil fuera de casa?

Sí, con Gladys Plus. Por defecto, Gladys solo responde en tu red local, pero Gladys Plus redirige la conexión de forma segura para que puedas controlar tu casa desde cualquier lugar, con cifrado de extremo a extremo, sin redirección de puertos ni configuración.

### ¿Gladys funciona tanto en iOS como en Android?

Sí. La misma aplicación web se instala en iPhone, iPad y en móviles y tablets Android, y también en macOS, Windows y Linux.

<JsonLd
  data={{
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "¿Existe una app móvil de Gladys para iPhone y Android?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Gladys es una Progressive Web App, así que la instalas directamente desde tu navegador en lugar de desde una tienda de aplicaciones. Una vez añadida a la pantalla de inicio de tu iPhone o Android, se ve y se comporta como una app nativa, con su propio icono y vista a pantalla completa.",
        },
      },
      {
        "@type": "Question",
        name: "¿Puedo acceder a Gladys desde mi móvil fuera de casa?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, con Gladys Plus. Por defecto, Gladys solo responde en tu red local, pero Gladys Plus redirige la conexión de forma segura para que puedas controlar tu casa desde cualquier lugar, con cifrado de extremo a extremo, sin redirección de puertos ni configuración.",
        },
      },
      {
        "@type": "Question",
        name: "¿Gladys funciona tanto en iOS como en Android?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí. La misma aplicación web se instala en iPhone, iPad y en móviles y tablets Android, y también en macOS, Windows y Linux.",
        },
      },
    ],
  }}
/>
