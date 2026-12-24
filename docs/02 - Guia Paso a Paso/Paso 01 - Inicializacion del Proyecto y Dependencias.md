---
title: "Paso 01 - Inicialización del Proyecto y Dependencias"
tags:
  - tutorial
  - paso-a-paso
  - setup
  - astro
  - tailwindcss
created: 2026-12-17
---

# Paso 01 - Inicialización del Proyecto y Dependencias

← Volver a [[00 - Inicio (MOC)]] | Siguiente: [[Paso 02 - Estilos Globales y Tema Oscuro]]

---

## Objetivo del Paso

Preparar el directorio base del proyecto `miportafolio`, instalar **Astro 7**, **Tailwind CSS v4** y las herramientas de verificación de **TypeScript**, y crear los archivos de configuración iniciales (`package.json`, `astro.config.mjs`, `tsconfig.json` y `public/favicon.svg`).

---

## 1. Crear la carpeta y el proyecto Node

```bash
mkdir miportafolio
cd miportafolio
git init -b main
```

---

## 2. Configurar `package.json` e instalar dependencias

Crea el archivo `package.json` en la raíz con los scripts de desarrollo, validación y compilación:

```json
{
  "name": "miportafolio",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "description": "Portafolio Full Stack y CV ATS-friendly de Luis David Rivero Carmona",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "check": "astro check"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.5",
    "astro": "^7.5.2",
    "tailwindcss": "^4.3.5"
  },
  "devDependencies": {
    "@astrojs/check": "latest",
    "typescript": "latest"
  }
}
```

Luego instala los paquetes:

```bash
npm install
```

---

## 3. Configurar Astro + Tailwind CSS v4 (`astro.config.mjs`)

Tailwind CSS v4 se integra directamente como plugin de Vite, sin necesidad de `tailwind.config.js` ni `postcss.config.js`:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://elerivero.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

---

## 4. Configurar TypeScript en modo estricto (`tsconfig.json`)

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

---

## 5. Crear el Favicon SVG (`public/favicon.svg`)

Crea la carpeta `public/` y añade un icono vectorial limpio con las iniciales `LR` en paleta `slate-900` y `sky-400`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#0F172A"/>
  <rect x="2" y="2" width="60" height="60" rx="12" stroke="#1E293B" stroke-width="2"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#38BDF8" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-weight="700" font-size="24" letter-spacing="-1">LR</text>
</svg>
```

---

## 6. Crear la estructura de carpetas en `src/`

```bash
mkdir -p src/components src/data src/layouts src/pages src/styles
```

> [!check] Resultado del Paso 01
> Ya tienes la base del proyecto lista con Astro 7, Tailwind CSS v4 conectado a Vite, TypeScript estricto y el árbol de carpetas de `src/`.

Continúa con [[Paso 02 - Estilos Globales y Tema Oscuro]].
