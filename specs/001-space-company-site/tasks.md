---

description: "Task list for Meridian Orbital static website"
---

# Tasks: Web corporativa de empresa de exploración espacial

**Input**: Design documents from `specs/001-space-company-site/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md), [image-prompts.md](image-prompts.md)

**Tests**: INCLUDED. The user explicitly asked for tests and for browser verification before integration, and SC-007 requires automated coverage. Write each story's tests first and confirm they fail before implementing.

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: The user story the task belongs to (US1–US4)
- All paths are relative to the repository root. Branch: `feature-1`. Do not modify `backend/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependencies, static-export configuration and folder layout.

- [X] T001 Run `npm install --legacy-peer-deps` at the repository root and confirm `npm ls --workspaces --depth=0` no longer reports the frontend workspace as invalid (updates `package-lock.json`)
- [X] T002 Add devDependencies `sharp` and `@axe-core/playwright` and the scripts `"images": "node scripts/optimize-images.mjs"`, `"predev": "npm run images"`, `"prebuild": "npm run images"`, `"pretest": "npm run images"` and `"preview": "node scripts/serve-static.mjs"` in frontend/package.json, then reinstall from the root with `--legacy-peer-deps`
- [X] T003 [P] Create frontend/assets/images/.gitkeep and add `public/images/`, `public/favicon-32.png`, `public/apple-touch-icon.png`, `public/icon-512.png` and `out/` to frontend/.gitignore (create the file if it does not exist)
- [X] T004 [P] Configure static export in frontend/next.config.ts with `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, and `basePath` from `process.env.NEXT_PUBLIC_BASE_PATH` (empty string when unset), per Next.js 16 guidance
- [X] T005 [P] Create frontend/.env.example documenting `NEXT_PUBLIC_BASE_PATH=` (empty locally, `/web-ejemplo-1` on Pages) and `NEXT_PUBLIC_SITE_URL=https://zoimback.github.io/web-ejemplo-1`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Layout, design tokens, image pipeline, shared content, the mailto helper and the test harness. Every story depends on these.

**⚠️ CRITICAL**: No user story work starts until this phase is complete.

### Tests for the foundation (write first, confirm they fail)

- [X] T006 [P] Write unit tests for `withBasePath()` in frontend/tests/unit/base-path.test.ts: empty base path, `/web-ejemplo-1` prefix, no double slashes, external and `mailto:` URLs left untouched
- [X] T007 [P] Write unit tests for `buildMailtoUrl()` in frontend/tests/unit/mailto.test.ts covering every rule in contracts/mailto.md: encoding, CR/LF stripped from the subject, `\r\n` line endings in the body, throws for a recipient that is not a `DepartmentContact.email` (data-model.md), no `cc`/`bcc`
- [X] T008 [P] Write unit tests for `ResponsiveImage` in frontend/tests/unit/responsive-image.test.tsx: renders `<picture>` with AVIF and WebP `srcset` built from the manifest `ImageManifestEntry.widths` and `ImageManifestEntry.formats` (data-model.md), sets `width`/`height` from the catalogue, applies the base path, renders the `artDirection` `<source media>`, and renders a `role="img"` placeholder with the same `aspect-ratio` and no `<img>` when the name is missing from the manifest (mock `@/content/image-manifest.json`)
- [X] T009 [P] Write unit tests for the shared company content in frontend/tests/unit/company-content.test.ts: exactly one contact per `DepartmentContact.reason`; every `DepartmentContact.email` uses the `meridian-orbital.example` domain; `DepartmentContact.description` and `Capability.description` are within their length limits; `Site.city` values are Madrid and Toulouse; every `KeyFigure.value` is a non-negative integer; the three `Capability.id` values are present (all fields per data-model.md)
- [ ] T010 [P] Write the E2E spec frontend/tests/e2e/navigation.spec.ts. Cover, using roles and names from contracts/routes.md:
  - each of the 4 pages loads from the header nav with the correct `<title>` and `aria-current="page"`
  - the skip link focuses `main#contenido`
  - at 390 px wide the «Menú» button opens and Escape closes the popover nav
  - reloading `/web-ejemplo-1/trayectoria/` works
  - `/web-ejemplo-1/no-existe/` shows the 404 page with a link home

### Implementation for the foundation

