# Data Model: Web corporativa Meridian Orbital

Todo el contenido es estático, está tipado en TypeScript en `frontend/src/content/` y se valida en las pruebas unitarias. No hay persistencia ni datos de usuario.

## Milestone (Hito) — `content/milestones.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | `string` | Único, kebab-case. |
| `year` | `number` | Entero entre 2011 y 2026. |
| `month` | `number \| undefined` | 1–12 si existe. |
| `title` | `string` | 1–80 caracteres. |
| `description` | `string` | 40–280 caracteres. |
| `category` | `"fundacion" \| "financiacion" \| "infraestructura" \| "lanzamiento" \| "mision"` | Lista cerrada. |
| `image` | `ImageName \| undefined` | Debe existir en el catálogo de imágenes (ver [contracts/image-assets.md](contracts/image-assets.md)). |

Invariantes: ≥ 10 elementos; orden ascendente por (`year`, `month`); el primero es la fundación (2011).

## JobOpening (Vacante) — `content/jobs.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `slug` | `string` | Único, kebab-case; forma la ruta `/trabaja-con-nosotros/{slug}/`. |
| `reference` | `string` | Formato `MO-AAAA-NNN`, único. |
| `title` | `string` | 1–80 caracteres. |
| `area` | `JobArea` = `"ingenieria" \| "operaciones" \| "software" \| "negocio"` | Lista cerrada. |
| `location` | `string` | Una de las `Site.city` existentes, o «Remoto (UE)». |
| `employment` | `"Jornada completa" \| "Media jornada" \| "Prácticas"` | Lista cerrada. |
| `summary` | `string` | ≤ 200 caracteres. |
| `responsibilities` | `string[]` | 3–8 elementos. |
| `requirements` | `string[]` | 3–8 elementos. |

Invariantes: ≥ 6 vacantes; cada `JobArea` tiene al menos una.

## Site (Sede) — `content/company.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `name` | `string` | Por ejemplo «Sede central». |
| `city` | `string` | Madrid, Toulouse. |
| `address` | `string` | Dirección ficticia y verosímil. |
| `role` | `string` | Función de la sede. |

## DepartmentContact — `content/company.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `reason` | `ContactReason` = `"general" \| "prensa" \| "comercial" \| "talento"` | Lista cerrada; también define las opciones del formulario. |
| `label` | `string` | Texto visible. |
| `email` | `string` | Dominio `meridian-orbital.example` (TLD reservado, no enruta correo real). |
| `description` | `string` | ≤ 140 caracteres. |

Invariante: exactamente un contacto por `ContactReason`.

## KeyFigure (Cifra clave) — `content/company.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `value` | `number` | Entero ≥ 0. |
| `suffix` | `string \| undefined` | Por ejemplo «+» o « t». |
| `label` | `string` | Por ejemplo «satélites en órbita». |

## Capability — `content/company.ts`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | `"lanzadores" \| "satelites" \| "servicios-orbitales"` | — |
| `title`, `description` | `string` | La descripción tiene ≤ 240 caracteres. |
| `image` | `ImageName` | `cap-*`. |

## ContactFormValues (estado de UI, no se persiste)

| Campo | Tipo | Validación |
|---|---|---|
| `name` | `string` | Obligatorio, 2–100 caracteres tras `trim`. |
| `email` | `string` | Obligatorio, formato email nativo (`type="email"`). |
| `reason` | `ContactReason \| ""` | Obligatorio; `""` no es válido. |
| `message` | `string` | Obligatorio, 20–2000 caracteres. |

Estados del formulario: `idle` → (submit inválido) `invalid` → (corrección) `idle` → (submit válido) `handoff` (se abre `mailto` y se muestra el aviso con la dirección alternativa). No hay estado «enviado»: el sitio no puede saber si el usuario completó el envío.

## ImageManifestEntry — `content/image-manifest.json` (generado)

| Campo | Tipo | Notas |
|---|---|---|
| `name` | `ImageName` | Nombre base sin extensión. |
| `width`, `height` | `number` | Dimensiones del original, usadas para `aspect-ratio`. |
| `widths` | `number[]` | Anchos generados. |
| `formats` | `("avif" \| "webp")[]` | — |
| `color` | `string` | Color dominante `#rrggbb` para el sustituto mientras carga. |

Si una entrada no existe, `ResponsiveImage` usa las dimensiones del catálogo estático (ver [contracts/image-assets.md](contracts/image-assets.md)) y pinta el sustituto neutro.
