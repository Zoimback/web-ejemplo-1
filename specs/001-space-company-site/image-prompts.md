# Prompts de imágenes — Meridian Orbital

## Dónde dejar las imágenes

Guarda **todas** las imágenes en esta carpeta, con el nombre de archivo **exacto** que se indica en cada ficha:

```
D:\Documentación\Repositorios\web-ejemplo-1\frontend\assets\images\
```

- **No** las guardes en `frontend/public/`. El build (`npm run images`) las lee de `assets/images/`, las recorta a la medida final y genera AVIF/WebP en varios tamaños dentro de `public/images/`.
- Formato de entrega: **PNG** sin comprimir (24 bits; 32 bits con alfa en el logo).
- Espacio de color: **sRGB**.
- Si el modelo no admite la medida exacta, genera la **medida de generación** indicada en cada ficha. El pipeline recorta a la **medida final** con el **anclaje de recorte** indicado, así que lo importante es la **relación de aspecto** y la **zona segura**.
- Ninguna imagen puede llevar texto, letras, números, marcas de agua, firmas ni logos de empresas reales (NASA, ESA, SpaceX, etc.).
- Puedes entregarlas poco a poco: mientras falte alguna, la web muestra un sustituto neutro del mismo tamaño.

## Resumen de medidas

| # | Archivo | Medida final (px) | Relación | Medida de generación sugerida | Mínimo aceptable | Anclaje de recorte |
|---|---|---|---|---|---|---|
| 1 | `logo-mark.png` | **1024 × 1024** | 1:1 | 1024 × 1024 | 1024 × 1024 | centro |
| 2 | `og-image.png` | **1200 × 630** | 1,91:1 | 1536 × 1024 | 1200 × 630 | centro |
| 3 | `hero-earth.png` | **3840 × 1400** | 2,74:1 | la más ancha disponible (p. ej. 3840 × 1400, 3072 × 1120, 2048 × 1024 o 1536 × 1024) | 2560 de ancho | **abajo** (south) |
| 4 | `hero-earth-mobile.png` | **1200 × 1800** | 2:3 | 1024 × 1536 | 1024 × 1536 | **abajo** (south) |
| 5 | `cap-launchers.png` | **1600 × 1200** | 4:3 | 1536 × 1152 o 1536 × 1024 | 1200 × 900 | centro |
| 6 | `cap-satellites.png` | **1600 × 1200** | 4:3 | 1536 × 1152 o 1536 × 1024 | 1200 × 900 | centro |
| 7 | `cap-orbital-services.png` | **1600 × 1200** | 4:3 | 1536 × 1152 o 1536 × 1024 | 1200 × 900 | centro |
| 8 | `banner-trayectoria.png` | **2400 × 900** | 8:3 | 2400 × 900 o 1536 × 1024 | 1600 × 600 | centro |
| 9 | `banner-trabaja.png` | **2400 × 900** | 8:3 | 2400 × 900 o 1536 × 1024 | 1600 × 600 | centro |
| 10 | `banner-contacto.png` | **2400 × 900** | 8:3 | 2400 × 900 o 1536 × 1024 | 1600 × 600 | centro |
| 11 | `hito-2011-fundacion.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |
| 12 | `hito-2014-motor.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |
| 13 | `hito-2017-primer-satelite.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |
| 14 | `hito-2019-primer-lanzamiento.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |
| 15 | `hito-2022-reutilizacion.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |
| 16 | `hito-2025-constelacion.png` | **1200 × 800** | 3:2 | 1536 × 1024 | 1200 × 800 | centro |

Total: **16 imágenes**. El logotipo con texto **no** se genera: el nombre «MERIDIAN ORBITAL» se escribe con tipografía web junto al símbolo, porque los modelos suelen escribir mal las letras.

## Dirección de arte común

**Paleta** (úsala como referencia de color en todos los prompts):

| Rol | Color |
|---|---|
| Negro espacio (fondo dominante) | `#05060A` |
| Grafito | `#1B1F27` |
| Gris acero | `#8A94A6` |
| Azul atmósfera | `#6FA8DC` |
| Ámbar acento (luces de ciudad, detalles cálidos; muy escaso) | `#E8B464` |
| Blanco frío | `#F2F4F7` |