- [X] T011 [P] Implement `withBasePath(path)` and `BASE_PATH` in frontend/src/lib/base-path.ts
- [X] T012 [P] Create the image catalogue in frontend/src/content/images.ts per contracts/image-assets.md: an `ImageName` union of the 16 names, and for each name its final width/height, crop anchor (`south`/`centre`), output widths, loading priority and default `alt` text (copy the alt texts from image-prompts.md)
- [X] T013 Implement frontend/scripts/optimize-images.mjs (ESM, uses `sharp`), following the «Procesado» rules in contracts/image-assets.md:
  - read the catalogue (keep a mirrored plain-JS copy or parse the TS with a simple JSON export so Node can import it without a transpiler)
  - for each `frontend/assets/images/{name}.png`: crop with `fit: cover` and `position` set to the anchor at the final size, then write AVIF (quality 50) and WebP (quality 72) for each width that is ≤ the source width
  - `og-image`: also write JPEG
  - `logo-mark`: convert luminance to alpha when the PNG has no alpha channel, write `logo-mark-64.webp`/`logo-mark-128.webp`, and write `public/favicon-32.png`, `public/apple-touch-icon.png` (180) and `public/icon-512.png`
  - write frontend/src/content/image-manifest.json with entries matching data-model.md `ImageManifestEntry.name`, `ImageManifestEntry.width`, `ImageManifestEntry.height`, `ImageManifestEntry.widths`, `ImageManifestEntry.formats` and `ImageManifestEntry.color` (from `stats().dominant` as `#rrggbb`)
  - skip missing PNGs without failing, log a summary of found and missing images, and skip files whose outputs are newer than their source
- [X] T014 Run `npm run images --workspace @web-template/frontend` with the supplied PNGs present and verify frontend/src/content/image-manifest.json contains 16 entries with the expected dimensions and formats
- [X] T015 [P] Create frontend/src/content/company.ts with the types and data from data-model.md (all fictional, coherent and realistic):
  - company profile: name «Meridian Orbital», founded 2011, Madrid HQ and Toulouse integration center, mission statement
  - `Site.name`, `Site.city`, `Site.address` and `Site.role` for 2 sites
  - `DepartmentContact.reason`, `DepartmentContact.label`, `DepartmentContact.email` and `DepartmentContact.description` for the 4 reasons
  - 4 key figures with `KeyFigure.value`, `KeyFigure.suffix` and `KeyFigure.label`, e.g. 37 satellites in orbit, 24 launches, 410 employees, 96 % mission success
  - 3 capabilities with `Capability.id`, `Capability.title`, `Capability.description` and `Capability.image` (`cap-*` names from T012)
- [X] T016 Implement frontend/src/components/responsive-image.tsx (server component) per contracts/image-assets.md «Reglas del componente», including props `name`, `alt`, `sizes`, `priority`, `className` and `artDirection?: { media: string; name: ImageName }`. Use `loading="lazy"` and `decoding="async"` unless `priority`; with `priority` set `fetchPriority="high"`. While loading, show the manifest `ImageManifestEntry.color` (data-model.md) as the background color
- [ ] T017 Write design tokens and base styles in frontend/src/app/globals.css (research.md R10):
  - custom properties for the palette (`--color-space: #05060a`, graphite, steel, atmosphere blue, amber accent, white), a fluid type scale with `clamp()`, spacing and a max content width
  - dark `color-scheme`, visible `:focus-visible` outlines, a `.skip-link` that is visible on focus and `.visually-hidden`
  - a `.reveal` utility: view-timeline entry animation inside `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (animation-range: entry))`, plus the fallback state `html.js-reveal .reveal:not(.is-visible){opacity:0;translate:0 24px}` (research.md R5/R6)
  - smooth scrolling only under `prefers-reduced-motion: no-preference`
- [X] T018 Implement `buildMailtoUrl()` in frontend/src/lib/mailto.ts per contracts/mailto.md, allowing only recipients from `DepartmentContact.email` (data-model.md) exported by company.ts (depends on T015)
- [ ] T019 [P] Implement frontend/src/components/layout/main-nav.tsx (`'use client'`) per research.md R8:
  - links built with `next/link` to `/`, `/trayectoria/`, `/trabaja-con-nosotros/` and `/contacto/`; `aria-current="page"` from `usePathname()`, also matching the vacancy detail routes
  - an inline list at ≥ 768 px
  - below 768 px, a `<button popovertarget="menu-movil" aria-label="Menú">` and `<nav id="menu-movil" popover>` (spread the attributes to satisfy TS) that closes on link click via `hidePopover()`
- [ ] T020 [P] Implement frontend/src/components/layout/site-header.tsx: a home link containing `<ResponsiveImage name="logo-mark">` at 40 px and the HTML wordmark «MERIDIAN ORBITAL» (Space Grotesk, wide letter-spacing), plus `MainNav`; fixed, translucent `backdrop-filter` over dark content
- [ ] T021 Implement frontend/src/components/layout/site-footer.tsx: logo, short mission line, sites (`Site.*` from company.ts), department emails, nav links, «© 2026 Meridian Orbital S.L. — Empresa ficticia con fines demostrativos»
- [X] T022 [P] Implement frontend/src/components/layout/page-banner.tsx: a full-width banner `ResponsiveImage` with `priority` and `sizes="100vw"`, a dark left-to-right gradient overlay covering the left 45 %, an eyebrow, an `h1` and an intro paragraph over the image; `object-position: 70% center` on narrow screens
- [ ] T023 [P] Implement frontend/src/components/reveal-observer.tsx (`'use client'`, renders null). Only when `CSS.supports('(animation-timeline: view()) and (animation-range: entry)')` is false and reduced motion is not requested:
  - add `js-reveal` to `<html>`
  - observe every `.reveal` with one `IntersectionObserver` (threshold 0.15) and add `.is-visible` once
  - re-scan on pathname change
  - disconnect on unmount
