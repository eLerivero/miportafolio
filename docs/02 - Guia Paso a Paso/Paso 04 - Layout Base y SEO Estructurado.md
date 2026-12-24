---
title: "Paso 04 - Layout Base y SEO Estructurado"
tags:
  - tutorial
  - paso-a-paso
  - layout
  - seo
  - json-ld
created: 2026-12-17
---

# Paso 04 - Layout Base y SEO Estructurado

← Anterior: [[Paso 03 - Modelado de Datos en TypeScript]] | Siguiente: [[Paso 05 - Construccion de Componentes del Portafolio]]

---

## Objetivo del Paso

Crear `src/layouts/Layout.astro` para centralizar la estructura HTML5, importar `global.css`, inyectar metadatos SEO + JSON-LD (`Schema.org/Person`), cargar fuentes de Google Fonts y ejecutar el script de tema oscuro **Zero-FOUC**.

---

## 1. Frontmatter de `src/layouts/Layout.astro`

En el bloque `---` del archivo:
1. Importa `../styles/global.css` y `profile` desde `../data/profile`.
2. Declara `interface Props` con `title?`, `description?` e `isCvPage?`.
3. Construye el objeto `jsonLd` con `@type: 'Person'`, datos de contacto, redes sociales (`sameAs`) y lista de especialidades (`knowsAbout`).

```astro
---
import '../styles/global.css';
import { profile } from '../data/profile';

interface Props {
  title?: string;
  description?: string;
  isCvPage?: boolean;
}

const {
  title = `${profile.name} — Desarrollador Full Stack (PHP/Laravel, React, PostgreSQL)`,
  description = profile.subheadline,
  isCvPage = false,
} = Astro.props;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  description: profile.summary,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Caracas',
    addressCountry: 'VE',
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    'PHP', 'Laravel', 'Symfony', 'PostgreSQL', 'React', 'TypeScript',
    'Java Spring Boot', 'SOAP', 'SAP Integration', 'Docker',
    'Software Architecture', 'Multi-Tenant SaaS',
  ],
};
---
```

---

## 2. Plantilla HTML, Fuentes y Script Zero-FOUC

En el `<head>`:
- Incluye `meta` tags de SEO, Open Graph y Twitter Cards.
- Conecta con `fonts.googleapis.com` y carga `Inter` y `JetBrains Mono`.
- Inserta el JSON-LD usando `<script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />`.
- Condicionalmente (`{!isCvPage && (...)}`), ejecuta un `<script is:inline>` que lee `localStorage.getItem('theme')` o `window.matchMedia('(prefers-color-scheme: dark)')` y aplica `.dark` antes del primer pintado:

```html
<script is:inline>
  (() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  })();
</script>
```

Finalmente, el `<body>` cambia sus clases según `isCvPage` y renderiza `<slot />` donde se insertará el contenido de cada página.

> [!important] ¿Por qué `is:inline`?
> En Astro, los scripts sin `is:inline` se empaquetan como módulos diferidos (`type="module"`), lo que haría que el tema se aplicara demasiado tarde causando un destello blanco. Con `is:inline`, el navegador lo ejecuta inmediatamente al parsear el `<head>`.

---

Continúa con [[Paso 05 - Construccion de Componentes del Portafolio]].