**Hardware recurrente de la empresa** (para que todas las imágenes parezcan la misma empresa):

- **Lanzador «Altair»**: cohete esbelto de dos etapas, de unos 30 m. Fuselaje blanco mate. Interetapa de fibra de carbono gris grafito. Cuatro aletas de rejilla en la parte superior de la primera etapa. Cuatro patas de aterrizaje plegadas en la base. Una fina franja ámbar alrededor de la interetapa. Sin texto ni banderas.
- **Satélite «Kestrel»**: bus cúbico compacto de unos 1 m, recubierto de aislamiento multicapa dorado y plateado. Dos paneles solares rectangulares desplegados en ala, azul oscuro con rejilla fina. Telescopio de observación cilíndrico en la cara inferior.
- **Remolcador orbital «Hermes»**: plataforma octogonal gris grafito con un anillo de acoplamiento frontal y pequeños propulsores.

**Bloque de estilo**: añádelo **al final** de cada prompt, salvo el del logo.

```
Style: photorealistic, cinematic documentary aerospace photography, serious and credible corporate tone, deep true blacks, restrained cold color palette dominated by near-black #05060A, graphite #1B1F27 and steel grey #8A94A6, atmospheric blue #6FA8DC highlights, only tiny touches of warm amber #E8B464, high dynamic range, natural physically plausible lighting, subtle film grain, sharp focus on subject, 35mm or 85mm lens look, no lens flare abuse, no HDR halos.
```

**Prompt negativo común**: añádelo si el modelo lo admite; si no, pégalo al final como «Avoid: …».

```
Avoid: any text, letters, numbers, captions, watermarks, signatures, logos, flags, brand names (NASA, ESA, SpaceX, Blue Origin), sci-fi fantasy spaceships, aliens, nebula-filled colorful skies, purple/magenta galaxies, cartoon or 3D-render look, oversaturated colors, visible faces, distorted hands, extra limbs, duplicated objects, frames or borders, vignettes added in post.
```

---

## 1. `logo-mark.png` — Símbolo de la marca

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/logo-mark.png` |
| Medida final | **1024 × 1024 px** (1:1) |
| Fondo | **Transparente** (PNG con alfa). Si el modelo no admite transparencia: **negro puro `#000000`** con el símbolo en blanco puro. El pipeline convierte la luminancia en alfa. |
| Uso | Cabecera (32–48 px de alto), pie, favicon (32 px), icono táctil (180 px), PWA (512 px) |
| Requisito crítico | Debe leerse bien a **32 × 32 px**: trazos gruesos, sin detalles finos ni degradados |
| Zona segura | El símbolo ocupa como máximo el **80 %** central (margen ≥ 100 px por lado) |
| Alt | «Meridian Orbital» |

**Prompt:**

```
A minimalist, geometric emblem for a serious European space-launch and satellite company called Meridian Orbital. The mark combines two ideas: a meridian (a single vertical arc of a globe, like a longitude line) and an orbit (a tilted thin ellipse crossing the arc). The ellipse is tilted about 20 degrees and passes in front of the arc on the right and behind it on the left, creating an elegant interlocking "over-under" crossing. A small solid circle (a satellite) sits on the ellipse at the upper right, at roughly the 1 o'clock position. Together the arc and the ellipse subtly suggest the letter M without drawing letters. Flat single color pure white #FFFFFF, uniform stroke weight about 6% of the emblem width, rounded stroke ends, perfectly symmetric construction, crisp vector-like edges, centered, occupying about 75% of the canvas, large empty margins. Transparent background (or pure black #000000 background if transparency is unavailable). No gradients, no shadows, no 3D, no texture, no text, no letters, no extra decoration. Swiss corporate identity design, timeless, aerospace-grade precision, readable at 32 pixels.
```