- [ ] T024 Rewrite frontend/src/app/layout.tsx:
  - `<html lang="es">`
  - `next/font/google` Inter (body) and Space Grotesk (headings) with `display: 'swap'` and `latin`/`latin-ext` subsets, exposed as CSS variables
  - `metadata` with `metadataBase` from `NEXT_PUBLIC_SITE_URL`, title template `%s — Meridian Orbital`, a default description, Open Graph using `og-image`, and icons pointing to the favicons from T013 via `withBasePath`
  - body: skip link «Saltar al contenido», `SiteHeader`, `<main id="contenido">`, `SiteFooter`, `RevealObserver`
- [ ] T025 Implement frontend/src/app/not-found.tsx: a short space-themed message «Esta órbita no existe», a link «Volver al inicio», metadata title «Página no encontrada»
- [X] T026 [P] Implement frontend/scripts/serve-static.mjs (research.md R12) with `node:http`:
  - serve `frontend/out` under `process.env.BASE_PATH` (default `/web-ejemplo-1`) on `PORT` (default 4173)
  - map `/` and directories to `index.html`
  - send correct Content-Types (html, js, css, json, svg, png, jpg, webp, avif, woff2, ico, txt)
  - return `out/404.html` with status 404 for unknown paths
  - reject decoded paths resolving outside `out/` (`path.resolve` + prefix check)
  - redirect `/` to the base path
- [X] T027 Update frontend/playwright.config.ts:
  - `baseURL` `http://localhost:4173/web-ejemplo-1/`
  - `webServer.command` that builds with `NEXT_PUBLIC_BASE_PATH=/web-ejemplo-1` (cross-platform: set the env in `webServer.env` and run `npm run build && npm run preview`), url `http://localhost:4173/web-ejemplo-1/`, timeout 180 s
  - projects `desktop` (Desktop Chrome) and `mobile` (Pixel 7)
  - `reducedMotion` left default
- [ ] T028 Delete frontend/src/components/home-page.tsx, frontend/tests/unit/home-page.test.tsx and frontend/tests/e2e/home.spec.ts (replaced by the new home and the specs in US1); make sure frontend/tests/setup.ts still loads jest-dom
- [ ] T029 Run `npm run test:frontend` and `npx playwright test tests/e2e/navigation.spec.ts` from frontend/. T006–T010 must pass, except the page-specific titles in T010, which are expected to fail until US1–US4

**Checkpoint**: The site shell exports statically under the base path, with navigation, 404, the image pipeline and the mailto helper. User stories can start.

---

## Phase 3: User Story 1 - Página principal impactante (Priority: P1) 🎯 MVP

**Goal**: Full-screen hero with an animated starfield on black above a darkened Earth, mission headline and CTAs, then capabilities, animated key figures and a contact CTA (FR-010–FR-012, FR-007).

**Independent Test**: Open `/web-ejemplo-1/` and check:
- the canvas, Earth (or placeholder), h1 and 2 CTAs are visible in the first viewport on desktop and mobile
- with reduced motion the canvas is static and the figures show their final values
- the animation loop stops when the hero leaves the viewport or the tab is hidden

### Tests for User Story 1 ⚠️

- [X] T030 [P] [US1] Write unit tests in frontend/tests/unit/stat-counter.test.tsx: server or initial render shows the final `KeyFigure.value` with its `KeyFigure.suffix` (data-model.md); with `matchMedia('(prefers-reduced-motion: reduce)')` mocked to true, no animation runs; it exposes an accessible label containing the final value and `KeyFigure.label`
- [X] T031 [P] [US1] Write unit tests in frontend/tests/unit/starfield.test.ts for the pure helpers exported from starfield.tsx: deterministic star generation from a seed, a star count scaling with area and capped at 900, and DPR clamped to 2
- [X] T032 [P] [US1] Write the E2E spec frontend/tests/e2e/home.spec.ts. Cover:
  - title is «Meridian Orbital — Acceso al espacio, desde Europa»
  - `data-testid="starfield"` canvas is visible, `aria-hidden="true"` and has non-zero size
  - the h1 and the CTA links «Nuestra trayectoria» and «Únete al equipo» are visible without scrolling at 1440×900 and 390×844 and navigate correctly
  - the capabilities section has 3 cards and key figures has 4 items
  - with `page.emulateMedia({ reducedMotion: 'reduce' })`, two canvas snapshots taken 500 ms apart are identical (`toDataURL`)
  - no console errors

