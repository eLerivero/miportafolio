---
title: "Paso 03 - Modelado de Datos en TypeScript"
tags:
  - tutorial
  - paso-a-paso
  - typescript
  - datos
created: 2026-12-17
---

# Paso 03 - Modelado de Datos en TypeScript

← Anterior: [[Paso 02 - Estilos Globales y Tema Oscuro]] | Siguiente: [[Paso 04 - Layout Base y SEO Estructurado]]

---

## Objetivo del Paso

Construir la capa de datos tipada en `src/data/` bajo el principio de **Fuente Única de Verdad (SSOT)** para alimentar tanto el portafolio (`/`) como el CV ATS (`/cv`).

---

## 1. Perfil y Métricas (`src/data/profile.ts`)

Define las interfaces `ProfileMetric` y `Profile`, y exporta el objeto `profile`:

- **Identidad:** `name`, `shortName`, `role`, `headline`, `subheadline`, `summary`.
- **Contacto y redes:** `location`, `availability`, `phone`, `phoneHref`, `email`, `github`, `githubHandle`, `linkedin`.
- **Impacto cuantificable (`metrics`):** 4 tarjetas de valor (`+5 años`, `-40% Latencia PostgreSQL`, `65–80% Ahorro en Storage`, `< 15 MB RAM O(1)`).
- **Tecnologías principales (`coreStack`):** arreglo de 8 tecnologías escaneables para el `Hero`.

```ts
export interface ProfileMetric {
  value: string;
  label: string;
  detail: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  subheadline: string;
  summary: string;
  location: string;
  availability: string;
  phone: string;
  phoneHref: string;
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  metrics: ProfileMetric[];
  coreStack: string[];
}
```

---

## 2. Competencias Técnicas (`src/data/skills.ts`)

Define `SkillGroup` con doble etiqueta (`category` para tarjetas web y `atsLabel` para líneas del CV ATS) y exporta `skillGroups` con 6 categorías:

1. Lenguajes de Programación
2. Frameworks & Frontend
3. Bases de Datos & Optimización
4. Arquitectura, Seguridad & APIs
5. DevOps & Herramientas
6. Metodologías & Dominios

```ts
export interface SkillGroup {
  category: string;
  atsLabel: string;
  items: string[];
}
```

---

## 3. Experiencia, Educación y Certificaciones (`src/data/experience.ts`)

Define tres interfaces claras:
- `ExperienceItem` (`company`, `location`, `role`, `period`, `summary`, `achievements[]`, `technologies[]`).
- `EducationItem` (`degree`, `institution`, `location`, `period`).
- `CertificationItem` (`title`, `issuer`).

Exporta los arreglos `experiences`, `education` y `certifications`. Redacta cada elemento de `achievements` comenzando con un verbo de acción y una métrica o resultado tangible (clave tanto para humanos como para filtros ATS).

---

## 4. Casos de Estudio (`src/data/projects.ts`)

Define el tipo unión `ProjectCategory = 'arquitectura' | 'saas' | 'producto'` y la interfaz `Project`:

```ts
export type ProjectCategory = 'arquitectura' | 'saas' | 'producto';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  repoUrl?: string;
  highlightMetric: string;
  summary: string;
  architecturePoints: string[];
  stack: string[];
}
```

Exporta:
- `projectCategories`: lista de filtros (`all`, `saas`, `arquitectura`, `producto`).
- `projects`: los 7 proyectos principales (Ávila Core, IntraINEA, Digital Expedient Service, Orquestador API Gateway INEA, CUADRÓ POS & ERP Enterprise, CalculaVE y SAI / GLPI 12).

> [!note] Campos opcionales `repoUrl?: string` y `badgeLabel?: string`
> Permiten incluir proyectos institucionales privados o implementaciones open source (como `IntraINEA`, `Orquestador API Gateway INEA` o `SAI / GLPI 12`) sin romper la interfaz: el componente `Projects.astro` detecta si existe `repoUrl` y, si no, renderiza `badgeLabel`.

---

Continúa con [[Paso 04 - Layout Base y SEO Estructurado]].