**Comprobación al recibirla**: amplía al 3 % (unos 32 px). Si el satélite o el cruce desaparecen, regenera pidiendo «thicker strokes, stroke weight 9% of width».

---

## 2. `og-image.png` — Imagen al compartir en redes

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/og-image.png` |
| Medida final | **1200 × 630 px** (1,91:1) |
| Medida de generación | 1536 × 1024 (se recorta al centro a 1536 × 804 y se escala) |
| Zona segura | Mitad **izquierda** casi vacía (negro con estrellas tenues) para el título superpuesto; el sujeto, en la **mitad derecha**. Nada importante en las franjas superior e inferior de 110 px (recorte). |
| Alt | «La Tierra de noche vista desde la órbita» |

**Prompt:**

```
Wide cinematic view of planet Earth's night side seen from low Earth orbit at about 400 km altitude. The curved horizon enters from the lower right corner and sweeps up toward the right edge, occupying only the right half of the frame. A very thin, luminous, layered blue atmospheric limb (#6FA8DC) glows along the horizon, with a faint airglow band of pale green just above it. On the dark planet surface, sparse warm amber city lights (#E8B464) trace the coastline of the Iberian Peninsula and southern France, with faint cloud tops dimly lit by moonlight. The entire left half of the image is deep space, near-black #05060A, with only a scattering of tiny, faint, white stars, leaving generous empty space for a title overlay. Calm, majestic, silent mood. Horizontal composition, 1.91:1 aspect ratio.
```

Después añade el bloque de estilo y el prompt negativo comunes.

---

## 3. `hero-earth.png` — Tierra oscurecida de la portada (escritorio) ⭐ imagen más importante

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/hero-earth.png` |
| Medida final | **3840 × 1400 px** (2,74:1, panorámica) |
| Medida de generación | La **más ancha** que admita el modelo. Si solo admite 1536 × 1024, generará 1536 × 560 útiles (poca calidad en pantallas 4K); en ese caso, intenta un reescalado ×2 antes de entregarla. |
| Mínimo aceptable | **2560 px de ancho** |
| Anclaje de recorte | **Abajo**: se conserva la parte inferior |
| Composición obligatoria | La Tierra ocupa **solo el 35–40 % inferior**. El **60–65 % superior** es **negro puro `#000000`, SIN estrellas** (las estrellas las dibuja la web en tiempo real encima). La transición del limbo atmosférico al negro debe ser suave. |
| Centro | La parte más alta del arco del horizonte, en el **centro horizontal exacto** (se recorta por los lados en pantallas estrechas) |
| Uso | Fondo inferior del hero a pantalla completa; el texto blanco va encima, en la zona negra |
| Alt | `""` (decorativa; el titular describe la página) |

**Prompt:**

```
Ultra-wide panoramic photograph of planet Earth from orbit, at night, with a dramatic, dark and serious mood. The planet is a huge, gently curved horizon whose highest point is exactly at the horizontal center of the image; the curve descends symmetrically toward the left and right edges. The planet fills ONLY the bottom 35 to 40 percent of the frame. The planet's surface is almost entirely in deep shadow: very dark navy and charcoal tones, with barely visible cloud textures faintly lit by starlight, and sparse, subtle warm amber city lights (#E8B464) scattered over a continent near the center, very dim, not dominant. Along the horizon runs a razor-thin, luminous atmospheric limb in cold blue (#6FA8DC), brightest at the center and fading toward the edges, with a delicate gradient of deep blue haze fading upward into black within a short distance. The ENTIRE upper 60 to 65 percent of the image is pure, flat, noise-free black (#000000) with absolutely NO stars, NO galaxies, NO nebulae, NO sun, NO moon, nothing, so that animated stars can be overlaid later. No spacecraft, no satellites, no text. Extremely clean, minimal, premium, cinematic, high resolution, panoramic aspect ratio 2.74:1.
```