### Implementation for User Story 1

- [X] T033 [P] [US1] Implement frontend/src/components/home/starfield.tsx (`'use client'`) per research.md R2:
  - export pure helpers `createStars(seed, width, height)`, `starCountFor(width, height)` (≈ 1 star per 2 600 px², max 900) and `clampDpr(dpr)` (max 2)
  - render `<canvas data-testid="starfield" aria-hidden="true">` absolutely positioned
  - pre-render 3 depth layers into offscreen canvases (sizes 0.4–1.6 px, opacity 0.35–1, a few faint blue-white and amber-tinted stars)
  - the rAF loop composes the layers with a very slow parallax drift (≤ 4 px/s) and twinkles ~5 % of the stars via sine alpha
  - pause on `document.visibilitychange` and when an `IntersectionObserver` reports the hero offscreen
  - resize with a debounced `ResizeObserver`
  - draw one static frame when `prefers-reduced-motion: reduce`; listen for preference changes
  - clean up everything on unmount
- [X] T034 [P] [US1] Implement frontend/src/components/home/stat-counter.tsx (`'use client'`) per research.md R6: renders the final value (with `Intl.NumberFormat('es-ES')`); on first intersection, and only without reduced motion, animates from 0 with rAF over 1 200 ms ease-out; `tabular-nums`; the visible number is `aria-hidden` while an `.visually-hidden` span holds the final «{value}{suffix} {label}» (uses `KeyFigure.value`, `KeyFigure.suffix` and `KeyFigure.label` from data-model.md)
- [ ] T035 [US1] Implement frontend/src/components/home/hero.tsx:
  - a `<section>` at `min-height: 100svh` on `#000`
  - layers: a CSS radial-gradient fallback, the `Starfield`, then the Earth `ResponsiveImage name="hero-earth"` with `priority`, `artDirection={{ media: '(max-width: 767px), (orientation: portrait)', name: 'hero-earth-mobile' }}` and `alt=""`, anchored at the bottom (`object-fit: cover; object-position: center bottom`, height ≈ 45 % on desktop and 40 % on mobile)
  - a subtle gradient from black at the top of the Earth image so the stars blend in
  - content centered in the upper area: eyebrow «Exploración espacial · Desde 2011», h1 «Acceso al espacio, desde Europa», a mission subtitle, a primary CTA «Nuestra trayectoria» (`/trayectoria/`), a secondary CTA «Únete al equipo» (`/trabaja-con-nosotros/`), and a scroll hint
  - entrance fade/translate of the text via CSS `@starting-style` or a keyframe animation inside `prefers-reduced-motion: no-preference`
- [X] T036 [P] [US1] Implement frontend/src/components/home/capabilities.tsx: section heading «Lo que hacemos» and 3 `.reveal` cards from `Capability.*` in company.ts (data-model.md), each with a lazy `ResponsiveImage` (`sizes="(min-width: 1024px) 33vw, 100vw"`), title and description; a staggered reveal via `animation-delay` per card
- [X] T037 [P] [US1] Implement frontend/src/components/home/key-figures.tsx: section heading «En cifras», a 4-item `<dl>` grid using `StatCounter` for each `KeyFigure` (data-model.md), separated by thin steel rules
- [X] T038 [US1] Rewrite frontend/src/app/page.tsx: page `metadata` (title absolute «Meridian Orbital — Acceso al espacio, desde Europa», description); compose `Hero`, `Capabilities`, `KeyFigures`, a mission statement block, and a closing CTA band «¿Hablamos?» linking to `/contacto/`
- [ ] T039 [US1] Run `npm run test:frontend` and `npx playwright test tests/e2e/home.spec.ts tests/e2e/navigation.spec.ts` from frontend/ and fix failures; then visually check `/web-ejemplo-1/` at 1440×900 and 390×844 using `npx playwright cli` screenshots

**Checkpoint**: US1 works on its own and is the MVP.

---

## Phase 4: User Story 2 - Trayectoria con línea temporal guiada por scroll (Priority: P2)

**Goal**: A vertical timeline whose progress line follows scroll and whose ≥ 10 milestones reveal in order, degrading gracefully (FR-013–FR-015, FR-007).

**Independent Test**: Open `/web-ejemplo-1/trayectoria/`, scroll down: the progress line grows and the milestones appear. Scroll up: the line shrinks. With reduced motion or no JS, all milestones are visible.

### Tests for User Story 2 ⚠️

- [X] T040 [P] [US2] Write unit tests in frontend/tests/unit/milestones.test.ts:
  - ≥ 10 items, sorted ascending by `Milestone.year` then `Milestone.month`, first item has `Milestone.category` `fundacion` and year 2011
  - every `Milestone.year` is within 2011–2026 and every `Milestone.month` within 1–12
  - unique kebab-case `Milestone.id`
  - `Milestone.title` and `Milestone.description` lengths within limits
  - every `Milestone.image` is an `ImageName` from the catalogue
  - (all per data-model.md)
