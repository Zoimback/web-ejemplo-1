# Research: Web corporativa Meridian Orbital

Fuentes: documentación local de Next.js 16.4 (`node_modules/next/dist/docs/01-app/02-guides/static-exports.md`) y guías de Modern Web Guidance (`scroll-progress-indicator`, `scroll-entry-exit-effects`, `validate-input-after-interaction`, `accessible-error-announcement`, `optimize-image-priority`).

## R1. Alojamiento estático en GitHub Pages

- **Decision**: Next.js App Router con `output: 'export'`, `trailingSlash: true`, `basePath`/`assetPrefix` tomados de la variable `NEXT_PUBLIC_BASE_PATH` (vacía en local, `/web-ejemplo-1` en Pages) e `images.unoptimized: true`. Despliegue con un workflow propio (`actions/upload-pages-artifact` + `actions/deploy-pages`) que publica `frontend/out` al hacer push a `main`.
- **Rationale**: mantiene el stack que exige la constitución, genera un HTML por ruta (menos JS) y `trailingSlash` produce `ruta/index.html`, que Pages sirve sin reescrituras. `app/not-found.tsx` genera `404.html`, que Pages usa automáticamente.
- **Alternatives considered**: Astro o HTML plano (más ligeros, pero cambian el stack sin necesidad); rama `gh-pages` con `peaceiris/actions-gh-pages` (obsoleto frente al despliegue oficial por Actions); `next/image` con loader externo (introduce un servicio de terceros).

## R2. Cielo estrellado de la portada

- **Decision**: un único `<canvas>` en un Client Component. Las estrellas se generan con una semilla fija y se dibujan en 3 capas pre-renderizadas en canvas fuera de pantalla. Cada frame solo compone las capas con una deriva lenta y hace titilar un subconjunto pequeño (≈ 5 %). La densidad depende del área de la pantalla (máx. ≈ 900 estrellas) y el `devicePixelRatio` se limita a 2. El bucle `requestAnimationFrame` se pausa con `visibilitychange` y cuando el hero sale de pantalla (`IntersectionObserver`). Con `prefers-reduced-motion: reduce` se dibuja un único frame estático. Sin JS, el hero muestra un fondo negro con un degradado radial CSS.
- **Rationale**: coste por frame casi constante y sin trabajo en el hilo principal fuera de pantalla. No añade dependencias (sin three.js: el ahorro es de unos 150 kB de JS). El canvas es `aria-hidden` y no compite con el LCP.
- **Alternatives considered**: WebGL/three.js (demasiado peso para estrellas 2D); estrellas con `box-shadow` en CSS (miles de sombras repintan de forma costosa y no se pueden pausar); un vídeo de fondo (varios MB, incompatible con SC-005).

## R3. Tierra oscurecida y LCP

- **Decision**: `hero-earth` se sirve con `<picture>` (AVIF → WebP → JPEG) y `srcset` a 960/1600/2560/3840 px, `fetchpriority="high"`, sin `loading="lazy"` y con `width`/`height` explícitos. Todas las demás imágenes usan `loading="lazy"` y `decoding="async"`. El titular de texto es renderizado en servidor para que sea el candidato a LCP, o la Tierra si el texto es menor.
- **Rationale**: es lo que recomienda la guía `optimize-image-priority`. Las dimensiones explícitas evitan CLS (SC-002).
- **Alternatives considered**: imagen como `background-image` en CSS (el navegador la descubre tarde, peor LCP); precarga con `<link rel=preload>` (redundante con `fetchpriority` en el propio `<img>`).

## R4. Pipeline de imágenes generadas por IA