Después añade el bloque de estilo y el prompt negativo comunes, y además: `Avoid: stars, star field, sun, sunrise glare, lens flare, Milky Way, bright daylight side.`

**Comprobación al recibirla**:

1. El tercio superior debe ser negro puro: con el cuentagotas, valores RGB ≤ 3.
2. El punto más alto del arco debe estar centrado.
3. No debe haber estrellas en ninguna parte.

---

## 4. `hero-earth-mobile.png` — Tierra oscurecida de la portada (móvil, vertical)

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/hero-earth-mobile.png` |
| Medida final | **1200 × 1800 px** (2:3, vertical) |
| Medida de generación | 1024 × 1536 |
| Anclaje de recorte | **Abajo** |
| Composición obligatoria | La Tierra ocupa el **40 % inferior**, con el arco más **pronunciado** que en escritorio (se ve más curvatura en un formato estrecho). El **60 % superior** es negro puro `#000000` **sin estrellas**. La cima del arco está en el centro horizontal. |
| Uso | Se sirve en pantallas de menos de 768 px de ancho o en vertical (art direction con `<picture media>`) |
| Alt | `""` (decorativa) |

**Prompt:**

```
Vertical portrait-format photograph of planet Earth from orbit at night, same visual style as a wide cinematic Earth-from-orbit panorama. The dark planet occupies ONLY the bottom 40 percent of the frame, its horizon forming a pronounced convex arc whose highest point is exactly at the horizontal center. The surface is in deep shadow, very dark navy and charcoal, with faint cloud textures and a few dim warm amber city lights (#E8B464). A razor-thin luminous cold-blue atmospheric limb (#6FA8DC) follows the arc, brightest at the top center, with a soft blue haze quickly fading upward into black. The upper 60 percent of the image is pure flat black (#000000) with absolutely NO stars, NO nebula, NO sun, NO moon. No spacecraft, no text. Minimal, premium, cinematic, aspect ratio 2:3.
```

Después añade el bloque de estilo, el prompt negativo común y `Avoid: stars, sun, lens flare.`

---