- [X] T041 [P] [US2] Write the E2E spec frontend/tests/e2e/timeline.spec.ts. Cover:
  - title «Trayectoria — Meridian Orbital»
  - an ordered list with ≥ 10 `data-testid="milestone"` items in ascending year order
  - the `data-testid="timeline-progress"` element's bounding-box/computed transform scale increases after `mouse.wheel` scrolling to the middle, increases further at the end, and decreases after scrolling back up
  - after scrolling to the bottom, every milestone has computed opacity 1
  - with `reducedMotion: 'reduce'`, all milestones have opacity 1 without scrolling
  - with `javaScriptEnabled: false` (new context), all milestone titles are visible

### Implementation for User Story 2

- [X] T042 [P] [US2] Create frontend/src/content/milestones.ts with ≥ 12 realistic fictional milestones meeting every constraint on `Milestone.id`, `Milestone.year`, `Milestone.month`, `Milestone.title`, `Milestone.description`, `Milestone.category` and `Milestone.image` (data-model.md). Attach the 6 `hito-*` images to their years. Suggested sequence:
  - 2011 fundación en Madrid
  - 2012 ronda semilla
  - 2014 primer encendido del motor Vega-M en banco
  - 2016 centro de integración en Toulouse
  - 2017 primer satélite propio en vuelo compartido
  - 2018 contrato con agencia europea
  - 2019 primer lanzamiento orbital de Altair
  - 2020 Serie B
  - 2021 Kestrel-1 operativo
  - 2022 primera recuperación de la primera etapa
  - 2023 primer servicio Hermes en órbita
  - 2024 base de lanzamiento propia
  - 2025 constelación de 8 Kestrel
  - 2026 37 satélites y 24 lanzamientos
- [X] T043 [US2] Implement frontend/src/components/timeline/timeline.tsx (server) and frontend/src/components/timeline/timeline.module.css per research.md R5:
  - an `<ol>` with `view-timeline: --timeline block`
  - a central vertical rail (left-aligned on mobile) with a static track and a `data-testid="timeline-progress"` fill using `transform-origin: top`
  - scroll-driven `scaleY(0→1)` via `animation: grow auto linear both; animation-timeline: --timeline; animation-range: entry 50% exit 50%` (declare timeline/range after the shorthand)
  - each `<li data-testid="milestone">` alternates sides on desktop and holds a year badge (`<time dateTime>`), a category label, an `h2`/`h3` title, a description and an optional lazy `ResponsiveImage` (`sizes="(min-width: 1024px) 40vw, 90vw"`)
  - milestones animate opacity/translate with `animation-timeline: view(); animation-range: entry 10% cover 35%`
  - a node dot that lights up (amber) via the same view timeline
  - wrap all animation in `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (animation-range: entry))`; content stays fully visible by default
- [X] T044 [US2] Implement frontend/src/components/timeline/timeline-fallback.tsx (`'use client'`, renders null), active only when scroll-driven animations are unsupported and motion is allowed:
  - add `.is-fallback` to the list
  - a passive scroll listener throttled with rAF computes the list's progress relative to the viewport center and sets `--progress` (0–1) on the fill, which the CSS module uses via `transform: scaleY(var(--progress))` under `.is-fallback`
  - milestones reveal through the global `.reveal`/`RevealObserver` mechanism (add the `reveal` class to each `<li>`)
  - clean up on unmount
- [X] T045 [US2] Implement frontend/src/app/trayectoria/page.tsx: metadata (title «Trayectoria», description); a `PageBanner` with `banner-trayectoria`, eyebrow «2011 — 2026», h1 «Nuestra trayectoria» and intro; then `Timeline` with `TimelineFallback`, and a closing CTA to `/trabaja-con-nosotros/`
- [ ] T046 [US2] Run `npm run test:frontend` and `npx playwright test tests/e2e/timeline.spec.ts` from frontend/, fix failures, and record a short scroll video/screenshots with `npx playwright cli` at desktop and mobile to visually confirm smoothness

**Checkpoint**: US1 and US2 work independently.

---

## Phase 5: User Story 3 - Trabaja con nosotros (Priority: P3)

**Goal**: Culture, values and benefits, ≥ 6 vacancies filterable by area, static detail pages with a mailto application link (FR-016–FR-018).

**Independent Test**: Open `/web-ejemplo-1/trabaja-con-nosotros/`, filter by «Software», check the count and that the list changes, open a vacancy, and check the detail and the `mailto:` link.

### Tests for User Story 3 ⚠️

