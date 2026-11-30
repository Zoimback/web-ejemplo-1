# Implementation Plan: Web corporativa de empresa de exploración espacial

**Branch**: `feature-1` | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-space-company-site/spec.md`

## Summary

Sitio estático en español de 4 páginas (más una 404 y las páginas de detalle de vacantes) para la empresa ficticia Meridian Orbital, publicado en GitHub Pages. Se construye con el Next.js existente en `frontend/` usando `output: 'export'` y `basePath`.

- **Portada**: cielo estrellado en un `<canvas>` 2D ligero, que se pausa fuera de pantalla y con movimiento reducido, sobre la imagen de la Tierra en penumbra priorizada para LCP.
- **Trayectoria y revelados**: línea temporal con scroll-driven animations nativas de CSS y un fallback mínimo con `IntersectionObserver`.
- **Contacto**: formulario con validación nativa accesible que abre un `mailto:` prerrellenado.
- **Imágenes**: los PNG que proporciona el usuario se optimizan en el build con `sharp`; si faltan, se muestran sustitutos.
- **Despliegue**: un workflow nuevo publica en Pages. El backend no se modifica.

## Technical Context

**Language/Version**: TypeScript 5.9, Node 24 (CI), React 19.3, Next.js 16.4 (App Router)

**Primary Dependencies**: `next`, `react` (ya presentes). devDependencies nuevas: `sharp` (explícita; ya instalada vía Next) y `@axe-core/playwright`. Sin librerías de animación.

**Storage**: N/A (contenido estático tipado en `frontend/src/content/`)

**Testing**: Vitest 4 + Testing Library (unit), Playwright 1.65 + axe (E2E contra la exportación estática), Lighthouse manual

**Target Platform**: navegadores evergreen (Chrome/Edge/Firefox/Safari, últimas 2 versiones), escritorio y móvil; alojamiento estático en GitHub Pages bajo `/web-ejemplo-1/`

**Project Type**: sitio web estático (workspace frontend de un monorepo frontend/backend)

**Performance Goals**: LCP < 2,5 s en 4G móvil, CLS ≤ 0,1, INP < 200 ms, unos 60 fps en scroll, Lighthouse ≥ 90 en las 4 categorías

**Constraints**: sin servidor ni servicios de terceros en tiempo de ejecución; portada < 1,5 MB transferidos; funcionamiento sin JS (contenido) y con `prefers-reduced-motion`; rutas válidas bajo una subruta

**Scale/Scope**: 5 plantillas de ruta (unas 12 páginas exportadas), 16 imágenes (incluida `hero-earth-mobile` para la dirección de arte en móvil; el nombre de la marca se escribe en HTML, no en una imagen), unos 15 componentes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio / restricción | Evaluación | Estado |
|---|---|---|
| I. Especificar antes de construir | spec.md con las clarificaciones resueltas (Q1 mailto, Q2 imágenes) | ✅ |
| II. Fronteras frontend/backend | Solo cambia `frontend/`; sin secretos ni decisiones de autorización; el backend no se toca | ✅ |
| III. Probar en la capa propietaria | Unit en `frontend/tests/unit/`, E2E en `frontend/tests/e2e/` | ✅ |
| IV. Seguridad, accesibilidad, rendimiento | HTML semántico, axe en E2E, reduced motion, SC medibles; `mailto` con destinatario fijo y codificado; el servidor estático de pruebas impide path traversal | ✅ |
| V. Diseño más simple | Sin librerías de animación ni de formularios; 2 devDependencies justificadas ([research.md](research.md) R4, R11) | ✅ |
| Stack (TS, npm workspaces, Next.js, Fastify) | Se mantiene | ✅ |
| CI: lint, unit, build, E2E | Se mantiene; el E2E pasa a usar la exportación (más fiel) | ✅ |
| No añadir plataforma de despliegue sin requisito | GitHub Pages es un requisito explícito del usuario | ✅ |
| Configuración por variables de entorno | `NEXT_PUBLIC_BASE_PATH` y `NEXT_PUBLIC_SITE_URL` (no secretas) | ✅ |

**Post-design re-check**: sin violaciones; no se requiere Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/001-space-company-site/
├── spec.md
├── image-prompts.md     # Prompts y medidas de las imágenes que genera el usuario
├── plan.md              # Este archivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/
│   ├── routes.md        # Rutas, metadatos, landmarks, test ids
│   ├── mailto.md        # buildMailtoUrl y comportamiento del formulario
│   └── image-assets.md  # Pipeline y catálogo de imágenes
├── checklists/requirements.md
└── tasks.md             # Fase 2 (/speckit.tasks)
```

### Source Code (repository root)

