# Feature Specification: Web corporativa de empresa de exploración espacial

**Feature Branch**: `feature-1`

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Quiero desarrollar una web para github pages con animaciones y efectos que impresionen. De momento no tendrá backend y tiene que estar desarrollada para github pages. La web va de la exposición de una empresa de exploración espacial, tiene que tener una página principal, otra de contacto, otra de trabaja con nosotros y otra con la trayectoria que han hecho. El diseño debe ser serio, genera tanto el logo como los banners e imágenes con IA. Es ficticia, te puedes inventar los datos pero debe ser realista. Para la trayectoria haz una línea temporal que siga el scroll, a medida que baje van enseñando los hitos. La página principal debe ser espectacular, cielo estrellado con fondo negro y abajo la tierra oscurecida. Debe tener buen rendimiento."

## Contexto de la empresa (ficticia)

- **Nombre**: Meridian Orbital (marca: "MERIDIAN ORBITAL").
- **Perfil**: empresa privada europea fundada en 2011, sede en Madrid y centro de integración en Toulouse; desarrolla lanzadores reutilizables ligeros, plataformas de satélites de observación terrestre y servicios de transporte en órbita.
- **Tono**: sobrio, técnico y creíble; sin exageraciones de ciencia ficción.
- Todos los datos (cifras, hitos, puestos, direcciones) son inventados pero verosímiles y coherentes entre páginas.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Página principal impactante (Priority: P1)

Un visitante llega a la web y ve una portada a pantalla completa con un cielo estrellado animado sobre fondo negro y, en la parte inferior, la Tierra en penumbra. Sobre ella aparecen el logo, un titular y un mensaje claro sobre la misión de la empresa, con accesos visibles a las demás secciones. Al desplazarse ve un resumen de capacidades, cifras clave y llamadas a la acción.

**Why this priority**: es la primera impresión y el objetivo principal del sitio: transmitir solvencia y ambición.

**Independent Test**: abrir la página principal publicada y comprobar que el cielo estrellado, la Tierra oscurecida, el logo, el titular y la navegación aparecen y funcionan sin necesidad de las demás páginas.

**Acceptance Scenarios**:

1. **Given** un visitante en escritorio, **When** carga la página principal, **Then** ve un fondo negro con estrellas animadas, la Tierra oscurecida en la parte inferior, el logo, el titular y la navegación principal en la primera pantalla.
2. **Given** un visitante en móvil, **When** carga la página principal, **Then** la composición se adapta sin desbordamientos horizontales y el contenido principal es legible.
3. **Given** un visitante con la preferencia de movimiento reducido activada, **When** carga la página, **Then** las animaciones se sustituyen por un fondo estático equivalente sin perder información.
4. **Given** un visitante que se desplaza hacia abajo, **When** llega a las secciones de capacidades y cifras, **Then** estas aparecen con transiciones suaves y contienen enlaces a Trayectoria, Trabaja con nosotros y Contacto.

---

### User Story 2 - Trayectoria con línea temporal guiada por scroll (Priority: P2)

Un visitante interesado en la credibilidad de la empresa entra en "Trayectoria" y recorre una línea temporal vertical. A medida que hace scroll, la línea se va "dibujando" y cada hito se revela con su año, título, descripción breve e imagen.

**Why this priority**: demuestra historia y capacidad real; es el segundo elemento visual diferencial pedido explícitamente.

**Independent Test**: abrir la página de Trayectoria, desplazarse de arriba abajo y verificar que el progreso de la línea acompaña al scroll y que los hitos se revelan en orden.

**Acceptance Scenarios**:

1. **Given** la página de Trayectoria cargada, **When** el visitante hace scroll hacia abajo, **Then** la línea temporal avanza en proporción al desplazamiento y cada hito se muestra al entrar en pantalla.
2. **Given** que el visitante vuelve a subir, **When** hace scroll hacia arriba, **Then** la línea refleja la posición actual sin saltos ni parpadeos.
3. **Given** movimiento reducido activado o animaciones no disponibles, **When** carga la página, **Then** todos los hitos son visibles y legibles desde el inicio.
4. **Given** la línea temporal, **When** se revisa su contenido, **Then** contiene al menos 10 hitos ordenados cronológicamente desde la fundación (2011) hasta el año actual.

---

### User Story 3 - Trabaja con nosotros (Priority: P3)

Un profesional explora la cultura de la empresa, sus valores y beneficios, y consulta una lista de vacantes abiertas con ubicación, área y tipo de jornada. Puede filtrar por área y abrir el detalle de cada vacante para ver responsabilidades y requisitos, junto con la forma de enviar su candidatura.

