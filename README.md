<div align="center">

![Security Manager - Infografía del proyecto](docs/banner.svg)

# Security Manager

**Suite de seguridad web 100% local · Versión 1.0.0**

Aplicación web de seguridad criptográfica que funciona íntegramente en el navegador del usuario. Sin servidores, sin cuentas, sin telemetría: todos los datos se procesan localmente y nunca abandonan el dispositivo.

[![Version](https://img.shields.io/badge/version-1.0.0-22c55e.svg)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4.svg)](https://tailwindcss.com/)

</div>

---

## Tabla de contenidos

- [Descripción](#descripción)
- [Demo en vivo](#demo-en-vivo)
- [Funcionalidades — v1.0.0](#funcionalidades--v100)
- [Roadmap — Próxima versión](#roadmap--próxima-versión)
- [Stack tecnológico](#stack-tecnológico)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Seguridad y criptografía](#seguridad-y-criptografía)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
- [Scripts disponibles](#scripts-disponibles)
- [Decisiones de diseño](#decisiones-de-diseño)
- [Autor](#autor)
- [Licencia](#licencia)

---

## Descripción

**Security Manager** es una Single Page Application (SPA) desarrollada como proyecto de portafolio que centraliza herramientas criptográficas de uso diario en una interfaz moderna y minimalista. Está construida bajo el principio de **privacidad por diseño**: toda la criptografía se ejecuta en el cliente mediante la Web Crypto API y libsodium.js, por lo que no existe backend, ni base de datos, ni ningún punto donde la información del usuario pueda ser interceptada o almacenada.

La primera versión incluye dos módulos principales:

| Módulo | Descripción |
|---|---|
| **Gestor de contraseñas** | Generación de contraseñas seguras con medidor de entropía, cifrado y descifrado de credenciales con múltiples algoritmos. |
| **Cifrador y descifrador de archivos** | Cifrado de archivos con contraseña usando derivación de claves Argon2id y cifrado en flujo autenticado. |

El proyecto fue concebido como una suite modular: las secciones futuras (hashes, firmas digitales y 2FA) ya tienen su arquitectura prevista en el router y la navegación, y se irán activando en las próximas versiones.

---

## Demo en vivo

> La aplicación está desplegada como sitio estático en **GitHub Pages**.

🔗 **[https://jeisonmr.github.io/SecurityManager/](https://jeisonmr.github.io/SecurityManager/)**

*Nota: al ser una app 100% client-side, funciona directamente desde el navegador sin instalación ni registro.*

---

## Funcionalidades — v1.0.0

### 1. Gestor de contraseñas

#### Generación de contraseñas seguras
- Generación aleatoria mediante `crypto.getRandomValues()` (CSPRNG del navegador).
- Longitud configurable.
- Conjuntos de caracteres seleccionables: mayúsculas, minúsculas, números y símbolos.
- **Medidor de entropía en tiempo real**: calcula los bits de entropía (`longitud × log₂(tamaño del alfabeto))`) y clasifica la contraseña como *Débil*, *Moderada*, *Fuerte* o *Muy fuerte* con indicador visual.
- Copiado al portapapeles con un clic.

#### Encriptar contraseñas
- Cifrado de texto plano a formato **Base64 autocontenido** con cuatro algoritmos seleccionables:
  - **AES-256-GCM** y **AES-128-GCM** (Web Crypto API)
  - **XChaCha20-Poly1305** (libsodium.js)
  - **XSalsa20-Poly1305** (libsodium.js)
- Cada ciphertext incluye un **byte de identificación de algoritmo (magic byte)** que permite el descifrado automático sin que el usuario deba recordar el algoritmo usado.
- Selector de algoritmo, contador de caracteres y botón de copiado.

#### Desencriptar contraseñas
- Descifrado automático: lee el magic byte del paquete y despacha a la función correspondiente.
- Soporta los cuatro algoritmos anteriores de forma transparente.
- Formato de paquete documentado: `[algoId(1B) | keyLength(1B) | keyBytes | iv/nonce | ciphertext]`.

### 2. Cifrador y descifrador de archivos

#### Seleccionar archivos
- Selección múltiple de archivos mediante drag & drop o selector de archivos.
- Gestión del estado con **React Context** (`FileCipherContext`): agregar, eliminar y limpiar archivos sin prop drilling.
- Deduplicación de archivos (por nombre, tamaño y fecha de modificación).

#### Cifrar con contraseña
- **Derivación de clave con Argon2id** (`crypto_pwhash`, parámetros interactivos de libsodium).
- **Cifrado en flujo con XChaCha20-Poly1305** (`crypto_secretstream`), ideal para archivos de cualquier tamaño.
- Formato de salida `.enc`: `[salt(16B) | header(24B) | datos cifrados]`.
- Procesamiento secuencial de múltiples archivos con feedback de estado (`isEncrypting`).

#### Descargar archivo cifrado
- Generación de objetos `Blob` y descarga directa al dispositivo del usuario mediante enlaces temporales (`URL.createObjectURL`).

#### Recuperar archivo mediante clave
- Descifrado del archivo `.enc` con la contraseña original.
- Eliminación automática del sufijo `.enc` al descargar el archivo recuperado.
- Detección de clave incorrecta por fallo de autenticación Poly1305.

---

## Roadmap — Próxima versión

Las siguientes funcionalidades ya están contempladas en la arquitectura (vistas, rutas y navegación definidas pero desactivadas) y se implementarán en la **versión 2.0**:

### Generador y verificador de hashes
- Generación de hashes **SHA-256** y **SHA-512**.
- Comparación de hashes para verificar integridad.
- Verificación de integridad de archivos.
- Detección de modificaciones en documentos.

### Firmador y verificador digital
- Firma digital de mensajes con **RSA**.
- Generación de pares de claves pública/privada.
- Verificación de la autenticidad de firmas.
- Comprobación de que el contenido no haya sido alterado.

### Aplicación de autenticación 2FA
- Generación de códigos temporales **TOTP** (HMAC-SHA1).
- Registro de cuentas mediante códigos **QR**.
- Validación de códigos de autenticación en tiempo real.

---

## Stack tecnológico

| Categoría | Tecnología | Uso |
|---|---|---|
| UI | React 19 + TypeScript | Componentes funcionales, hooks personalizados |
| Build | Vite 8 | Bundling, HMR, alias de imports (`@views`, `@scripts`, etc.) |
| Estilos | Tailwind CSS 4 | Sistema de diseño con tokens personalizados (`bg-theme-green-light`, `font-primary`, etc.) |
| Criptografía | Web Crypto API | AES-GCM, generación de claves e IVs |
| Criptografía | libsodium.js / libsodium-sumo | XChaCha20-Poly1305, XSalsa20-Poly1305, Argon2id, secretstream |
| Routing | React Router 8 | Rutas anidadas con layout compartido |
| Estado | React Context API | Estado compartido del módulo de archivos |
| Calidad | ESLint + typescript-eslint | Linting y tipado estricto |
| Despliegue | GitHub Pages | Hosting estático del build de producción |

---

## Arquitectura del proyecto

La aplicación sigue una arquitectura por **capas** con separación clara de responsabilidades:

```
src/
├── assets/          # Iconos e imágenes de la UI
├── components/      # Componentes reutilizables (Button, CardApp, UploadFile...)
├── context/         # Proveedores de estado global (FileCipherContext)
├── core/component/  # Componentes base del sistema de diseño (Menu, Title)
├── layout/          # Layout principal con navegación lateral
├── router/          # Definición de rutas (AppRouter)
├── scripts/         # Lógica criptográfica pura (Crypto.ts, FileCrypto.ts, GeneratorPassword.ts)
├── utils/
│   ├── data/        # Datos de navegación y tarjetas de módulos (data.ts)
│   └── hooks/       # Custom hooks de lógica de negocio
└── views/           # Vistas/páginas por funcionalidad
```

### Patrones y decisiones clave

- **Separación UI / lógica**: los archivos de `src/scripts/` contienen únicamente funciones criptográficas puras y testeables, sin dependencias de React. Las vistas consumen **custom hooks** (`useFileEncrypt`, `useFileDecrypt`, `useGenerationPassword`, `useEncryptPassword`) que encapsulan el estado y orquestan las operaciones.
- **Estado global acotado**: `FileCipherProvider` centraliza el estado de archivos del módulo cifrador (seleccionados, cifrados y por recuperar) sin necesidad de un store externo.
- **Autodetección de algoritmo**: los textos cifrados incluyen un magic byte inicial, lo que permite un descifrado transparente sin metadatos adicionales.
- **Formularios controlados** con React state; navegación declarativa con React Router y rutas anidadas bajo un layout común (`Home` → `Panel`).

---

## Seguridad y criptografía

| Aspecto | Implementación |
|---|---|
| Generación de aleatoriedad | `crypto.getRandomValues()` (CSPRNG) y `crypto_pwhash` de libsodium |
| Cifrado de contraseñas | AES-128/256-GCM · XChaCha20-Poly1305 · XSalsa20-Poly1305 |
| Cifrado de archivos | Argon2id (KDF) + XChaCha20-Poly1305 secretstream |
| Autenticación | Poly1305 (integridad y autenticación de ciphertext) |
| Almacenamiento | Ninguno — los datos nunca salen del dispositivo |
| Transmisión | No aplica — sin backend ni llamadas de red |

> **Nota de diseño**: el cifrado de archivos usa *secretstream* (cifrado en flujo) en lugar de cifrar el archivo completo en memoria, lo que lo hace eficiente para archivos de gran tamaño.

---

## Estructura del repositorio

```
SecurityManager/
├── docs/
│   └── banner.svg            # Infografía del proyecto (encabezado del README)
├── public/
│   ├── Security_Manager.webp # Imagen promocional de la app
│   ├── favicon.svg           # Logo de la aplicación
│   └── icons.svg             # Sprite de iconos
├── src/
│   ├── assets/icons/         # Iconos PNG/SVG por módulo y estado
│   ├── components/           # Componentes de UI reutilizables
│   ├── context/              # FileCipherContext (estado global)
│   ├── core/component/       # Menu, Title (sistema de diseño base)
│   ├── layout/               # App.tsx — shell con sidebar
│   ├── router/               # AppRouter.tsx — definición de rutas
│   ├── scripts/              # Crypto.ts · FileCrypto.ts · GeneratorPassword.ts
│   ├── utils/
│   │   ├── data/data.ts      # Menú, submenús y tarjetas (fuente única de navegación)
│   │   └── hooks/            # Custom hooks por funcionalidad
│   └── views/                # Una vista por pantalla (SPA)
├── index.html                # Entry HTML con meta tags SEO/OG completos
├── vite.config.ts            # Config de Vite con alias de rutas
├── tsconfig*.json            # Configuración TypeScript
├── eslint.config.js          # Reglas de linting
└── package.json
```

---

## Cómo ejecutar el proyecto

### Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/jeisonmr/SecurityManager.git
cd SecurityManager

# Instalar dependencias
npm install
```

### Desarrollo

```bash
npm run dev
```

La app estará disponible en `http://localhost:5173` con hot-module replacement.

### Build de producción

```bash
npm run build
```

Genera los archivos optimizados en `dist/`. Para previsualizar el build:

```bash
npm run preview
```

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Type-check (`tsc -b`) + build de producción |
| `npm run preview` | Sirve localmente el build de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

---

## Decisiones de diseño

- **Navegación data-driven**: el menú lateral y las tarjetas de la home se generan a partir de `src/utils/data/data.ts`, lo que permite activar módulos futuros sin tocar componentes.
- **Rutas comentadas para roadmap**: las rutas de hashes, firmas y 2FA existen en el router (comentadas) como documentación viva del roadmap.
- **Alias de imports**: `@views`, `@scripts`, `@components`, etc. configurados en `vite.config.ts` para imports limpios y refactors seguros.
- **Tipado estricto**: TypeScript en modo estricto con `tsc -b` como parte del build — el código no compila si tiene errores de tipos.
- **SEO/OG completo**: `index.html` incluye meta tags Open Graph, Twitter Cards, canonical URL y PWA manifest para un despliegue profesional en GitHub Pages.

---

## Autor

**Jeison** — [@Jeisonmr](https://github.com/jeisonmr)

Desarrollado como proyecto de portafolio enfocado en criptografía aplicada, arquitectura frontend y buenas prácticas de ingeniería de software.

---

## Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">

**¿Te resultó útil?** ⭐ Deja una estrella en el repositorio

</div>
