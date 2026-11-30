# Contract: Rutas del sitio estático

Todas las rutas van precedidas del `basePath` (`/web-ejemplo-1` en GitHub Pages, vacío en local). Con `trailingSlash: true`, cada ruta se exporta como `ruta/index.html`.

| Ruta | Archivo exportado | `<title>` | Contenido obligatorio |
|---|---|---|---|
| `/` | `index.html` | `Meridian Orbital — Acceso al espacio, desde Europa` | Hero (canvas de estrellas, Tierra, `h1`, 2 CTA), capacidades (3), cifras clave (4), CTA de contacto |
| `/trayectoria/` | `trayectoria/index.html` | `Trayectoria — Meridian Orbital` | Banner, `h1`, lista ordenada de ≥ 10 hitos con línea de progreso |
| `/trabaja-con-nosotros/` | `trabaja-con-nosotros/index.html` | `Trabaja con nosotros — Meridian Orbital` | Banner, cultura, beneficios, filtro y listado de ≥ 6 vacantes |
| `/trabaja-con-nosotros/{slug}/` | `trabaja-con-nosotros/{slug}/index.html` | `{title} — Meridian Orbital` | Detalle de la vacante y enlace «Enviar candidatura» (`mailto:`) |
| `/contacto/` | `contacto/index.html` | `Contacto — Meridian Orbital` | Banner, contactos por departamento, sedes, formulario, aviso de privacidad |
| cualquier otra | `404.html` | `Página no encontrada — Meridian Orbital` | Mensaje, enlace a inicio, misma cabecera y pie |

## Elementos compartidos (todas las páginas)

- `<html lang="es">`, un único `<h1>`, enlace «Saltar al contenido» como primer elemento enfocable, y landmarks `header`, `nav[aria-label="Principal"]`, `main#contenido` y `footer`.
- Navegación con los enlaces Inicio, Trayectoria, Trabaja con nosotros y Contacto; el enlace activo lleva `aria-current="page"`.
- Por debajo de 768 px, la navegación se pliega en un popover abierto por el botón «Menú» (`aria-label`, `popovertarget`).
- Metadatos por página: `description`, Open Graph (`og:title`, `og:description`, `og:image` = `og-image`) y canonical absoluto basado en `NEXT_PUBLIC_SITE_URL`.

## Selectores estables para pruebas

Las pruebas E2E se basan en roles y nombres accesibles. Los únicos `data-testid` permitidos son:

| `data-testid` | Elemento |
|---|---|
| `starfield` | `<canvas>` del hero |
| `timeline-progress` | línea de progreso de la trayectoria |
| `milestone` | cada hito (`<li>`) |
| `job-card` | cada vacante del listado |