## 5. `cap-launchers.png` — Capacidad: lanzadores

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/cap-launchers.png` |
| Medida final | **1600 × 1200 px** (4:3) |
| Medida de generación | 1536 × 1152 (o 1536 × 1024, recortando los lados) |
| Zona segura | El cohete completo, dentro del **60 % central** horizontal |
| Uso | Tarjeta «Lanzadores» de la portada (unos 400–560 px de ancho en pantalla) |
| Alt | «Lanzador reutilizable Altair en la plataforma de lanzamiento al anochecer» |

**Prompt:**

```
The Altair reusable small orbital launcher standing vertically on a coastal launch pad at blue hour, just after sunset. The rocket is slender, two-stage, about 30 meters tall, with a matte white fuselage, a dark graphite carbon-fiber interstage with a thin amber (#E8B464) stripe, four folded grid fins near the top of the first stage and four folded landing legs at its base. A dark steel service tower stands beside it, partially retracted. Powerful white floodlights illuminate the rocket from below, creating crisp highlights on the white fuselage. Thin wisps of cryogenic vapor vent from the side and drift in the cool air. The sky is a deep gradient from dark blue at the top to a faint steel-blue glow at the horizon, with the calm Atlantic Ocean in the background. Shot from a low, distant three-quarter angle with an 85mm lens, rocket centered, the entire vehicle visible from base to nose cone. No people, no text, no flags, no logos on the rocket.
```

Después añade el bloque de estilo y el prompt negativo comunes.

---

## 6. `cap-satellites.png` — Capacidad: satélites

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/cap-satellites.png` |
| Medida final | **1600 × 1200 px** (4:3) |
| Medida de generación | 1536 × 1152 (o 1536 × 1024) |
| Zona segura | El satélite completo, con los paneles incluidos, dentro del **70 % central** |
| Alt | «Satélite de observación Kestrel en órbita sobre la Tierra» |

**Prompt:**

```
The Kestrel compact Earth-observation satellite in low Earth orbit, seen from slightly above and to the side. The satellite has a cube-shaped bus about one meter across, wrapped in crinkled gold and silver multi-layer insulation foil, two rectangular deep-blue solar arrays deployed like wings with a fine grid pattern, and a cylindrical imaging telescope pointing down at Earth from its underside. The Sun is out of frame on the upper left, producing a crisp, hard light with a precise specular glint on the solar panels and deep black shadows. Below, Earth fills the lower third of the frame: dark ocean and soft clouds near the day-night terminator, with a thin luminous blue atmosphere at the curved horizon. Above, deep black space with no visible stars (exposure set for the bright satellite). Realistic engineering details: antennas, star trackers, small thruster nozzles. Satellite centered.
```

Después añade el bloque de estilo y el prompt negativo comunes.

---

## 7. `cap-orbital-services.png` — Capacidad: servicios orbitales

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/cap-orbital-services.png` |
| Medida final | **1600 × 1200 px** (4:3) |
| Medida de generación | 1536 × 1152 (o 1536 × 1024) |
| Zona segura | Los dos vehículos dentro del **70 % central** |
| Alt | «Remolcador orbital Hermes aproximándose a un satélite para acoplarse» |

**Prompt:**

```
In low Earth orbit, the Hermes orbital transfer vehicle (a space tug) approaches a client satellite for docking. Hermes is an octagonal graphite-grey platform with a circular docking ring on its front face, small reaction-control thrusters at its corners, compact solar panels and a few silver foil-covered tanks. One small thruster emits a barely visible, faint, translucent blue-white cold-gas puff. The client satellite, a slightly larger box covered in gold foil with long solar arrays, is about three meters ahead of Hermes, slightly to the left, and the docking interfaces are aligned. The background shows the curved limb of Earth at the bottom with its thin blue atmosphere and dark night side with faint amber city lights, and black space above. Hard sunlight from the right, precise metallic reflections, realistic engineering details. Calm, technical, credible, documentary feel.
```

Después añade el bloque de estilo y el prompt negativo comunes.

---

## 8. `banner-trayectoria.png` — Banner de la página «Trayectoria»

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/banner-trayectoria.png` |
| Medida final | **2400 × 900 px** (8:3) |
| Medida de generación | 2400 × 900 si se admite; si no, 1536 × 1024 (recorte vertical al centro a 1536 × 576, con mínimo 1600 px de ancho; reescala ×1,6 antes de entregarla si es necesario) |
| Zona segura de texto | **45 % izquierdo oscuro y uniforme**: el título blanco se superpone ahí |
| Sujeto | En el **tercio derecho** |
| En móvil | Se recorta al centro-derecha (`object-position: 70% center`) |
| Alt | «Estela de un lanzamiento nocturno sobre el océano» |

**Prompt:**

```
Long-exposure night photograph of a rocket launch seen from a distant coastal cliff. A single bright golden-white streak of the rocket's trajectory rises from the horizon on the right third of the image and arcs gracefully up and toward the upper right, with a subtle gap where stage separation occurred, followed by a fainter continuation. The calm ocean reflects the streak faintly. The left 45 percent of the image is dark and uniform: a deep navy-black night sky with a sparse, subtle star field and the dark sea, with no bright elements, to hold a text overlay. A thin line of distant shore lights on the horizon. Very wide panoramic composition, aspect ratio 8:3, quiet, epic, serious mood.
```

Después añade el bloque de estilo y el prompt negativo comunes.

---

## 9. `banner-trabaja.png` — Banner de «Trabaja con nosotros»

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/banner-trabaja.png` |
| Medida final | **2400 × 900 px** (8:3) |
| Medida de generación | 2400 × 900 o 1536 × 1024 (igual que el banner 8) |
| Zona segura de texto | **45 % izquierdo oscuro** |
| Sujeto | En el **tercio derecho** |
| Alt | «Ingenieros integrando un satélite en una sala limpia» |

**Prompt:**

```
Inside a modern spacecraft integration cleanroom at night. On the right third of the image, two engineers in full white cleanroom suits, hoods and face masks, seen from behind and in three-quarter profile with NO visible faces, carefully work on a Kestrel satellite (cube-shaped bus wrapped in gold foil, solar panels folded) mounted on a grey integration stand. Clean, cool white overhead lighting on the right; the left 45 percent of the frame falls off into a dark, softly out-of-focus graphite wall with a few blurred cool-blue equipment indicator lights, uniform and dark enough for a text overlay. Shallow depth of field, 50mm lens, polished epoxy floor with subtle reflections, sense of precision and teamwork. Wide panoramic aspect ratio 8:3.
```

Después añade el bloque de estilo y el prompt negativo comunes, y además `Avoid: visible faces, eyes, hands with wrong finger count.`

---

## 10. `banner-contacto.png` — Banner de «Contacto»

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/banner-contacto.png` |
| Medida final | **2400 × 900 px** (8:3) |
| Medida de generación | 2400 × 900 o 1536 × 1024 (igual que el banner 8) |
| Zona segura de texto | **45 % izquierdo oscuro** |
| Sujeto | En el **tercio derecho** |
| Alt | «Sala de control de misión de noche» |

**Prompt:**

```
A modern mission control room at night, seen from the back of the room. On the right third, a large curved wall display shows a glowing cold-blue orbital ground track (a sinusoidal line) over a dark world map, with abstract graphic elements only and absolutely no readable text or numbers. In front of it, two rows of sleek dark consoles with soft blue screen glow; a few operators are seen only as dark silhouettes from behind. The left 45 percent of the frame is a dark, uniform, softly blurred area of the room (graphite walls, very low light) suitable for a text overlay. Calm, focused, professional atmosphere, cool palette with one or two tiny amber status lights. Wide panoramic aspect ratio 8:3.
```

Después añade el bloque de estilo y el prompt negativo comunes, y además `Avoid: readable text on screens, numbers, faces.`

---

## 11–16. Hitos de la trayectoria

Común a los seis:

| Campo | Valor |
|---|---|
| Ruta | `frontend/assets/images/{archivo}` |
| Medida final | **1200 × 800 px** (3:2) |
| Medida de generación | **1536 × 1024** (misma relación; solo se escala) |
| Zona segura | El sujeto dentro del **80 % central**; en móvil se puede recortar a 4:3 |
| Uso | Miniatura de cada hito en la línea temporal (unos 360–520 px de ancho) |

### 11. `hito-2011-fundacion.png`

Alt: «Primera oficina de Meridian Orbital en Madrid, 2011»

```
A small, modest engineering startup office in Madrid at dusk in 2011. A wooden desk with an early-2010s laptop (screen showing only abstract blurred lines), scattered printed technical drawings, a steel caliper and a small machined aluminum rocket engine nozzle prototype as the focal point, lit by a warm desk lamp. Behind it, a whiteboard covered in hand-drawn orbital trajectory ellipses and arrows, with no readable words or numbers. A large window shows the blue-hour skyline of Madrid with soft, warm city lights out of focus. Nobody present. Nostalgic, humble, determined beginning. 3:2 aspect ratio.
```

### 12. `hito-2014-motor.png`

Alt: «Primer encendido estático del motor en el banco de pruebas, 2014»

```
Static fire test of a liquid-propellant rocket engine mounted horizontally on a heavy steel test stand at a remote arid test site at dawn. A bright, sharply defined exhaust plume with visible shock diamonds shoots to the right, kicking up dust and a cloud of steam. The concrete test bunker and steel structure are on the left, with pipes and sensor cables. The sky is a cold dawn gradient from deep blue to pale steel with a faint amber glow at the horizon. Shot from a safe distance with a telephoto lens, with slight heat haze. Powerful, raw, engineering milestone. 3:2 aspect ratio.
```

### 13. `hito-2017-primer-satelite.png`

Alt: «Primer satélite propio preparado para el lanzamiento, 2017»

```
A small first-generation Kestrel cubesat-class satellite (about 30 cm, matte black anodized aluminum frame, dark blue solar cells on its faces, a small folded antenna) resting on an anti-static grey workbench in a cleanroom. Two hands in purple nitrile gloves and white cleanroom sleeves carefully hold it at the sides (only hands and forearms are visible, five fingers each, anatomically correct). Cool, even white light, shallow depth of field, out-of-focus lab equipment in the background with tiny blue indicator lights. Precise, careful, proud. 3:2 aspect ratio.
```

### 14. `hito-2019-primer-lanzamiento.png`

Alt: «Primer lanzamiento orbital del cohete Altair, 2019»

```
The first orbital launch of the Altair rocket (slender, two-stage, matte white fuselage, graphite interstage with a thin amber stripe, four grid fins) lifting off from a coastal launch pad just before sunrise. A brilliant, compact exhaust flame and huge billowing clouds of white steam and smoke spread across the pad. The rocket is about one meter above the tower, slightly right of center. In the foreground, at a far distance, a thin line of tiny silhouetted spectators stands behind a fence (no details or faces). The sky is a deep blue-to-amber dawn gradient over the ocean. Historic, emotional, powerful. 3:2 aspect ratio.
```

### 15. `hito-2022-reutilizacion.png`

Alt: «Primera recuperación de la primera etapa en una plataforma marina, 2022»

```
The first stage of the Altair rocket (matte white, graphite interstage, four grid fins deployed at the top, four landing legs deployed) completing a vertical propulsive landing on an autonomous floating ocean platform at sunset. A short, bright engine flame touches the deck, throwing spray and steam outward. The platform is a dark steel square barge with no text or markings. The ocean is calm with long swells, and the sky shows a dramatic gradient from deep blue overhead to warm amber near the horizon, behind scattered low clouds. Telephoto lens from a nearby support ship, crisp detail on the rocket. Triumphant, precise. 3:2 aspect ratio.
```

### 16. `hito-2025-constelacion.png`

Alt: «Constelación de satélites Kestrel en órbita, 2025»

```
A constellation of eight Kestrel Earth-observation satellites (small gold-foil cube buses with deep-blue solar wings) flying in a precise, evenly spaced formation along a gentle curved orbital arc above the night side of Earth. Very thin, faint, cold-blue lines connect adjacent satellites, suggesting an inter-satellite laser network (subtle, not neon). Below, the dark planet with faint amber city lights over Europe and a thin luminous blue atmospheric limb along the curved horizon. Black space above with a few faint stars. The nearest satellite is in sharp focus in the lower right, and the formation recedes to the upper left. Elegant, technological, credible. 3:2 aspect ratio.
```

Después de cada prompt de hito, añade el bloque de estilo y el prompt negativo comunes.

---

## Checklist final de entrega

- [ ] Las 16 imágenes están en `frontend/assets/images/` con el nombre exacto, en minúsculas y con extensión `.png`.
- [ ] Cada imagen tiene al menos el **mínimo aceptable** de la tabla y la **relación de aspecto** correcta.
- [ ] `hero-earth.png` y `hero-earth-mobile.png`: la parte superior es negro puro y no hay estrellas.
- [ ] `logo-mark.png` tiene fondo transparente o negro puro, y el símbolo es blanco y se distingue a 32 px.
- [ ] Banners: el 45 % izquierdo es oscuro y uniforme.
- [ ] Ninguna imagen tiene texto, números, logos reales ni caras reconocibles.
- [ ] Al terminar, avísame. Ejecutaré `npm run images` y verificaré el manifiesto y la web.
