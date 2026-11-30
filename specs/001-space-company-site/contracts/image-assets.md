# Contract: Recursos de imagen

## Entrada (la proporciona el usuario)

Los PNG van en `frontend/assets/images/{name}.png`, con los nombres, medidas y relaciones de aspecto de [../image-prompts.md](../image-prompts.md). Se versionan en git.

## Salida (generada por `npm run images`)

| Ruta | Contenido | Git |
|---|---|---|
| `frontend/public/images/{name}-{w}.avif` | AVIF, calidad ≈ 50 | ignorado |
| `frontend/public/images/{name}-{w}.webp` | WebP, calidad ≈ 72 | ignorado |
| `frontend/public/images/og-image.jpg` | JPEG 1200×630, calidad 82 | ignorado |
| `frontend/public/images/logo-mark-{64,128}.webp` | Logo de la cabecera y el pie | ignorado |
| `frontend/public/favicon-32.png`, `apple-touch-icon.png` (180), `icon-512.png` | Favicons | ignorado |
| `frontend/src/content/image-manifest.json` | Manifiesto (ver [../data-model.md](../data-model.md) `ImageManifestEntry`) | **versionado** (se regenera en cada build) |

## Procesado

1. Para cada entrada del catálogo con un PNG presente: recorte `fit: cover` a la **medida final** usando el **anclaje** del catálogo (`south` o `centre`). Si el original es más pequeño que la medida final, se escala hasta ella.
2. Se generan solo los anchos del catálogo que no superan el ancho real del original; siempre al menos el menor.
3. `logo-mark`: si el PNG no tiene alfa, se convierte la luminancia en alfa (el blanco queda opaco y el negro transparente). Después se generan los favicons.
4. Se calcula el color dominante (`sharp().stats().dominant`) para el sustituto que se ve mientras carga.
5. Si un PNG falta, se omite sin error y no aparece en el manifiesto.

## Catálogo (`ImageName`)

| Nombre | Medida final | Anclaje | Anchos generados | Carga | `alt` |
|---|---|---|---|---|---|
| `logo-mark` | 1024×1024 | centre | 64, 128 + favicons | eager | «Meridian Orbital» |
| `og-image` | 1200×630 | centre | 1200 (JPEG + WebP) | — | — |
| `hero-earth` | 3840×1400 | south | 960, 1600, 2560, 3840 | eager, `fetchpriority="high"` | `""` |
| `hero-earth-mobile` | 1200×1800 | south | 600, 900, 1200 | eager, `fetchpriority="high"` (`media="(max-width: 767px), (orientation: portrait)"`) | `""` |
| `cap-launchers`, `cap-satellites`, `cap-orbital-services` | 1600×1200 | centre | 480, 800, 1200, 1600 | lazy | ver image-prompts |
| `banner-trayectoria`, `banner-trabaja`, `banner-contacto` | 2400×900 | centre | 800, 1600, 2400 | eager (LCP de su página) | ver image-prompts |
| `hito-2011-fundacion`, `hito-2014-motor`, `hito-2017-primer-satelite`, `hito-2019-primer-lanzamiento`, `hito-2022-reutilizacion`, `hito-2025-constelacion` | 1200×800 | centre | 480, 800, 1200 | lazy | ver image-prompts |

## Reglas del componente `ResponsiveImage`

- Renderiza `<picture>` con `<source type="image/avif">`, `<source type="image/webp">` y un `<img>` (WebP como `src` por defecto). El `<img>` lleva `width`/`height` del catálogo, `alt` obligatorio (`alt=""` solo en las decorativas) y `sizes` explícito.
- Admite `artDirection` (`{ media, name }`) para que la portada sirva `hero-earth-mobile` mediante `<source media>`.
- Las rutas se prefijan con `NEXT_PUBLIC_BASE_PATH`.
- Si `name` no está en el manifiesto, renderiza un `<div role="img" aria-label={alt}>` (o `aria-hidden` si `alt=""`) con el mismo `aspect-ratio` y un degradado neutro grafito. No se hacen peticiones de imágenes inexistentes.
