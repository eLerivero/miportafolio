---
title: "02 - Capa de Datos (Single Source of Truth)"
tags:
  - arquitectura
  - datos
  - typescript
  - ssot
created: 2026-12-17
---

# 02 - Capa de Datos (Single Source of Truth)

← Anterior: [[01 - Arquitectura y Stack Tecnologico]] | Siguiente: [[03 - Layout, SEO y Modo Oscuro Zero-FOUC]]

---

## Principio de Diseño: Fuente Única de Verdad (SSOT)

Una de las decisiones más importantes del proyecto fue **desacoplar completamente el contenido de la presentación**. Todo el texto profesional, proyectos, métricas, experiencia y habilidades reside en cuatro archivos TypeScript dentro de `src/data/`.

> [!important] Beneficio clave del patrón SSOT
> Al editar un dato en `src/data/` (por ejemplo, un nuevo proyecto, un cambio de teléfono o una nueva certificación), **se actualizan automáticamente tanto el portafolio web (`/`) como la hoja de vida ATS (`/cv`) y los metadatos SEO/JSON-LD**. Esto evita desincronizaciones entre lo que ve un reclutador en la web y lo que descarga en PDF.

---

## Modelos de Datos Implementados

```mermaid
erDiagram
    PROFILE ||--o{ PROFILE_METRIC : "contiene"
    PROJECT ||--|| PROJECT_CATEGORY : "pertenece a"
    EXPERIENCE_ITEM {
        string company
        string location
        string role
        string period
        string summary
        string[] achievements
        string[] technologies
    }
    SKILL_GROUP {
        string category
        string atsLabel
        string[] items
    }
    EDUCATION_ITEM {
        string degree
        string institution
        string location
        string period
    }
    CERTIFICATION_ITEM {
        string title
        string issuer
    }
```

---

### 1. `src/data/profile.ts`
Centraliza la identidad profesional, información de contacto, enlaces sociales, stack principal y las 4 métricas de impacto del Hero.

- **Interfaces:** `ProfileMetric` y `Profile`.
- **Campos principales:**
  - `name`, `shortName`, `role`, `headline`, `subheadline`, `summary`.
  - `location`, `availability`, `phone`, `phoneHref`, `email`, `github`, `githubHandle`, `linkedin`.
  - `metrics`: 4 indicadores cuantificables (`+5 años`, `-40% Latencia PostgreSQL`, `65–80% Ahorro en Storage`, `< 15 MB RAM O(1)`).
  - `coreStack`: 8 tecnologías clave escaneables en el primer pantallazo.
- **Consumido por:** `Layout.astro` (SEO y JSON-LD), `Header.astro`, `Hero.astro`, `Contact.astro`, `index.astro` (footer) y `cv.astro`.

---

### 2. `src/data/projects.ts`
Define los casos de estudio técnicos y las categorías para el filtro interactivo.

- **Tipos e interfaces:**
  - `ProjectCategory`: unión estricta `'institucional' | 'arquitectura' | 'saas' | 'producto'`.
  - `Project`: incluye `id`, `title`, `subtitle`, `category`, `categoryLabel`, `featured`, `repoUrl?` (opcional), `badgeLabel?` (etiqueta alternativa cuando el proyecto es institucional privado o implementación open source), `highlightMetric`, `summary`, `architecturePoints[]` y `stack[]`.
- **Exportaciones:**
  - `projectCategories`: lista de pestañas (`Todos`, `Sector Marítimo & Institucional`, `Arquitectura & APIs`, `SaaS & ERP`, `Apps & Mobile`).
  - `projects`: 7 casos de estudio reales (ver detalle completo en [[06 - Catalogo de Proyectos Integrados]]).
- **Consumido por:** `Projects.astro` (muestra los 7 con filtro) y `cv.astro` (filtra los proyectos destacados mediante `projects.filter((p) => p.featured)`).

---

### 3. `src/data/experience.ts`
Agrupa la trayectoria laboral, educación formal y certificaciones.

- **Interfaces:** `ExperienceItem`, `EducationItem`, `CertificationItem`.
- **Exportaciones:**
  - `experiences`: 2 bloques de trayectoria (Consultoría & Desarrollo de Sistemas Empresariales 2021–Presente y Pirámide Seguros 2019–2021), cada uno con logros orientados a resultados (`achievements[]`) y tecnologías (`technologies[]`).
  - `education`: TSU en Informática — ISUM (2015–2018).
  - `certifications`: 3 certificaciones clave (Asyhub, Consultotal SAP BASIS, Open Bootcamp).
- **Consumido por:** `Experience.astro`, `Education.astro` y `cv.astro`.

---

### 4. `src/data/skills.ts`
Organiza el stack técnico en 6 dominios claros.

- **Interfaz:** `SkillGroup` (`category`, `atsLabel`, `items[]`).
- **Detalle inteligente:** Cada grupo tiene un `category` orientado a tarjetas visuales en el portafolio y un `atsLabel` optimizado como etiqueta de texto plano para el CV ATS (por ejemplo, `Frameworks & Frontend` en la web vs `Frameworks & Librerías` en el CV).
- **Consumido por:** `Skills.astro` y `cv.astro`.

---

## Notas Relacionadas

- [[Paso 03 - Modelado de Datos en TypeScript]]
- [[Guia de Mantenimiento y Personalizacion]]
