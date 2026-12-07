---
id: backups
title: "Página de copias de seguridad de tu instancia"
description: "La página Copias de seguridad lista las copias cifradas de Gladys Plus de tu instancia: lanzar una copia, restaurar una con un clic y ver por qué fallan."
sidebar_label: Copias de seguridad
---

La página **Copias de seguridad** de la configuración sirve para ver las copias de tu instancia y restaurar una. Las copias de seguridad de Gladys son una función de [Gladys Plus](/es/docs/plus/intro): esta página es el lado de la instancia. Para los planes, la retención y el almacenamiento de las copias, consulta [Copias de seguridad de Gladys Plus](/es/docs/plus/backups).

La encuentras en `Configuración / Copias de seguridad`. Solo los administradores pueden abrirla.

![La lista de copias de seguridad en la configuración](../../../../../static/img/docs/es/using-gladys/backups/backups-settings.webp)

## Antes de empezar

- Gladys Plus debe estar configurado en tu instancia (consulta [Conectar Gladys Plus](/es/docs/plus/connect-gladys-plus)). Si no, la página te invita a configurarlo en la pestaña «Gladys Plus».
- Las copias de seguridad deben estar incluidas en tu plan de Gladys Plus. Si no, la página te invita a pasar a un plan superior.

## Qué copia Gladys

Gladys crea una copia de seguridad cifrada de tu instancia cada 24 horas. Solo tú puedes descifrar las copias, con la clave de copia de seguridad definida en la pestaña «Gladys Plus» de la configuración. Guarda esta clave en un lugar seguro: sin la misma clave, una copia no se puede restaurar.

## La lista de copias

La página lista cada copia con su fecha y su tamaño.

- «Copia de seguridad ahora» lanza una copia de inmediato, sin esperar a la siguiente.
- En el móvil, cada copia es una fila: tócala para restaurarla.

## Restaurar una copia

1. Haz clic en «Restaurar copia de seguridad» en la copia que quieras y después en «Confirmar». «Cancelar» lo deja.
2. Gladys la restaura y se reinicia: se muestran «Restauración de la copia de seguridad en curso...» y después «Gladys Assistant se está reiniciando...». Gladys vuelve a su estado de la fecha de la copia, y todo lo que haya cambiado desde entonces se pierde.

La restauración funciona en esta instalación o en cualquier instalación nueva: instala Gladys, conéctala a la misma cuenta de Gladys Plus y restaura. Si la restauración falla, comprueba que usas la misma clave de copia de seguridad que la usada al hacer la copia, y define la correcta en la pestaña «Gladys Plus».

## Cuando las copias fallan

Si ninguna copia ha tenido éxito desde hace un tiempo, la página muestra «Sus copias de seguridad fallan», con la fecha desde la que ninguna copia ha tenido éxito, la fecha de la última copia correcta y el último error. Gladys lo reintenta cada noche y unos minutos después de cada arranque. Los administradores reciben un aviso en el [chat](/es/docs/using-gladys/chat) a partir de la segunda noche fallida, después una vez por semana mientras siga fallando, y se les avisa en cuanto una copia vuelve a funcionar. El detalle de cada intento está en las [Tareas en segundo plano](/es/docs/using-gladys/background-jobs).

## Páginas relacionadas

- [Copias de seguridad de Gladys Plus](/es/docs/plus/backups)
- [Conectar Gladys Plus](/es/docs/plus/connect-gladys-plus)
- [Configuración del sistema](/es/docs/using-gladys/system-settings)
