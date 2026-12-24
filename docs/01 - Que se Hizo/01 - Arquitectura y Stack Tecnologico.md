---
title: "01 - Arquitectura y Stack Tecnológico"
tags:
  - arquitectura
  - stack
  - astro
  - tailwindcss
  - typescript
created: 2026-12-17
---

# 01 - Arquitectura y Stack Tecnológico

← Volver a [[00 - Inicio (MOC)]] | Siguiente: [[02 - Capa de Datos (Single Source of Truth)]]

---

## Objetivo del Proyecto

`miportafolio` fue diseñado con un doble propósito estratégico orientado a reclutadores (RRHH) y líderes técnicos (*Tech Leads*):

1. **Portafolio Web optimizado ATF (*Above The Fold*)** en la ruta `/`: muestra identidad, disponibilidad, propuesta de valor, enlaces clave, *stack core* y métricas de impacto en el primer pantallazo.
2. **Hoja de Vida compatible con ATS (*Applicant Tracking System*)** en la ruta `/cv`: estructura semántica de una sola columna lista para imprimirse o guardarse como PDF limpio mediante `@media print`.

---

## Stack Tecnológico Elegido

| Tecnología | Versión | Rol en el Proyecto |
| --- | --- | --- |
| **Astro** | `^7.5.2` | Framework principal de generación estática (SSG). Compila los componentes `.astro` a HTML puro en tiempo de *build*. |
| **Tailwind CSS** | `^4.3.5` | Sistema de estilos *utility-first* de última generación usando `@import "tailwindcss"` y `@theme`. |
| **@tailwindcss/vite** | `^4.3.5` | Integración nativa de Tailwind CSS v4 directamente en el pipeline de Vite dentro de `astro.config.mjs`. |
| **TypeScript** | `latest` | Tipado estricto (`extends: "astro/tsconfigs/strict"`) para toda la capa de datos y *props* de componentes. |
| **@astrojs/check** | `latest` | Verificador estático de tipos y plantillas Astro mediante `npm run check`. |

> [!tip] ¿Por qué Astro sin React/Vue en el cliente?
> Un portafolio y un CV son principalmente contenido estático con pequeñas interacciones puntuales (cambiar tema, filtrar tarjetas y copiar el correo). Usar **Astro puro con 3 scripts `is:inline`** elimina el peso de hidratación de un framework cliente (~40–100 KB), logrando tiempos de carga casi instantáneos y un HTML limpio para buscadores y parsers ATS.

---

## Estructura de Directorios

```text
miportafolio/
├── astro.config.mjs          # Configuración de Astro (site + plugin Tailwind Vite)
├── package.json              # Scripts (dev, build, preview, check) y dependencias
├── tsconfig.json             # TypeScript en modo estricto de Astro
├── README.md                 # Documentación rápida del repositorio
├── public/
│   └── favicon.svg           # Icono SVG minimalista con iniciales "LR"
├── src/
│   ├── data/                 # Fuente Única de Verdad (SSOT) en TypeScript
│   │   ├── profile.ts        # Perfil, contacto, métricas y stack principal
│   │   ├── projects.ts       # 6 casos de estudio y categorías de filtro
│   │   ├── experience.ts     # Experiencia laboral, educación y certificaciones
│   │   └── skills.ts         # 6 grupos de competencias técnicas
│   ├── styles/
│   │   └── global.css        # Tailwind v4, fuentes, dark mode y @media print
│   ├── layouts/
│   │   └── Layout.astro      # HTML base, SEO, JSON-LD y script Zero-FOUC
│   ├── components/           # Bloques modulares del portafolio
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Projects.astro
│   │   ├── Experience.astro
│   │   ├── Skills.astro
│   │   ├── Education.astro
│   │   └── Contact.astro
│   └── pages/                # Rutas estáticas generadas por Astro
│       ├── index.astro       # Ruta "/" (Portafolio completo)
│       └── cv.astro          # Ruta "/cv" (Hoja de vida ATS imprimible)
└── docs/                     # Esta bóveda de documentación en Obsidian
```

---

## Diagrama de Flujo de Datos y Renderizado

```mermaid
flowchart LR
    subgraph Data["src/data/ (SSOT en TypeScript)"]
        D1[profile.ts]
        D2[projects.ts]
        D3[experience.ts]
        D4[skills.ts]
    end

    subgraph Pages["src/pages/ (Rutas Astro)"]
        P1["index.astro (/)"]
        P2["cv.astro (/cv)"]
    end

    subgraph Comps["src/components/"]
        C1[Header & Hero]
        C2[Projects]
        C3[Experience & Education]
        C4[Skills & Contact]
    end

    subgraph Layout["Base Compartida"]
        L1[Layout.astro]
        S1[global.css]
    end

    D1 --> C1 & C4 & P2 & L1
    D2 --> C2 & P2
    D3 --> C3 & P2
    D4 --> C4 & P2

    C1 & C2 & C3 & C4 --> P1
    P1 & P2 --> L1
    S1 --> L1
    L1 --> OUT["dist/ (HTML + CSS estático)"]
```

---

## Configuración Base

### `astro.config.mjs`
Configura la URL canónica de publicación (`site: 'https://elerivero.github.io'`) y registra el plugin oficial de Tailwind CSS v4 en Vite:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://elerivero.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### `tsconfig.json`
Hereda la configuración estricta de Astro para garantizar que ningún dato opcional o tipo inconsistente pase inadvertido:

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

---

## Notas Relacionadas

- [[02 - Capa de Datos (Single Source of Truth)]]
- [[Paso 01 - Inicializacion del Proyecto y Dependencias]]
