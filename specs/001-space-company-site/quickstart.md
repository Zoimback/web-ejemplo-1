# Quickstart: validar la web Meridian Orbital

## Requisitos previos

- Node ≥ 22.12 (en el repositorio se usa 24) y `npm install --legacy-peer-deps` desde la raíz.
- Navegador de Playwright: `npx playwright install chromium`.
- Opcional: PNG en `frontend/assets/images/` según [image-prompts.md](image-prompts.md). Sin ellos, el sitio usa sustitutos.

## 1. Desarrollo local

```powershell
npm run images --workspace @web-template/frontend   # genera public/images y el manifiesto
npm run dev:frontend                                # http://localhost:3000
```

Resultado esperado: las 4 páginas cargan; el hero muestra estrellas animadas y la Tierra (o un sustituto).

## 2. Pruebas por capa

```powershell
npm run test:frontend   # Vitest: contenido, mailto, validación, filtro, ResponsiveImage, StatCounter
npm run lint
npm run build           # exportación estática del frontend en frontend/out + build del backend (sin cambios)
npm run test:e2e        # Playwright contra frontend/out servido en /web-ejemplo-1
```

Resultado esperado: todo en verde. Los escenarios E2E cubren lo indicado en [contracts/routes.md](contracts/routes.md) y [contracts/mailto.md](contracts/mailto.md).

## 3. Simular GitHub Pages

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/web-ejemplo-1"; npm run build --workspace @web-template/frontend
npm run preview --workspace @web-template/frontend   # http://localhost:4173/web-ejemplo-1/
```

Comprobar a mano:

| Escenario | Esperado |
|---|---|
| Recargar en `/web-ejemplo-1/trayectoria/` | Carga la página, no la 404 |
| Abrir `/web-ejemplo-1/no-existe/` | Página 404 con la estética del sitio |
| Hacer scroll en Trayectoria | La línea crece con el scroll y los hitos aparecen en orden; al subir, la línea retrocede |
| DevTools → Rendering → `prefers-reduced-motion: reduce` | Estrellas estáticas; hitos y cifras visibles sin animación |
| Desactivar JavaScript | Todo el texto es visible y la navegación funciona |
| Contacto: enviar vacío / email «a@b» / datos válidos | Errores por campo / error de email / se abre el cliente de correo y aparece un aviso con la dirección |
| Pantallas de 320 px y 2560 px | Sin scroll horizontal |
| Cambiar de pestaña en la portada | La animación se pausa (Performance → sin frames) |

## Resultados

Lighthouse 13.6.0 en Chromium de Playwright, exportación estática bajo `/web-ejemplo-1/`, preset móvil, ejecución local el 2026-11-30. Son mediciones de laboratorio; TBT se informa como proxy de bloqueo, no como INP de usuario real.

| Ruta | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Transferencia |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Inicio | 72 | 100 | 96 | 100 | 2.8 s | 0 | 770 ms | 700 KiB |
| Trayectoria | 75 | 100 | 92 | 100 | 2.6 s | 0 | 740 ms | 670 KiB |
| Trabaja con nosotros | 76 | 100 | 92 | 100 | 2.7 s | 0 | 630 ms | 594 KiB |
| Contacto | 75 | 100 | 92 | 100 | 2.8 s | 0 | 620 ms | 590 KiB |

**Estado de objetivos**: se cumplen Accessibility, SEO, CLS y el peso inicial (<1.5 MiB). No se alcanzan Performance ≥90, LCP <2.5 s ni TBT <200 ms. El análisis del bundle con `next analyze` no generó un snapshot en este entorno; no se atribuye el bloqueo a un módulo específico ni se afirma una mejora no medida.

## 4. Rendimiento (SC-001 a SC-005)

Con la vista previa de producción del paso 3 en marcha:

```powershell
npx lighthouse http://localhost:4173/web-ejemplo-1/ --preset=perf --form-factor=mobile --view
```

Repetir para `trayectoria/`, `trabaja-con-nosotros/` y `contacto/` con las categorías por defecto. Objetivo: ≥ 90 en Performance, Accessibility, Best Practices y SEO; LCP < 2,5 s; CLS ≤ 0,1; peso de la portada < 1,5 MB (pestaña Network, sin caché).

## 5. Despliegue

Haz push a `main` (tras el merge de `feature-1`) para que el workflow `Deploy GitHub Pages` publique el sitio en `https://zoimback.github.io/web-ejemplo-1/`. Requisito único: en el repositorio, Settings → Pages → Source = «GitHub Actions».
