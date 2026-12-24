---
title: "Documentación — miportafolio"
tags:
  - moc
  - miportafolio
  - astro
  - tailwindcss
  - documentacion
aliases:
  - Inicio
  - Home
  - MOC
created: 2026-12-17
status: completo
---

# Documentación Técnica — `miportafolio`

> [!info] Cómo usar esta documentación en Obsidian
> Abre la carpeta `miportafolio/docs` en **Obsidian** mediante **Open folder as vault** (Abrir carpeta como bóveda). Todas las notas están conectadas con enlaces internos (`[[wikilinks]]`), etiquetas (`#tags`), bloques destacados (*callouts*) y diagramas **Mermaid** para explorar el proyecto incluso desde la **Vista de Grafo (Graph View)**.

Bienvenido a la base de conocimiento completa del proyecto **Portafolio Full Stack & CV ATS** de **Luis David Rivero Carmona**, construido con **Astro 7.5.2**, **Tailwind CSS v4.3.5** y **TypeScript en modo estricto**.

---

## Mapa General del Proyecto

```mermaid
flowchart TD
    A["00 - Inicio (MOC)"] --> B["01 - Qué se Hizo"]
    A --> C["02 - Guía Paso a Paso"]
    A --> D["03 - Referencia y Mantenimiento"]

    B --> B1["Arquitectura y Stack"]
    B --> B2["Capa de Datos (SSOT)"]
    B --> B3["Layout, SEO y Dark Mode"]
    B --> B4["Componentes e Interactividad"]
    B --> B5["CV ATS e Impresión PDF"]

    C --> C1["Paso 01: Inicialización"]
    C --> C2["Paso 02: Estilos y Dark Mode"]
    C --> C3["Paso 03: Modelado de Datos"]
    C --> C4["Paso 04: Layout y SEO"]
    C --> C5["Paso 05: Componentes"]
    C --> C6["Paso 06: Páginas / y /cv"]
    C --> C7["Paso 07: Check, Build y Deploy"]
```

---

## 1. Qué se Hizo (Explicación Detallada)

Análisis técnico de cada decisión de diseño, arquitectura, datos, estilos y rendimiento implementada en el proyecto:

1. [[01 - Arquitectura y Stack Tecnologico|01 - Arquitectura y Stack Tecnológico]] — Por qué se eligió Astro 7 + Tailwind CSS v4 + TypeScript estricto y cómo se organiza el repositorio.
2. [[02 - Capa de Datos (Single Source of Truth)|02 - Capa de Datos (Single Source of Truth)]] — Cómo los archivos en `src/data/` alimentan simultáneamente al portafolio (`/`) y al CV ATS (`/cv`).
3. [[03 - Layout, SEO y Modo Oscuro Zero-FOUC|03 - Layout, SEO y Modo Oscuro Zero-FOUC]] — Metadatos Open Graph, JSON-LD `Schema.org/Person`, tipografías y prevención de parpadeo (*Zero-FOUC*).
4. [[04 - Componentes e Interactividad|04 - Componentes e Interactividad]] — Desglose de los 7 componentes `.astro`, estrategia *Above The Fold (ATF)* y scripts ligeros en JavaScript nativo.
5. [[05 - Pagina CV ATS y Estilos de Impresion|05 - Página CV ATS y Estilos de Impresión]] — Diseño de una sola columna compatible con sistemas ATS y reglas `@media print` para exportar a PDF.
6. [[06 - Catalogo de Proyectos Integrados|06 - Catálogo de Proyectos Integrados]] — Resumen técnico de los 7 casos de estudio integrados tras analizar los repositorios reales (Ávila Core, IntraINEA, Digital Expedient Service, Orquestador API Gateway, CUADRÓ, CalculaVE y SAI/GLPI 12).

---

## 2. Guía Paso a Paso (Creación desde Cero)

Tutorial secuencial para reconstruir `miportafolio` desde una carpeta vacía hasta el despliegue en producción:

1. [[Paso 01 - Inicializacion del Proyecto y Dependencias|Paso 01 - Inicialización del Proyecto y Dependencias]]
2. [[Paso 02 - Estilos Globales y Tema Oscuro|Paso 02 - Estilos Globales y Tema Oscuro]]
3. [[Paso 03 - Modelado de Datos en TypeScript|Paso 03 - Modelado de Datos en TypeScript]]
4. [[Paso 04 - Layout Base y SEO Estructurado|Paso 04 - Layout Base y SEO Estructurado]]
5. [[Paso 05 - Construccion de Componentes del Portafolio|Paso 05 - Construcción de Componentes del Portafolio]]
6. [[Paso 06 - Ensamblaje de Paginas (Portafolio y CV ATS)|Paso 06 - Ensamblaje de Páginas (Portafolio y CV ATS)]]
7. [[Paso 07 - Verificacion, Build y Despliegue|Paso 07 - Verificación, Build y Despliegue]]

---

## 3. Referencia y Mantenimiento

- [[Guia de Mantenimiento y Personalizacion|Guía de Mantenimiento y Personalización]] — Cómo agregar proyectos, actualizar experiencia laboral, editar habilidades o ajustar estilos de impresión sin romper tipos ni compatibilidad ATS.

---

## Resumen Ejecutivo del Proyecto

| Característica | Detalle |
| --- | --- |
| **Framework** | Astro `^7.5.2` (generación estática SSG, cero JS innecesario) |
| **Estilos** | Tailwind CSS `^4.3.5` mediante plugin oficial `@tailwindcss/vite` |
| **Lenguaje** | TypeScript (`astro/tsconfigs/strict`) + validación con `@astrojs/check` |
| **Rutas generadas** | `/` (Portafolio interactivo) y `/cv` (Hoja de vida ATS imprimible a PDF) |
| **Modo oscuro** | Basado en clase `.dark` (`@custom-variant dark`), persistido en `localStorage` y sin FOUC |
| **SEO** | Open Graph, Twitter Cards y datos estructurados JSON-LD (`Person`) |
| **Interactividad** | 3 scripts *inline* sin frameworks JS: cambio de tema, filtro de proyectos y copia de correo |