- [X] T047 [P] [US3] Write unit tests in frontend/tests/unit/jobs.test.ts:
  - ≥ 6 items; every `JobOpening.area` value is represented
  - unique kebab-case `JobOpening.slug`; unique `JobOpening.reference` matching `MO-AAAA-NNN`
  - every `JobOpening.location` is a `Site.city` or «Remoto (UE)»
  - `JobOpening.employment` within its list
  - `JobOpening.title` and `JobOpening.summary` length limits
  - `JobOpening.responsibilities` and `JobOpening.requirements` have 3–8 items each
  - (all per data-model.md)
- [ ] T048 [P] [US3] Write unit tests in frontend/tests/unit/job-list.test.tsx: renders all jobs and «N vacantes» by default; clicking an area button sets `aria-pressed="true"`, shows only that `JobOpening.area` (data-model.md) and updates the live count; selecting an area with zero results (use a fixture) shows the empty state and «Ver todas» restores the full list
- [X] T049 [P] [US3] Write the E2E spec frontend/tests/e2e/careers.spec.ts. Cover:
  - title «Trabaja con nosotros — Meridian Orbital»
  - culture/benefits sections visible
  - ≥ 6 `data-testid="job-card"`
  - the «Software» filter reduces the cards, and every remaining card shows «Software»
  - clicking a card's link opens `/trabaja-con-nosotros/{slug}/` with an h1 equal to the job title, «Responsabilidades» and «Requisitos» lists, and a «Enviar candidatura» link whose `href` starts with `mailto:` and contains the URL-encoded reference
  - directly loading a detail URL works
  - with JS disabled, all cards are listed

### Implementation for User Story 3

- [X] T050 [P] [US3] Create frontend/src/content/jobs.ts with ≥ 8 realistic fictional vacancies satisfying all constraints on `JobOpening.slug`, `JobOpening.reference`, `JobOpening.title`, `JobOpening.area`, `JobOpening.location`, `JobOpening.employment`, `JobOpening.summary`, `JobOpening.responsibilities` and `JobOpening.requirements` (data-model.md). Examples:
  - Ingeniero/a de propulsión (Madrid)
  - Ingeniero/a GNC (Toulouse)
  - Técnico/a de integración AIT (Toulouse)
  - Operador/a de misión (Madrid)
  - Ingeniero/a de software de vuelo (Remoto (UE))
  - Desarrollador/a de segmento terreno (Madrid)
  - Key Account Manager institucional (Madrid)
  - Prácticas en análisis de misión (Toulouse)

  Also export `jobAreaLabels` and the culture/benefits copy.
- [X] T051 [US3] Implement frontend/src/components/careers/job-list.tsx (`'use client'`) per research.md R9:
  - a `role="group"` labelled «Filtrar por área» with toggle buttons «Todas» plus one per `JobOpening.area` (data-model.md), using `aria-pressed`
  - an `aria-live="polite"` count «N vacantes»
  - a list of `data-testid="job-card"` articles (title, area, location, employment, summary, link «Ver vacante» to `/trabaja-con-nosotros/{slug}/`)
  - an empty state with a «Ver todas» button
  - `.reveal` on the cards
- [X] T052 [P] [US3] Implement frontend/src/components/careers/job-detail.tsx (server):
  - breadcrumb back to the list; h1 title; meta row (area, location, employment, reference); summary; «Responsabilidades» and «Requisitos» lists
  - primary link «Enviar candidatura» with `href=buildMailtoUrl({ to: talento email, subject: 'Candidatura {reference} — {title}', body: template })` per contracts/mailto.md
  - a note that the site does not store data
- [X] T053 [US3] Implement frontend/src/app/trabaja-con-nosotros/page.tsx: metadata; `PageBanner` with `banner-trabaja` and h1 «Trabaja con nosotros»; sections «Por qué Meridian» (3–4 values), «Beneficios» (6 benefits in a grid) and «Vacantes abiertas» with `JobList`; `.reveal` on the sections
- [X] T054 [US3] Implement frontend/src/app/trabaja-con-nosotros/[slug]/page.tsx: `generateStaticParams` from jobs.ts, `export const dynamicParams = false`, `generateMetadata` (title = `JobOpening.title`, description = `JobOpening.summary`, data-model.md), calls `notFound()` for an unknown slug, renders `JobDetail`. Use the Next 16 async `params` signature; check `node_modules/next/dist/docs/` for the installed version
- [X] T055 [US3] Run `npm run test:frontend` and `npx playwright test tests/e2e/careers.spec.ts` from frontend/ and fix failures

**Checkpoint**: US1–US3 work independently.

---

## Phase 6: User Story 4 - Contacto (Priority: P3)

**Goal**: Department contacts, site addresses, and an accessible form validated in the browser that opens a prefilled `mailto:`; no data is stored or transmitted (FR-019–FR-022).

**Independent Test**: Open `/web-ejemplo-1/contacto/`:
- submit empty: per-field errors, focus on the first field
- submit an invalid email: the email error appears
- submit valid data: navigation to the expected `mailto:` URL and the status message with the fallback address

