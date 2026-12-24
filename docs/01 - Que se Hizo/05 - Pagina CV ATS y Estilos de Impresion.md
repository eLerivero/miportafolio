---
title: "05 - Página CV ATS y Estilos de Impresión"
tags:
  - cv
  - ats
  - print
  - pdf
  - css
created: 2026-12-17
---

# 05 - Página CV ATS y Estilos de Impresión

← Anterior: [[04 - Componentes e Interactividad]] | Siguiente: [[Paso 01 - Inicializacion del Proyecto y Dependencias]]

---

## ¿Qué hace que `/cv` sea compatible con sistemas ATS?

Los sistemas **ATS (*Applicant Tracking Systems*)** leen archivos PDF de arriba hacia abajo y de izquierda a derecha. Diseños con barras laterales, tablas complejas, gráficos de barras de habilidades o texto en imágenes suelen corromper el parseo automático.

`src/pages/cv.astro` fue diseñado específicamente para superar filtros ATS con máxima puntuación:

- **Diseño estricto de una sola columna** dentro de `<article class="ats-sheet">`.
- **HTML semántico puro:** `<header>`, `<section>`, `<h1>`, `<h2>`, `<h3>`, `<ul>`, `<li>`, `<strong>`.
- **Sin barras de progreso ni iconos decorativos** dentro de la hoja del CV.
- **Texto 100% seleccionable** con títulos estándar reconocibles por ATS:
  1. Encabezado (Nombre, Rol, Ubicación, Teléfono, Email, GitHub, LinkedIn)
  2. Resumen Profesional
  3. Habilidades Técnicas (usando `group.atsLabel` + lista separada por comas)
  4. Experiencia Laboral
  5. Proyectos Destacados (los 7 proyectos reales con repositorio o entorno, impacto, stack y arquitectura)
  6. Educación
  7. Certificaciones y Formación Continua

---

## Barra de Acción en Pantalla vs Documento Impreso

La página `/cv` combina una buena experiencia web con una salida PDF impecable:

- **Barra superior `.no-print`:** visible únicamente en pantalla; contiene el enlace `← Volver al Portafolio`, el indicador `ATS-Friendly · 1 columna` y el botón **Imprimir / Guardar PDF** que ejecuta `window.print()`.
- **Modo claro forzado:** pasa `isCvPage={true}` a `Layout.astro`, desactivando `.dark` para que el fondo sea siempre blanco puro.

---

## Reglas `@media print` en `src/styles/global.css`

Cuando el usuario presiona **Imprimir / Guardar PDF**, entran en acción las reglas dedicadas de impresión:

```css
@media print {
  @page {
    size: letter;
    margin: 0.5in 0.55in;
  }

  html, body {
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

  h2, h3 {
    break-after: avoid;
  }

  .cv-item {
    break-inside: avoid;
  }
}
```

> [!tip] Detalles de calidad en el PDF
> - `@page { size: letter; margin: 0.5in 0.55in; }` estandariza el tamaño carta con márgenes ejecutivos.
> - `.no-print` oculta la barra de navegación superior para que no aparezca en el PDF.
> - `h2, h3 { break-after: avoid; }` y `.cv-item { break-inside: avoid; }` evitan encabezados huérfanos y cortes a mitad de un proyecto o puesto laboral sin generar espacios en blanco innecesarios entre páginas.
> - Se fuerza texto negro (`#000000`) sobre fondo blanco (`#ffffff`) para máxima legibilidad y compatibilidad con impresión física o digital.

---

## Notas Relacionadas

- [[02 - Capa de Datos (Single Source of Truth)]]
- [[Paso 06 - Ensamblaje de Paginas (Portafolio y CV ATS)]]
