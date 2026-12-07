---
id: setup-development-environment-mac-linux
title: Configurar un entorno de desarrollo en Mac/Linux
description: "Configura un entorno de desarrollo de Gladys Assistant en Mac o Linux: instala Node.js, el backend del servidor y el frontend para empezar a contribuir."
sidebar_label: Mac/Linux
---

A continuación encontrarás las instrucciones para configurar un entorno de desarrollo para Gladys Assistant.

## Servidor

El servidor es un backend en Node.js.

### Instalar las dependencias del sistema

Necesitarás:

- Node.js 24 LTS ([Descarga](https://nodejs.org/en/download/) en macOS).
- Node.js 24 LTS en Ubuntu/Debian:

  ```bash
  curl -sLO https://deb.nodesource.com/nsolid_setup_deb.sh
  sudo bash nsolid_setup_deb.sh 24
  sudo apt install nodejs -y
  ```
Como alternativa, puedes usar [nvm](https://github.com/nvm-sh/nvm) para instalar y gestionar las versiones de Node.js.

- Herramientas de compilación para los módulos nativos (se compilan desde el código fuente): `gcc`, `g++`, `make` y `python3`, más `libudev-dev` para los servicios USB. En Ubuntu/Debian: `sudo apt install build-essential python3 libudev-dev`.
- sqlite3 ([sqlite en Homebrew](https://formulae.brew.sh/formula/sqlite) en macOS, `sudo apt install sqlite3` en Ubuntu/Debian).
- OpenSSL ([OpenSSL 3 en Homebrew](https://formulae.brew.sh/formula/openssl@3) en macOS, `sudo apt install openssl` en Ubuntu/Debian).

### Clonar el repositorio Git de Gladys

```
git clone https://github.com/GladysAssistant/Gladys gladys && cd gladys
```

### Instalar las dependencias NPM

```
cd server
```

Como probablemente no necesites ejecutar todas y cada una de las integraciones durante el desarrollo, te recomendamos crear un archivo `.env` en la carpeta `server` con el siguiente contenido:

```
INSTALL_SERVICES_SILENT_FAIL=true
```

Para crear el archivo `.env` con ese contenido:

```bash
echo "INSTALL_SERVICES_SILENT_FAIL=true" > .env
```

Después puedes instalar las dependencias del servidor:

```
npm install
```


### Ejecutar la migración de la base de datos

En desarrollo, el servidor crea y migra su base de datos él mismo al arrancar, así que este paso es opcional. La base de datos y todo lo que se guarda junto a ella (estados de DuckDB, copias de seguridad, almacenamiento de Matter) están en la carpeta `server/gladys-data/`, que git ignora.

Para ejecutar la migración a mano:

```
npm run db-migrate:dev
```

### Iniciar el servidor

```
npm start
```

El servidor debería estar accesible en `http://localhost:1443`.

## Iniciar el servidor y el frontend juntos

Una vez instaladas las dependencias de `server` y de `front`, puedes iniciar ambos desde la raíz del repositorio git. Esto usa `run-p`: ejecuta primero una vez `npm install` en la raíz y luego:

```
npm start
```

El servidor está disponible en `http://localhost:1443` y el frontend en `http://localhost:1444`.

## Frontend

En la raíz del repositorio Git, ejecuta:

```
cd front
```

### Instalar las dependencias NPM

```
npm install
```

### Iniciar el frontend

```
npm start
```

El frontend debería estar accesible en `http://localhost:1444`.

## Ejecutar los tests del servidor

Ve a la carpeta `server`.

Y ejecuta:

```
npm test
```

Puedes ejecutar el linter con:

```
npm run eslint
```

## Ejecutar los tests del servidor solo para un servicio

Para ejecutar los tests de un único servicio, ve a la carpeta `server` y ejecuta el comando:

```
npm run test-service --service=tasmota
```

## Contribuir

Antes de programar, lee estos archivos en la raíz del [repositorio de Gladys](https://github.com/GladysAssistant/Gladys):

- `docs/VISION.md`: una página sobre qué es Gladys, para quién es y los principios que sigue cada cambio. Cuando una decisión está abierta, esta página decide.
- `AGENTS.md`: cómo ejecutar el proyecto, las comprobaciones previas a una pull request (prettier, eslint, tests con 100 % de cobertura de las líneas modificadas, traducciones, build) y el flujo de trabajo de Git. Está escrito para agentes de código, pero vale para todos.
- `docs/specs/`: las especificaciones vivas de las funciones. Lee la del área en la que trabajas e implementa de acuerdo con ella. Esta carpeta está reservada a los mantenedores (ver `.github/CODEOWNERS`): no modifiques una especificación en una corrección de bug, un refactor o un cambio de texto. Un cambio de diseño o de contrato (modelo de datos, ruta, campo del manifiesto...) es una función que espera a un mantenedor, que actualiza la especificación en la misma pull request.