- **Decision**: los PNG originales van en `frontend/assets/images/` (fuera de `public`). El script `frontend/scripts/optimize-images.mjs`, que usa `sharp` (ya presente como dependencia de Next y que se declarará como devDependency explícita), se ejecuta en `prebuild` y `predev`. Genera AVIF y WebP en varios anchos dentro de `frontend/public/images/` (ignorado por git), los favicons a partir de `logo-mark`, y un manifiesto `src/content/image-manifest.json` con los nombres disponibles, sus dimensiones y un color dominante. El componente `ResponsiveImage` consulta el manifiesto: si la imagen no existe, pinta un sustituto neutro con el mismo `aspect-ratio` (FR-006).
- **Rationale**: los PNG de varios MB no llegan al sitio publicado. Funciona sin las imágenes y no provoca CLS cuando se añaden.
- **Alternatives considered**: comprimir manualmente (propenso a errores); `next-image-export-optimizer` (dependencia extra que hace lo mismo que 60 líneas de script).

## R5. Línea temporal guiada por scroll

- **Decision**: CSS nativo de scroll-driven animations. La lista de hitos declara `view-timeline: --timeline block` y la línea de progreso anima `transform: scaleY(0→1)` con `animation-timeline: --timeline` y `animation-range: entry 50% exit 50%` (aprox. centro del viewport). Cada hito usa `animation-timeline: view()` con `animation-range: entry 10% cover 35%` para opacidad y desplazamiento. Todo va dentro de `@media (prefers-reduced-motion: no-preference)` y `@supports ((animation-timeline: view()) and (animation-range: entry))`. Como la funcionalidad es Baseline solo desde 2026-10-27, se añade un fallback ligero en JS: un `IntersectionObserver` añade `.is-visible` a cada hito y un listener de scroll pasivo, limitado con `requestAnimationFrame`, actualiza la variable `--progress` de la línea. El fallback solo se activa si falta el soporte y no hay movimiento reducido.
- **Rationale**: lo nativo se ejecuta en el compositor (60 fps, SC-003) y el fallback cubre los navegadores que aún no lo soportan. El contenido es visible por defecto: los hitos solo se ocultan dentro de la animación o cuando el JS de fallback ha marcado `html.js-reveal`, así que sin JS todo se ve (caso límite de la spec).
- **Alternatives considered**: GSAP ScrollTrigger (unos 45 kB y licencia comercial); Framer Motion (unos 50 kB y anima en el hilo principal); el polyfill `scroll-timeline` (la guía lo desaconseja).

## R6. Revelados y cifras en la portada

- **Decision**: la misma técnica `view()` con fallback `IntersectionObserver`, compartida mediante una utilidad CSS `.reveal` y un único observer global (`RevealObserver`) montado en el layout. El componente `StatCounter` renderiza en servidor el valor final y en cliente lo anima de 0 al valor con `requestAnimationFrame` durante unos 1,2 s, solo la primera vez que entra en pantalla y solo si no hay movimiento reducido. Usa `font-variant-numeric: tabular-nums` para evitar saltos de ancho.
- **Rationale**: sin JS o con movimiento reducido se muestra el valor correcto, sin CLS.
- **Alternatives considered**: librerías de conteo (innecesarias).

## R7. Formulario de contacto por `mailto:`

- **Decision**: formulario nativo con `required`, `type="email"`, `minlength="20"`, `maxlength="2000"` y un `<select>` con un primer valor vacío. Los errores se estilan con `:user-invalid`. En el envío, `noValidate` y `checkValidity()` para mostrar mensajes propios en español, `aria-invalid` sincronizado y el id del error añadido a `aria-describedby` solo mientras el campo es inválido; el foco va al primer campo inválido. Con datos válidos, una función pura `buildMailtoUrl()` construye `mailto:` con destinatario según el motivo, asunto y cuerpo codificados con `encodeURIComponent` (y CR/LF eliminados del asunto). Se navega con `window.location.href` y se muestra un mensaje `role="status"` con la dirección como alternativa. Las candidaturas usan enlaces `mailto:` generados con la misma función. Sin JS, el formulario cae a `action="mailto:…" method="post" enctype="text/plain"`.
- **Rationale**: cumple FR-020 a FR-022 sin terceros ni almacenamiento, y sigue las guías de validación tras interacción y de anuncio accesible de errores.
- **Alternatives considered**: Formspree (descartado por el usuario); React Hook Form o Zod (dependencias innecesarias para 4 campos).

## R8. Navegación móvil