### Tests for User Story 4 ⚠️

- [X] T056 [P] [US4] Write unit tests in frontend/tests/unit/validation.test.ts for `validateContact()`:
  - `ContactFormValues.name` is required and 2–100 characters after trim
  - `ContactFormValues.email` is required and in valid format
  - `ContactFormValues.reason` is required, and `""` is invalid
  - `ContactFormValues.message` is required and 20–2000 characters
  - returns Spanish messages per field
  - (all per data-model.md)
- [X] T057 [P] [US4] Write unit tests in frontend/tests/unit/contact-form.test.tsx (stub `window.location` assignment):
  - labels are associated with their fields; the privacy notice is present
  - submitting empty shows 4 errors, sets `aria-invalid="true"`, adds each error id to `aria-describedby` only while invalid, and focuses the name field
  - correcting a field removes its error
  - a valid submit calls the navigation with `buildMailtoUrl` output for the chosen `DepartmentContact.reason` (data-model.md) and shows the `role="status"` message with the department email
- [ ] T058 [P] [US4] Write the E2E spec frontend/tests/e2e/contact.spec.ts. Cover:
  - title «Contacto — Meridian Orbital»
  - 4 department contacts and 2 sites visible
  - empty submit shows errors and keeps the URL unchanged
  - `a@b` shows the email error
  - with valid data, intercept the navigation (`page.on('request')` or override `window.location` via `addInitScript`) and assert the `mailto:` recipient is the «Prensa» email, and the subject and body contain the encoded name and message
  - the status message is visible

### Implementation for User Story 4

- [X] T059 [P] [US4] Implement `validateContact(values)` in frontend/src/lib/validation.ts per data-model.md `ContactFormValues.name`, `ContactFormValues.email`, `ContactFormValues.reason` and `ContactFormValues.message`, returning `Partial<Record<field, string>>` with Spanish messages that say how to fix each error (e.g. «Introduce un email con el formato nombre@dominio.com.»)
- [X] T060 [US4] Implement frontend/src/components/contact/contact-form.tsx (`'use client'`) per research.md R7, contracts/mailto.md and data-model.md `ContactFormValues.*`:
  - `<form noValidate>` with native attributes (`required`, `type="email"`, `autocomplete="name"`/`"email"`, `minLength`/`maxLength`), and a `<select>` whose first option is `""` «Selecciona un motivo» plus the 4 `DepartmentContact.reason` options
  - hints above the inputs, and a live character counter for the message
  - error text with an «Error:» prefix, shown on submit and after blur (`:user-invalid` styling plus a React state mirror)
  - `aria-invalid` and `aria-describedby` managed as in the contract; focus the first invalid field
  - on a valid submit, set `window.location.href` to the URL from `buildMailtoUrl` and show the `role="status"` handoff message
  - no-JS fallback: `action` set to the general mailto, `method="post"`, `encType="text/plain"`
  - the privacy notice from contracts/mailto.md
- [X] T061 [P] [US4] Implement frontend/src/components/contact/department-list.tsx: cards for each `DepartmentContact` (`DepartmentContact.label`, `DepartmentContact.email` as a `mailto:` link, `DepartmentContact.description`) and an `<address>` per `Site` (`Site.name`, `Site.city`, `Site.address`, `Site.role`) (data-model.md)
- [X] T062 [US4] Implement frontend/src/app/contacto/page.tsx: metadata; `PageBanner` with `banner-contacto` and h1 «Contacto»; a two-column layout on desktop (form on the left, departments and sites on the right), stacked on mobile
- [X] T063 [US4] Run `npm run test:frontend` and `npx playwright test tests/e2e/contact.spec.ts` from frontend/ and fix failures

**Checkpoint**: All four stories are functional and independently tested.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T064 [P] Write the E2E spec frontend/tests/e2e/responsive.spec.ts: for each of the 4 pages, a 404 page and one vacancy detail at widths 320, 390, 768, 1440 and 2560, assert `document.documentElement.scrollWidth <= innerWidth` and that the header and h1 are visible
- [X] T065 [P] Write the E2E spec frontend/tests/e2e/a11y.spec.ts using `@axe-core/playwright` on the 4 pages, one vacancy and the 404: no `serious` or `critical` violations; exactly one h1 per page; every `<img>` has an `alt` attribute
- [X] T066 [P] Create .github/workflows/deploy-pages.yml:
  - trigger on push to `main` and `workflow_dispatch`
  - permissions `contents: read`, `pages: write`, `id-token: write`; concurrency group `pages`
  - build job: checkout, setup-node 24 with npm cache, `npm ci --legacy-peer-deps`, `actions/configure-pages`, build the frontend with `NEXT_PUBLIC_BASE_PATH=/web-ejemplo-1` and `NEXT_PUBLIC_SITE_URL=https://zoimback.github.io/web-ejemplo-1`, `actions/upload-pages-artifact` with path `frontend/out`
  - deploy job: `actions/deploy-pages`
  - pin all actions to major versions
