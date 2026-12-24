---
title: "Paso 06 - Ensamblaje de Páginas (Portafolio y CV ATS)"
tags:
  - tutorial
  - paso-a-paso
  - paginas
  - astro
  - ats
created: 2026-12-17
---

# Paso 06 - Ensamblaje de Páginas (Portafolio y CV ATS)

← Anterior: [[Paso 05 - Construccion de Componentes del Portafolio]] | Siguiente: [[Paso 07 - Verificacion, Build y Despliegue]]

---

## Objetivo del Paso

Crear las dos rutas estáticas de Astro dentro de `src/pages/`:
- `/` (`src/pages/index.astro`) — Portafolio completo.
- `/cv` (`src/pages/cv.astro`) — Hoja de vida ATS imprimible a PDF.

---

## 1. Ruta Principal (`src/pages/index.astro`)

Importa `Layout`, los 7 componentes y `profile`, y ensámblalos de forma semántica (`<Header />`, `<main>`, `<footer>`):

```astro
---
import Layout from '../layouts/Layout.astro';
import Header from '../components/Header.astro';
import Hero from '../components/Hero.astro';
import Projects from '../components/Projects.astro';
import Experience from '../components/Experience.astro';
import Skills from '../components/Skills.astro';
import Education from '../components/Education.astro';
import Contact from '../components/Contact.astro';
import { profile } from '../data/profile';
---

<Layout>
  <Header />
  <main class="flex-1">
    <Hero />
    <Projects />
    <Experience />
    <Skills />
    <Education />
    <Contact />
  </main>

  <footer class="border-t border-slate-200/80 py-8 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} {profile.name}. Construido con Astro 7 &amp; Tailwind CSS v4.</p>
      <div class="flex items-center gap-4">
        <a href="/cv" class="hover:text-sky-600 dark:hover:text-sky-400">CV Formato ATS</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" class="hover:text-sky-600 dark:hover:text-sky-400">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" class="hover:text-sky-600 dark:hover:text-sky-400">LinkedIn</a>
      </div>
    </div>
  </footer>
</Layout>
```

---

## 2. Ruta de Hoja de Vida ATS (`src/pages/cv.astro`)

1. Importa `Layout` y los cuatro módulos de `src/data/`.
2. Selecciona los 4 proyectos principales para no sobrecargar el PDF:
   ```ts
   const atsProjects = projects.slice(0, 4);
   ```
3. Envuelve la página en `<Layout title={...} description={...} isCvPage={true}>`.
4. Crea la barra superior con clase `.no-print` que contiene el enlace `← Volver al Portafolio` y el botón `<button onclick="window.print()">Imprimir / Guardar PDF</button>`.
5. Dentro de `<article class="ats-sheet">`, estructura en **una sola columna** las 7 secciones estándar de un CV ATS:
   - Encabezado con datos de contacto en línea
   - Resumen Profesional
   - Habilidades Técnicas (`group.atsLabel: item1, item2...`)
   - Experiencia Laboral
   - Proyectos Destacados (Repositorio, Stack, Descripción + primer punto arquitectónico)
   - Educación
   - Certificaciones y Formación Continua

> [!check] Consistencia garantizada
> Al consumir exactamente los mismos archivos de `src/data/`, el CV en `/cv` jamás quedará desactualizado respecto al portafolio en `/`.

---

Continúa con [[Paso 07 - Verificacion, Build y Despliegue]].