- **Decision**: Popover API (`<button popovertarget>` y un `<nav popover>`) para el menú plegable, con cierre al pulsar fuera y con Escape de forma nativa. En escritorio la navegación es visible en línea. La página activa se marca con `aria-current="page"` usando `usePathname()` en un Client Component mínimo.
- **Rationale**: es una API Baseline que no necesita JS propio para abrir y cerrar y que gestiona el foco y Escape. Los atributos se pasan tal cual en JSX siguiendo la guía.
- **Alternatives considered**: `<details>` (no cierra al pulsar fuera); estado en React (más código y gestión manual del foco).

## R9. Vacantes: filtro y detalle

- **Decision**: rutas estáticas `/trabaja-con-nosotros/[slug]/` con `generateStaticParams` para el detalle (URL compartible y funciona sin JS). El filtro es un Client Component con un grupo de botones conmutables (`aria-pressed`) que filtra en memoria, anuncia «N vacantes» en una región `aria-live="polite"` y muestra un estado vacío con el botón «Ver todas». Sin JS se listan todas.
- **Rationale**: es lo más simple, accesible y útil para SEO.
- **Alternatives considered**: `<dialog>` para el detalle (sin URL propia); filtro en la query string (exige `useSearchParams` con Suspense en una exportación estática; complejidad no requerida).

## R10. Tipografía y diseño

- **Decision**: `next/font/google`, que autoaloja las fuentes en el build: «Inter» para el texto y «Space Grotesk» para los titulares, con `display: swap` y solo los subconjuntos `latin` y `latin-ext`. La paleta se define con custom properties: negro `#05060a`, grafito, gris acero y un único acento ámbar pálido para las llamadas a la acción. La escala tipográfica es fluida con `clamp()`.
- **Rationale**: un aspecto serio sin peticiones a terceros en tiempo de ejecución.
- **Alternatives considered**: una fuente variable propia (requiere licencia y un archivo extra).

## R11. Pruebas

- **Decision**:
  - **Unit (Vitest + Testing Library, `frontend/tests/unit/`)**: `buildMailtoUrl`, la validación del formulario, el filtro de vacantes, la integridad del contenido (≥ 10 hitos ordenados entre 2011 y 2026, ≥ 6 vacantes, slugs únicos), el fallback de `ResponsiveImage` y el valor final de `StatCounter`.
  - **E2E (Playwright, `frontend/tests/e2e/`)** contra la exportación estática servida bajo un `basePath` de prueba: navegación entre las 4 páginas, menú móvil, 404, reduced motion, que la línea temporal crece al hacer scroll y se revelan los hitos, el filtro de vacantes, la validación y el `mailto` generado (interceptando la navegación), la ausencia de scroll horizontal a 320 px y 2560 px, y una auditoría axe sin violaciones serias o críticas.
  - **Rendimiento (manual, documentado en quickstart)**: Lighthouse móvil sobre la exportación servida.
- **Rationale**: cada comportamiento se prueba en la capa que lo posee (constitución III). Probar la exportación con `basePath` detecta rutas rotas propias de Pages.
- **Alternatives considered**: Lighthouse CI en el pipeline (añade infraestructura; queda como mejora futura).
- **Nuevas devDependencies**: `@axe-core/playwright` (verifica el requisito de accesibilidad IV) y `sharp` (declarado de forma explícita; ya está instalado como dependencia de Next).

## R12. Servidor para la exportación en E2E

- **Decision**: el script `frontend/scripts/serve-static.mjs` (con `node:http`, unas 40 líneas) sirve `out/` bajo `BASE_PATH`, resuelve `index.html` y `404.html` y rechaza rutas fuera de `out/` mediante `path.resolve` y una comprobación de prefijo. Playwright lo usa como `webServer` tras `next build`.
- **Rationale**: `next start` no funciona con `output: 'export'` y así se evita añadir `serve` u otro paquete.
- **Alternatives considered**: `npx serve` (dependencia descargada en tiempo de ejecución, no soporta `basePath` sin configuración); probar contra `next dev` (no detecta problemas de la exportación).