- [ ] T067 [P] Verify .github/workflows/ci.yml still passes with the new E2E web server (the Playwright webServer builds the export). Add `env: NEXT_PUBLIC_SITE_URL: https://zoimback.github.io/web-ejemplo-1` to the E2E step if metadata needs it; keep the existing lint/test/build/e2e steps
- [X] T068 [P] Update README.md with a short section: what the site is, how to add images (link to specs/001-space-company-site/image-prompts.md and the folder `frontend/assets/images/`), local dev, preview with base path, and deployment requirement (Settings → Pages → Source «GitHub Actions»)
- [ ] T069 Once the user delivers the PNGs in frontend/assets/images/: run `npm run images --workspace @web-template/frontend`, confirm frontend/src/content/image-manifest.json lists all 16 names with correct dimensions, and visually check every page for crop/composition issues (hero Earth anchored at the bottom with stars visible above it, banner text legible over the left 45 %)
- [ ] T070 Run the full validation from the repository root: `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e`; fix any failure. Do not report a pass that was not observed
- [ ] T071 Execute quickstart.md sections 3–4: manual checks table (reload subroute, 404, reduced motion, JS disabled, 320/2560 px, paused animation in background tab), and Lighthouse mobile on the 4 pages; record LCP, CLS, INP/TBT, transfer size of the home and the 4 category scores in specs/001-space-company-site/quickstart.md under a new «Resultados» heading, and fix regressions against SC-001–SC-005
- [ ] T072 Commit the work on `feature-1` with descriptive messages (no push or merge without user confirmation)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)** has no dependencies.
- **Foundational (Phase 2)** depends on Setup and blocks every story.
- **US1 (Phase 3, P1)** depends on Foundational; this is the MVP.
- **US2 (Phase 4, P2)**, **US3 (Phase 5, P3)** and **US4 (Phase 6, P3)** each depend only on Foundational and can run in parallel with US1 or with each other.
- **Polish (Phase 7)** depends on all stories. T069 also depends on the user delivering the images, and it can run at any point after T013.

```mermaid
graph LR
  P1[Setup] --> P2[Foundational]
  P2 --> US1[US1 Portada · MVP]
  P2 --> US2[US2 Trayectoria]
  P2 --> US3[US3 Trabaja con nosotros]
  P2 --> US4[US4 Contacto]
  US1 --> POL[Polish]
  US2 --> POL
  US3 --> POL
  US4 --> POL
  IMG[(PNG del usuario)] -.-> T069
```

### Within Each Story

- Write the tests first and confirm they fail.
- Then content/data, then components, then the page route, then the verification run.

### Key Task Dependencies

- T013 depends on T012. T014 depends on T013. T016 depends on T011, T012 and T014.
- T018 depends on T015. T021 depends on T015. T024 depends on T017 and T019–T023. T027 depends on T026 and T004.
- T035 depends on T033 and T016. T038 depends on T035–T037.
- T043 depends on T042. T045 depends on T043, T044 and T022.
- T052 depends on T018 and T050. T054 depends on T052.
- T060 depends on T059 and T018. T062 depends on T060, T061 and T022.

---

## Parallel Execution Examples

**Foundational**: T006, T007, T008, T009 and T010 (tests) together; then T011, T012, T015, T017, T019, T020, T022, T023 and T026 together; then T018 and T021 (after T015).

**US1**: T030, T031 and T032 together; then T033, T034, T036 and T037 together; then T035 → T038.

**US2**: T040 and T041 together, alongside T042; then T043 → T044 → T045.

**US3**: T047, T048 and T049 together, alongside T050; then T051 and T052 in parallel; then T053 and T054.

**US4**: T056, T057 and T058 together, alongside T059 and T061; then T060 → T062.

**Across stories**: after Phase 2, US2, US3 and US4 can be developed in parallel with US1 by different agents, because they touch disjoint files. The only shared file is globals.css, which stories should not edit; they use CSS modules or component-scoped styles instead.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 (Setup), then Phase 2 (Foundational).
2. Phase 3 (US1): the spectacular home page with placeholders if the images are not ready yet.
3. **Stop and validate**: T039, then a manual Lighthouse run on the home page.
4. Optional early deploy: T066 can be pulled forward to publish the MVP.

### Incremental Delivery

1. US1, then US2 (the second visual highlight), then US3, then US4, then Polish.
2. Each story ends with its own verification task (T039, T046, T055, T063) before moving on.
3. T069 is executed as soon as the images arrive; no code change should be needed beyond regenerating the manifest.

### Notes

- Data-model constraints are cited, not duplicated; data-model.md is canonical.
- Do not add animation, form or UI libraries; the plan relies on native CSS, the Popover API and small client components.
- Do not touch `backend/`.
