---
title: "Paso 02 - Estilos Globales y Tema Oscuro"
tags:
  - tutorial
  - paso-a-paso
  - css
  - tailwind-v4
  - dark-mode
  - print
created: 2026-12-17
---

# Paso 02 - Estilos Globales y Tema Oscuro

← Anterior: [[Paso 01 - Inicializacion del Proyecto y Dependencias]] | Siguiente: [[Paso 03 - Modelado de Datos en TypeScript]]

---

## Objetivo del Paso

Crear `src/styles/global.css` para cargar Tailwind CSS v4, definir el modo oscuro por clase (`.dark`), registrar las tipografías `Inter` y `JetBrains Mono`, y añadir las reglas `@media print` que harán imprimible la hoja de vida `/cv`.

---

## Crear `src/styles/global.css`

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-sky-500/20 selection:text-sky-700 dark:selection:text-sky-300;
  }
}

/* ATS-friendly print styles for /cv */
@media print {
  @page {
    size: letter;
    margin: 0.5in 0.55in;
  }

  html,
  body {
    background: #ffffff !important;
    color: #000000 !important;
    font-size: 10.5pt !important;
    line-height: 1.38 !important;
  }

  .no-print {
    display: none !important;
  }

  .ats-sheet {
    box-shadow: none !important;
    border: none !important;
    padding: 0 !important;
    margin: 0 !important;
    max-width: 100% !important;
    background: #ffffff !important;
  }

  a {
    color: #000000 !important;
    text-decoration: none !important;
  }

  section,
  article {
    break-inside: avoid;
  }
}
```

---

## ¿Qué hace cada bloque?

1. **`@import "tailwindcss";`**: sintaxis moderna de Tailwind CSS v4 (reemplaza `@tailwind base/components/utilities`).
2. **`@custom-variant dark (&:where(.dark, .dark *));`**: indica a Tailwind v4 que las utilidades `dark:*` se activen cuando el elemento `<html>` tenga la clase `.dark`.
3. **`@theme`**: define las variables `--font-sans` y `--font-mono` consumidas por `font-sans` y `font-mono`.
4. **`@layer base`**: suaviza el scroll de anclas (`#proyectos`, `#contacto`, etc.) y aplica los colores por defecto para tema claro y oscuro.
5. **`@media print`**: garantiza un PDF tamaño carta (`letter`), sin bordes ni sombras, ocultando `.no-print` y evitando saltos de página dentro de `<section>` o `<article>`.

> [!tip] Referencia técnica
> Para profundizar en el porqué de cada regla de impresión, consulta [[05 - Pagina CV ATS y Estilos de Impresion]].

Continúa con [[Paso 03 - Modelado de Datos en TypeScript]].