**Why this priority**: canal de captación de talento; valor secundario frente a la imagen de marca.

**Independent Test**: abrir la página, filtrar vacantes por área y consultar el detalle de una vacante con sus instrucciones de candidatura.

**Acceptance Scenarios**:

1. **Given** la página Trabaja con nosotros, **When** el visitante la abre, **Then** ve la propuesta de valor, beneficios y un listado de al menos 6 vacantes.
2. **Given** el listado, **When** el visitante selecciona un área, **Then** solo se muestran las vacantes de esa área y se indica el número de resultados.
3. **Given** una vacante, **When** el visitante abre su detalle, **Then** ve responsabilidades, requisitos, ubicación y cómo postularse.

---

### User Story 4 - Contacto (Priority: P3)

Un visitante (prensa, socio, cliente) quiere ponerse en contacto. Encuentra datos de contacto por departamento, direcciones de las sedes y un formulario con nombre, email, motivo y mensaje que valida los campos antes de enviarse.

**Why this priority**: necesario para completar el sitio, pero sin backend su alcance es limitado.

**Independent Test**: abrir Contacto, enviar el formulario vacío y con datos inválidos para ver los errores, y enviarlo con datos válidos para ver el resultado definido.

**Acceptance Scenarios**:

1. **Given** el formulario vacío, **When** el visitante intenta enviarlo, **Then** se indican los campos obligatorios con mensajes accesibles junto a cada campo.
2. **Given** un email con formato inválido, **When** el visitante envía, **Then** se muestra un error específico y no se envía.
3. **Given** datos válidos, **When** el visitante envía, **Then** se abre su cliente de correo con un mensaje prerrellenado (destinatario según el motivo, asunto y cuerpo con los datos introducidos) y la página muestra una indicación de que debe completar el envío desde su correo, con la dirección visible como alternativa.

---

### Edge Cases

- Visitante con JavaScript desactivado: el contenido textual de todas las páginas debe seguir siendo legible y navegable; solo se pierden efectos.
- Dispositivos de gama baja o batería baja: las animaciones no deben bloquear el desplazamiento ni la interacción.
- Pestaña en segundo plano: las animaciones continuas deben pausarse.
- Acceso directo a una subpágina o recarga en ella dentro del alojamiento estático: debe cargar correctamente, y una ruta inexistente debe mostrar una página 404 con la estética del sitio y enlace a inicio.
- El sitio publicado bajo una subruta del repositorio (p. ej. `/<repo>/`) debe resolver correctamente enlaces e imágenes.
- Filtro de vacantes sin resultados: se muestra un mensaje claro y opción de limpiar el filtro.
- Pantallas muy anchas (≥ 2560 px) y muy estrechas (320 px): sin desbordes ni elementos cortados.

## Requirements *(mandatory)*

### Functional Requirements

**Generales**

- **FR-001**: El sitio MUST funcionar como sitio estático publicable en GitHub Pages, sin servidor propio ni procesos en tiempo de ejecución.
- **FR-002**: El sitio MUST tener cuatro páginas: Inicio, Trayectoria, Trabaja con nosotros y Contacto, más una página 404.
- **FR-003**: Todas las páginas MUST compartir cabecera con logo y navegación (con indicación de la página activa) y pie con datos legales ficticios, sedes y enlaces.
- **FR-004**: La navegación MUST ser usable con teclado y en móvil mediante un menú plegable.
- **FR-005**: El diseño MUST ser serio y coherente: paleta oscura, tipografía sobria, uso contenido del color de acento.
- **FR-006**: El logo, los banners y las imágenes de contenido MUST ser originales generados con IA para este proyecto (los genera el usuario a partir de los prompts de [image-prompts.md](image-prompts.md)), almacenarse como recursos del sitio con texto alternativo descriptivo y, mientras no existan, el sitio MUST mostrar sustitutos neutros sin romper el diseño.
- **FR-007**: Todas las animaciones MUST respetar la preferencia de movimiento reducido del sistema.
- **FR-008**: El contenido MUST estar en español.
- **FR-009**: Cada página MUST tener título y descripción propios para buscadores y redes sociales.

**Inicio**

