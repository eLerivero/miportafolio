---
title: "Paso 07 - Verificación, Build y Despliegue"
tags:
  - tutorial
  - paso-a-paso
  - build
  - deploy
  - github-pages
created: 2026-12-17
---

# Paso 07 - Verificación, Build y Despliegue

← Anterior: [[Paso 06 - Ensamblaje de Paginas (Portafolio y CV ATS)]] | Siguiente: [[Guia de Mantenimiento y Personalizacion]]

---

## Objetivo del Paso

Probar el proyecto localmente, validar tipos con `astro check`, compilar la versión estática de producción en `dist/` y preparar el repositorio para publicarlo en GitHub.

---

## 1. Desarrollo Local

Inicia el servidor de desarrollo de Astro (por defecto en `http://localhost:4321`):

```bash
npm run dev
```

Verifica manualmente:
- **En `/`:**
  - Primer pantallazo (*Above The Fold*) en escritorio y móvil.
  - Botón de modo claro/oscuro en el `Header` y recarga de página (debe recordar el tema sin parpadeo).
  - Filtros de categoría en la sección de Proyectos (`Todos`, `SaaS & ERP`, `Arquitectura & Backend`, `PWA & Mobile`).
  - Botón `Copiar email` en la sección de Contacto.
- **En `/cv`:**
  - Diseño limpio de una sola columna en fondo blanco.
  - Clic en **Imprimir / Guardar PDF** → verificar en la vista previa de impresión que la barra superior desaparece y que los márgenes son tamaño carta.

---

## 2. Validación de Tipos (TypeScript + Astro)

Ejecuta el chequeo estático para confirmar `0 errors`:

```bash
npm run check
```

---

## 3. Compilación de Producción y Vista Previa

Genera el sitio estático final en la carpeta `dist/`:

```bash
npm run build
```

Previsualiza exactamente los archivos compilados de producción:

```bash
npm run preview
```

---

## 4. Primer Commit y Publicación en GitHub

```bash
git add .
git commit -m "feat: initial Astro 7 + Tailwind CSS v4 portfolio with ATS CV"
git remote add origin https://github.com/eLerivero/miportafolio.git
git push -u origin main
```

> [!tip] Despliegue en GitHub Pages o Vercel / Cloudflare Pages
> Como `miportafolio` genera HTML/CSS puramente estático en `dist/`, puedes desplegarlo gratuitamente en:
> - **GitHub Pages** (usando la acción oficial `withastro/action`).
> - **Vercel** o **Cloudflare Pages** (conectando el repositorio con comando de build `npm run build` y directorio de salida `dist`).

---

← Volver a [[00 - Inicio (MOC)]] | Ver [[Guia de Mantenimiento y Personalizacion]]
