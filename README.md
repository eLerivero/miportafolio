# Portafolio Full Stack & CV ATS — Luis David Rivero Carmona

Portafolio personal y hoja de vida compatible con sistemas **ATS (Applicant Tracking System)** y optimizada **ATF (Above The Fold)** para reclutadores y líderes de ingeniería.

## Stack

- **Astro 7.5.2** (compilador en Rust, Vite 8, generación estática)
- **TypeScript** (modo estricto)
- **Tailwind CSS 4.3.5** (`@tailwindcss/vite`)

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor local de desarrollo (http://localhost:4321)
npm run dev

# Validación de tipos Astro / TypeScript
npm run check

# Compilación de producción (dist/)
npm run build

# Vista previa local del build de producción
npm run preview
```

## Rutas Principales

- `/` — Portafolio principal (Hero ATF con métricas, casos de estudio filtrables, experiencia, stack, educación y contacto).
- `/cv` — Versión CV en formato **ATS de una sola columna** con botón **Imprimir / Guardar PDF** optimizado con `@media print`.

## Publicación futura en GitHub

```bash
git add .
git commit -m "feat: initial Astro 7 + Tailwind CSS v4 portfolio with ATS CV"
git remote add origin https://github.com/eLerivero/miportafolio.git
git push -u origin main
```
