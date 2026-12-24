---
title: "04 - Componentes e Interactividad"
tags:
  - componentes
  - astro
  - javascript
  - ux
  - atf
created: 2026-12-17
---

# 04 - Componentes e Interactividad

← Anterior: [[03 - Layout, SEO y Modo Oscuro Zero-FOUC]] | Siguiente: [[05 - Pagina CV ATS y Estilos de Impresion]]

---

## Arquitectura Modular de Componentes

La página principal (`src/pages/index.astro`) se ensambla a partir de **7 componentes independientes** ubicados en `src/components/`. Cada uno tiene una responsabilidad visual única y consume directamente sus datos desde `src/data/`.

```mermaid
flowchart TB
    IDX["src/pages/index.astro"]
    IDX --> H["Header.astro (Sticky Nav + Theme Toggle + CTA CV)"]
    IDX --> M["<main>"]
    M --> C1["Hero.astro (ATF + Métricas + Stack Core)"]
    M --> C2["Projects.astro (6 Cards + Filtro JS)"]
    M --> C3["Experience.astro (Trayectoria y Logros)"]
    M --> C4["Skills.astro (Grid de 6 Categorías)"]
    M --> C5["Education.astro (Formación y Certificaciones)"]
    M --> C6["Contact.astro (CTA + Copiar Email JS)"]
    IDX --> F["<footer> (Copyright + Enlaces)"]
```

---

## Desglose Componente por Componente

### 1. `Header.astro`
- **Comportamiento:** Barra fija superior (`sticky top-0 z-40`) con efecto vidrio esmerilado (`backdrop-blur-md`).
- **Contenido:** Monograma `LR` + nombre corto, enlaces de navegación por anclas (`#proyectos`, `#experiencia`, `#habilidades`, `#educacion`, `#contacto`), botón de cambio de tema (`#theme-toggle`) y acceso directo a `/cv`.
- **Interactividad (Script 1):** Alterna la clase `dark` en `document.documentElement` y persiste la elección en `localStorage.setItem('theme', ...)`.

### 2. `Hero.astro` (Optimizado *Above The Fold*)
- **Propósito:** En menos de 5 segundos de lectura, un reclutador o *Tech Lead* obtiene toda la información decisiva sin hacer scroll.
- **Elementos clave:**
  - *Badge* animado (`animate-ping`) con disponibilidad y ubicación.
  - Nombre (`<h1>`), rol en tipografía monoespaciada y propuesta de valor (`subheadline`).
  - **CTAs principales:** Ver/Descargar CV ATS (`/cv`), Ver Proyectos (`#proyectos`), GitHub y LinkedIn.
  - **Stack Core:** 8 etiquetas escaneables (`PHP 8+`, `Laravel 10–13`, `PostgreSQL`, `React 19`, etc.).
  - **Grid de 4 Métricas:** `+5 años`, `-40% Latencia`, `65–80% Ahorro en Storage`, `< 15 MB RAM O(1)`.

### 3. `Projects.astro`
- **Propósito:** Presentar los 6 proyectos como casos de estudio de arquitectura, no solo como enlaces.
- **Estructura de cada tarjeta:** Categoría, métrica destacada (`highlightMetric`), título, subtítulo, resumen, 3 viñetas de decisiones arquitectónicas (`architecturePoints`), badges de stack y enlace a GitHub (o etiqueta `Laboratorio Técnico & Benchmark` cuando `repoUrl` es opcional).
- **Interactividad (Script 2 — Filtro por categoría):**
  - Usa atributos accesibles `role="tablist"`, `role="tab"` y `aria-selected`.
  - Al hacer clic en un botón con `data-filter`, compara contra `data-category` de cada `.project-card` y alterna la clase `hidden` de Tailwind sin recargar la página ni depender de librerías externas.

### 4. `Experience.astro`
- **Propósito:** Mostrar la trayectoria laboral con énfasis en resultados medibles.
- **Estructura:** Tarjetas amplias por puesto con cargo, empresa, periodo, ubicación, resumen, lista de logros (`achievements`) y *pills* de tecnologías empleadas.

### 5. `Skills.astro`
- **Propósito:** Facilitar el escaneo rápido de competencias técnicas.
- **Estructura:** Cuadrícula responsiva (`sm:grid-cols-2 lg:grid-cols-3`) renderizando los 6 objetos de `skillGroups`.

### 6. `Education.astro`
- **Propósito:** Complementar el perfil con base académica y formación continua.
- **Estructura:** Dos tarjetas paralelas (`md:grid-cols-2`): **Educación Formal** (TSU en Informática) y **Certificaciones y Especialización** (Asyhub, SAP BASIS, Open Bootcamp).

### 7. `Contact.astro`
- **Propósito:** Convertir la visita en contacto directo con mínima fricción.
- **Estructura:** Tarjeta oscura de alto contraste (`bg-slate-900`) dividida en 12 columnas: propuesta de contacto + botones a la izquierda y ficha de datos directos (Email, Teléfono, GitHub, LinkedIn) a la derecha.
- **Interactividad (Script 3 — Copiar al portapapeles):**
  - El botón `#copy-email-btn` usa `navigator.clipboard.writeText(email)` y muestra confirmación temporal (`✓ Correo copiado`) durante 2 segundos.
  - Incluye un *fallback* seguro: si el navegador bloquea el portapapeles, redirige a `mailto:${email}`.

---

## Resumen de JavaScript en el Cliente

| Script | Ubicación | Tamaño aproximado | Función |
| --- | --- | --- | --- |
| Zero-FOUC Theme Init | `Layout.astro` | ~10 líneas | Aplica `.dark` antes del primer pintado |
| Theme Toggle | `Header.astro` | ~5 líneas | Alterna tema y guarda en `localStorage` |
| Project Category Filter | `Projects.astro` | ~35 líneas | Filtra tarjetas por `data-category` y actualiza `aria-selected` |
| Copy Email | `Contact.astro` | ~16 líneas | Copia email al portapapeles con *fallback* a `mailto:` |

---

## Notas Relacionadas

- [[Paso 05 - Construccion de Componentes del Portafolio]]
- [[05 - Pagina CV ATS y Estilos de Impresion]]