- **FR-010**: La portada MUST mostrar un cielo estrellado animado sobre fondo negro con la Tierra oscurecida en la parte inferior de la primera pantalla.
- **FR-011**: La portada MUST incluir titular, subtítulo de misión y al menos dos llamadas a la acción (p. ej. "Nuestra trayectoria" y "Únete al equipo").
- **FR-012**: La página MUST incluir secciones de capacidades (lanzadores, satélites, servicios orbitales), cifras clave animadas al aparecer y un bloque final de contacto.

**Trayectoria**

- **FR-013**: La página MUST mostrar una línea temporal vertical cuyo progreso visual sigue la posición de scroll.
- **FR-014**: Cada hito MUST revelarse con una animación al entrar en pantalla y mostrar año, título, descripción e imagen opcional.
- **FR-015**: La línea temporal MUST contener al menos 10 hitos ficticios y verosímiles entre 2011 y 2026.

**Trabaja con nosotros**

- **FR-016**: La página MUST presentar cultura, valores y beneficios de la empresa.
- **FR-017**: La página MUST listar al menos 6 vacantes con título, área, ubicación y tipo de jornada, filtrables por área.
- **FR-018**: Cada vacante MUST tener un detalle con responsabilidades, requisitos e instrucciones para postularse.

**Contacto**

- **FR-019**: La página MUST mostrar contactos por departamento (general, prensa, comercial, talento) y las direcciones de las sedes.
- **FR-020**: El formulario MUST validar en el navegador nombre (obligatorio), email (obligatorio, formato válido), motivo (obligatorio, lista cerrada) y mensaje (obligatorio, 20–2000 caracteres), mostrando errores accesibles.
- **FR-021**: Al enviar con datos válidos, el sitio MUST abrir el cliente de correo del visitante con destinatario (según motivo), asunto y cuerpo prerrellenados, y mostrar la dirección de correo como alternativa si no se abre ningún cliente.
- **FR-022**: El sitio MUST NOT almacenar ni transmitir datos personales a ningún servicio; debe informarlo junto al formulario.

### Key Entities

- **Hito**: año (y mes opcional), título, descripción breve, categoría (lanzamiento, financiación, infraestructura, misión), imagen opcional.
- **Vacante**: identificador, título, área (Ingeniería, Operaciones, Software, Negocio), ubicación, tipo de jornada, resumen, responsabilidades, requisitos.
- **Sede**: nombre, dirección, función.
- **Contacto departamental**: departamento, email, descripción.
- **Cifra clave**: valor, unidad, etiqueta (p. ej. "37 satélites en órbita").

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En una conexión móvil 4G simulada, el contenido principal de la portada es visible en menos de 2,5 s y la página es interactiva sin retrasos perceptibles (< 200 ms de respuesta a la interacción).
- **SC-002**: Ninguna página presenta desplazamientos de diseño visibles durante la carga (puntuación de estabilidad ≤ 0,1).
- **SC-003**: Las animaciones se mantienen fluidas (≈ 60 fps) durante el scroll en un portátil de gama media.
- **SC-004**: Las cuatro páginas obtienen ≥ 90 en auditorías automáticas de rendimiento, accesibilidad, buenas prácticas y SEO.
- **SC-005**: El peso total transferido en la carga inicial de la portada es inferior a 1,5 MB.
- **SC-006**: Un visitante puede llegar desde la portada a cualquier otra página en un solo clic y completar el formulario de contacto en menos de 2 minutos.
- **SC-007**: El 100 % de los recorridos principales (navegación, línea temporal, filtro de vacantes, validación del formulario) quedan cubiertos por pruebas automatizadas que pasan.

## Assumptions

- El sitio se publica en GitHub Pages bajo la URL del repositorio (subruta), sin dominio propio por ahora.
- No se usa el backend existente del repositorio para esta funcionalidad; queda intacto. Esto es coherente con la constitución, que no obliga a usarlo.
- El contenido es solo en español; la internacionalización queda fuera de alcance.
- No hay gestor de contenidos: los datos (hitos, vacantes, contactos) se mantienen como contenido estático del repositorio.
- No se incluyen analítica, cookies ni seguimiento, por lo que no se requiere banner de consentimiento.
- La candidatura a vacantes se canaliza por email (enlace de correo prerrellenado con la referencia de la vacante), igual que el formulario de contacto.
- El cielo estrellado se genera de forma procedural (no es una imagen) para cumplir los objetivos de rendimiento; la Tierra oscurecida sí es una imagen generada por IA.
- Las imágenes generadas por IA se optimizan (formatos modernos y tamaños adaptados) antes de publicarse.
- La publicación automática en GitHub Pages desde la rama principal forma parte del alcance; la integración en `main` requiere que las pruebas pasen.
