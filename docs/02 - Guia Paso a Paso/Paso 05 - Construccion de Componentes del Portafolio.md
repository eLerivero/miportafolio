---
title: "Paso 05 - Construcción de Componentes del Portafolio"
tags:
  - tutorial
  - paso-a-paso
  - componentes
  - astro
  - interactividad
created: 2026-12-17
---

# Paso 05 - Construcción de Componentes del Portafolio

← Anterior: [[Paso 04 - Layout Base y SEO Estructurado]] | Siguiente: [[Paso 06 - Ensamblaje de Paginas (Portafolio y CV ATS)]]

---

## Objetivo del Paso

Construir los 7 componentes modulares dentro de `src/components/` en el orden en que aparecen en la página principal.

---

## 1. `src/components/Header.astro`
- Crea una barra `sticky top-0 z-40` con fondo translúcido (`backdrop-blur-md`).
- Incluye el monograma `LR`, navegación por anclas (`#proyectos`, `#experiencia`, `#habilidades`, `#educacion`, `#contacto`), el botón `#theme-toggle` (iconos SVG de sol/luna alternados con `hidden dark:block` y `block dark:hidden`) y el CTA hacia `/cv`.
- Añade el `<script is:inline>` que alterna `.dark` en `<html>` y guarda `'dark'` o `'light'` en `localStorage`.

---

## 2. `src/components/Hero.astro`
- Diseña la sección `#inicio` con un gradiente radial sutil en la parte superior.
- Muestra el *badge* de disponibilidad con indicador verde pulsante (`animate-ping`), nombre (`<h1>`), rol, `subheadline`, los 4 botones de acción (`Ver / Descargar CV ATS`, `Ver Proyectos Destacados`, `GitHub`, `LinkedIn`), el listado `profile.coreStack` y la cuadrícula de 4 métricas (`profile.metrics`).

---

## 3. `src/components/Projects.astro`
- Importa `projects` y `projectCategories` desde `../data/projects`.
- Renderiza la barra de pestañas (`role="tablist"`) iterando `projectCategories`, marcando la primera (`all`) con `aria-selected="true"`.
- Renderiza las tarjetas en `#projects-grid` (`grid gap-6 md:grid-cols-2`), asignando `data-category={project.category}` a cada `<article class="project-card">`.
- Agrega el `<script is:inline>` de filtrado:
  - Escucha clics en `.project-filter-btn`.
  - Actualiza las clases activas/inactivas y `aria-selected`.
  - Muestra u oculta cada `.project-card` usando `card.classList.toggle('hidden', !show)`.

---

## 4. `src/components/Experience.astro`
- Importa `experiences` desde `../data/experience`.
- Renderiza cada puesto en un `<article>` con rol, empresa, periodo, ubicación, resumen, viñetas de `achievements` y badges de `technologies`.

---

## 5. `src/components/Skills.astro`
- Importa `skillGroups` desde `../data/skills`.
- Renderiza una cuadrícula responsiva (`sm:grid-cols-2 lg:grid-cols-3`) donde cada tarjeta muestra `group.category` y todos sus `group.items` como etiquetas monoespaciadas.

---

## 6. `src/components/Education.astro`
- Importa `education` y `certifications` desde `../data/experience`.
- Divide la sección `#educacion` en 2 columnas (`md:grid-cols-2`): izquierda para educación formal y derecha para certificaciones.

---

## 7. `src/components/Contact.astro`
- Importa `profile` desde `../data/profile`.
- Construye una tarjeta destacada oscura (`bg-slate-900 text-white rounded-3xl`) con:
  - Botón `mailto:` (`Escribir correo`), botón `#copy-email-btn` (`Copiar correo`) y enlace a `/cv`.
  - Panel lateral con Email, Teléfono, GitHub y LinkedIn.
- Añade el `<script is:inline>` para copiar el correo al portapapeles con `navigator.clipboard.writeText(email)`, cambiar temporalmente el texto a `✓ Correo copiado` por 2 segundos y hacer *fallback* a `mailto:` si falla.

---

> [!tip] Revisión detallada
> Puedes consultar el análisis de diseño y el resumen de todos los scripts cliente en [[04 - Componentes e Interactividad]].

Continúa con [[Paso 06 - Ensamblaje de Paginas (Portafolio y CV ATS)]].