```text
.github/workflows/
├── ci.yml                       # sin cambios de pasos; el E2E usa la exportación vía playwright.config
└── deploy-pages.yml             # (nuevo) build con basePath → upload-pages-artifact → deploy-pages

frontend/
├── next.config.ts               # (mod) output export, trailingSlash, basePath, images.unoptimized
├── playwright.config.ts         # (mod) webServer = build + serve-static con BASE_PATH de prueba
├── package.json                 # (mod) scripts images/prebuild/predev/preview; devDeps sharp, @axe-core/playwright
├── assets/images/               # (nuevo) PNG originales del usuario
├── scripts/
│   ├── optimize-images.mjs      # (nuevo) sharp → public/images + image-manifest.json + favicons
│   └── serve-static.mjs         # (nuevo) servidor estático de out/ para preview y E2E
├── public/images/               # (generado, .gitignore)
├── src/
│   ├── app/
│   │   ├── layout.tsx           # (mod) lang es, fuentes, metadata base, Header/Footer, RevealObserver
│   │   ├── globals.css          # (mod) tokens, tipografía, utilidades .reveal, scroll-driven CSS
│   │   ├── page.tsx             # (mod) portada
│   │   ├── not-found.tsx        # (nuevo) 404
│   │   ├── trayectoria/page.tsx
│   │   ├── trabaja-con-nosotros/page.tsx
│   │   ├── trabaja-con-nosotros/[slug]/page.tsx
│   │   └── contacto/page.tsx
│   ├── components/
│   │   ├── layout/   site-header.tsx, main-nav.tsx (client), site-footer.tsx, page-banner.tsx
│   │   ├── home/     hero.tsx, starfield.tsx (client), capabilities.tsx, key-figures.tsx, stat-counter.tsx (client)
│   │   ├── timeline/ timeline.tsx, timeline-fallback.tsx (client)
│   │   ├── careers/  job-list.tsx (client), job-detail.tsx
│   │   ├── contact/  contact-form.tsx (client), department-list.tsx
│   │   ├── responsive-image.tsx
│   │   └── reveal-observer.tsx (client)
│   ├── content/      company.ts, milestones.ts, jobs.ts, images.ts, image-manifest.json (generado)
│   └── lib/          mailto.ts, base-path.ts, validation.ts
└── tests/
    ├── unit/  content.test.ts, mailto.test.ts, contact-form.test.tsx, job-list.test.tsx,
    │          responsive-image.test.tsx, stat-counter.test.tsx   (sustituye home-page.test.tsx)
    └── e2e/   navigation.spec.ts, home.spec.ts, timeline.spec.ts, careers.spec.ts,
               contact.spec.ts, responsive.spec.ts, a11y.spec.ts  (sustituye home.spec.ts)

backend/                         # sin cambios
```

**Structure Decision**: se usa la estructura web existente. Todo el trabajo va en `frontend/` más un workflow nuevo de despliegue. `src/components/home-page.tsx` y sus tests actuales se sustituyen por la nueva portada y sus pruebas.

## Implementation Phases (orientativo para /speckit.tasks)

1. **Base**: configuración de export y basePath, layout, tokens CSS, fuentes, cabecera, navegación, pie, 404, `ResponsiveImage` y el pipeline de imágenes, `serve-static` y la configuración de Playwright.
2. **US1 Portada (P1)**: hero (Starfield + Tierra), capacidades, cifras, CTA.
3. **US2 Trayectoria (P2)**: contenido de hitos, línea temporal con CSS scroll-driven y fallback.
4. **US3 Trabaja con nosotros (P3)**: contenido de vacantes, filtro, rutas de detalle y `mailto` de candidatura.
5. **US4 Contacto (P3)**: `buildMailtoUrl`, formulario accesible, departamentos y sedes.
6. **Cierre**: workflow de despliegue, auditoría axe y responsive, Lighthouse según [quickstart.md](quickstart.md) y la batería completa (`lint`, `test`, `build`, `test:e2e`).

## Risks

| Riesgo | Mitigación |
|---|---|
| Las imágenes del usuario tardan o faltan | Sustitutos con el mismo `aspect-ratio`; el build no falla |
| Scroll-driven CSS solo es Baseline desde oct. 2026 | Fallback con `IntersectionObserver` y scroll+rAF; el contenido es visible por defecto |
| `next/font/google` necesita red en el build | Disponible en GitHub Actions; en local se cachea tras el primer build |
| El árbol de npm aparece como «invalid» en `npm ls` | Ejecutar `npm install --legacy-peer-deps` al inicio de la implementación |

## Complexity Tracking

Sin violaciones de la constitución.
