---
title: "Guía de Mantenimiento y Personalización"
tags:
  - referencia
  - mantenimiento
  - checklist
  - miportafolio
created: 2026-12-17
---

# Guía de Mantenimiento y Personalización

← Volver a [[00 - Inicio (MOC)]]

---

## Cómo Actualizar el Contenido sin Tocar Componentes

Gracias a la arquitectura [[02 - Capa de Datos (Single Source of Truth)]], el 95% de las actualizaciones futuras solo requieren editar archivos dentro de `src/data/`.

### 1. Agregar un nuevo proyecto
1. Abre `src/data/projects.ts`.
2. Añade un nuevo objeto al arreglo `projects` respetando la interfaz `Project`.
3. Asigna `category` a una de las categorías válidas (`'institucional' | 'arquitectura' | 'saas' | 'producto'`).
4. Si el proyecto no tiene repositorio público, define `badgeLabel` (por ejemplo, `'Sistema Institucional'` o `'Implementación Open Source'`).
5. Si quieres que aparezca en el CV ATS (`/cv`), marca `featured: true` (ya que `cv.astro` utiliza `projects.filter((project) => project.featured)`).

### 2. Actualizar experiencia laboral o certificaciones
1. Abre `src/data/experience.ts`.
2. Agrega un nuevo bloque al inicio de `experiences` (orden cronológico inverso: más reciente primero).
3. Redacta cada punto de `achievements` siguiendo la fórmula **Acción + Tecnología + Impacto Medible**.

### 3. Añadir o reorganizar habilidades
1. Abre `src/data/skills.ts`.
2. Agrega la tecnología dentro del arreglo `items` del grupo correspondiente.
3. Si creas un nuevo grupo, completa tanto `category` (título visual en `/`) como `atsLabel` (etiqueta de texto plano en `/cv`).

### 4. Cambiar disponibilidad, correo o métricas del Hero
1. Abre `src/data/profile.ts`.
2. Edita `availability`, `email`, `phone`, `coreStack` o `metrics`.
3. Al guardar, el cambio se propagará automáticamente al `Header`, `Hero`, `Contact`, `Footer`, `Layout` (JSON-LD) y `/cv`.

---

## Checklist antes de Publicar Cambios

- [ ] Ejecutar `npm run check` y confirmar `0 errors`.
- [ ] Ejecutar `npm run build` y confirmar compilación exitosa de `/` y `/cv`.
- [ ] Abrir `/cv` en el navegador y revisar la vista previa de impresión (`Cmd+P` / `Ctrl+P`) para validar que el PDF mantenga cortes de página limpios.
- [ ] Probar el modo claro y oscuro en `/` y verificar contraste de nuevos textos.
- [ ] Hacer commit descriptivo y `git push`.

---

## Notas Relacionadas

- [[01 - Arquitectura y Stack Tecnologico]]
- [[05 - Pagina CV ATS y Estilos de Impresion]]
- [[Paso 07 - Verificacion, Build y Despliegue]]
