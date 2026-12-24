---
title: "03 - Layout, SEO y Modo Oscuro Zero-FOUC"
tags:
  - layout
  - seo
  - json-ld
  - dark-mode
  - tailwind-v4
created: 2026-12-17
---

# 03 - Layout, SEO y Modo Oscuro Zero-FOUC

← Anterior: [[02 - Capa de Datos (Single Source of Truth)]] | Siguiente: [[04 - Componentes e Interactividad]]

---

## El Layout Base (`src/layouts/Layout.astro`)

`Layout.astro` es la envoltura HTML compartida por las dos rutas del sitio (`/` y `/cv`). Acepta tres *props* tipadas:

```ts
interface Props {
  title?: string;
  description?: string;
  isCvPage?: boolean;
}
```

- `title` y `description` tienen valores por defecto generados desde `profile.ts`.
- `isCvPage` (por defecto `false`) permite adaptar el comportamiento del `<body>` y **desactivar el modo oscuro en `/cv`** para garantizar que la hoja de vida siempre se visualice e imprima en papel blanco de alto contraste.

---

## SEO Técnico y Datos Estructurados (JSON-LD)

En el `<head>` de `Layout.astro` se incluyeron:

1. **Metadatos estándar:** `charset`, `viewport`, `favicon.svg`, `<title>`, `description` y `author`.
2. **Open Graph (`og:*`) y Twitter Cards (`twitter:*`):** aseguran previsualizaciones limpias al compartir el enlace del portafolio en LinkedIn, WhatsApp, Slack o X.
3. **JSON-LD (`application/ld+json`):** objeto `Schema.org` de tipo `Person` con nombre, cargo, resumen, correo, teléfono, ubicación (`Caracas, VE`), perfiles (`sameAs`) y lista de especialidades (`knowsAbout`). Esto ayuda a Google y motores de búsqueda a indexar la entidad profesional con precisión.
4. **Fuentes tipográficas (Google Fonts con `preconnect`):**
   - `Inter` (pesos 400 a 800) para lectura principal y encabezados.
   - `JetBrains Mono` (pesos 400 a 600) para etiquetas técnicas, métricas, badges de stack y fechas.

---

## Sistema de Estilos con Tailwind CSS v4 (`src/styles/global.css`)

A diferencia de Tailwind v3 (que requería `tailwind.config.js`), **Tailwind CSS v4** se configura directamente en CSS:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, ...;
  --font-mono: "JetBrains Mono", ui-monospace, ...;
}
```

- **`@custom-variant dark`:** habilita el modo oscuro controlado manualmente por la clase `.dark` en `<html>` (en lugar de depender únicamente de `prefers-color-scheme`), permitiendo al usuario alternar el tema desde el botón del `Header`.
- **`@theme`:** registra las familias tipográficas `font-sans` y `font-mono`.
- **`@layer base`:** activa `scroll-behavior: smooth`, suavizado tipográfico y la paleta base `slate-50`/`slate-900` en modo claro y `slate-950`/`slate-100` en modo oscuro.

---

## Modo Oscuro sin Parpadeo (*Zero-FOUC*)

Un error común al implementar modo oscuro con `localStorage` es ejecutar el script al final del `<body>`, provocando un destello blanco (*Flash of Unstyled Content*) antes de aplicar `.dark`.

En `Layout.astro`, esto se resolvió ejecutando un script `is:inline` bloqueante en el `<head>` (solo cuando `!isCvPage`):

```mermaid
flowchart TD
    A["Navegador carga <head>"] --> B{"¿Es página /cv?"}
    B -- Sí --> C["No aplica .dark (siempre claro)"]
    B -- No --> D["Lee localStorage.getItem('theme')"]
    D --> E{"¿'dark' o sin preferencia pero OS oscuro?"}
    E -- Sí --> F["Añade clase .dark a <html>"]
    E -- No --> G["Remueve clase .dark de <html>"]
    F & G --> H["Primer pintado sin parpadeo (Zero-FOUC)"]
```

---

## Notas Relacionadas

- [[Paso 02 - Estilos Globales y Tema Oscuro]]
- [[Paso 04 - Layout Base y SEO Estructurado]]
- [[04 - Componentes e Interactividad]]
