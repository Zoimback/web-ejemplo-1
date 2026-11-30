# Plantilla de web full-stack con IA

Base reutilizable para desarrollar webs con GitHub Copilot en Visual Studio Code. Incluye una aplicación Next.js, una API independiente, pruebas por capa y un flujo SDD de Spec Kit.

## Meridian Orbital

Este repositorio también contiene una web demostrativa de Meridian Orbital, una empresa espacial ficticia. Sus cifras, hitos, vacantes, personas y sedes son contenido inventado y no representan resultados reales. La web es una exportación estática de Next.js, preparada para GitHub Pages bajo `/web-ejemplo-1/`; no usa backend, analítica ni almacenamiento de datos.

Las imágenes originales se guardan en `frontend/assets/images/`. Para los nombres exactos, prompts, medidas y encuadres consulta [image-prompts.md](specs/001-space-company-site/image-prompts.md). El build las convierte a AVIF/WebP y genera PNG de compatibilidad; los archivos derivados bajo `frontend/public/` no se versionan.

Desarrollo local:

```powershell
npm install --legacy-peer-deps
npm run dev:frontend
```

Para probar la exportación bajo la subruta de Pages:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/web-ejemplo-1"
$env:NEXT_PUBLIC_SITE_URL="https://zoimback.github.io/web-ejemplo-1"
npm run build --workspace @web-template/frontend
npm run preview --workspace @web-template/frontend
```

La vista previa se sirve en `http://localhost:4173/web-ejemplo-1/`. El workflow `Deploy GitHub Pages` publica `main`; en GitHub configura **Settings → Pages → Build and deployment → Source: GitHub Actions**. Los tests E2E construyen y prueban la exportación bajo la misma subruta.

## Empezar

Requisitos: Node.js 22.12 o posterior, npm y Visual Studio Code con GitHub Copilot.

```powershell
npm install --legacy-peer-deps
npm run dev:backend
```

En otra terminal:

```powershell
npm run dev:frontend
```

La web queda en `http://localhost:3000` y la API en `http://localhost:4000/health`.

El flag `--legacy-peer-deps` evita un fallo del resolvedor Arborist de npm observado con npm 11.3 en esta configuración. Usa la misma opción para `npm ci` y conserva `package-lock.json` en los cambios de dependencias.

## Estructura

```text
frontend/                 Next.js, React y TypeScript
  src/app/                Rutas y estilos globales
  src/components/          Componentes de interfaz
  tests/unit/              Pruebas de componentes
  tests/e2e/               Pruebas de navegador con Playwright
backend/                  API Node.js con Fastify y TypeScript
  src/                     Aplicación HTTP y arranque del servidor
  tests/unit/              Pruebas unitarias de la API
.github/skills/            Skills generales y flujos SDD para Copilot
.github/instructions/      Instrucciones compartidas por tipo de archivo
.specify/                  Plantillas, scripts y constitución SDD
```

## Comandos

```powershell
npm run lint
npm test
npm run build
npm run test:e2e
```

La primera ejecución de Playwright puede necesitar instalar Chromium con `npx playwright install chromium`.

## Desarrollo guiado por especificaciones

Para una funcionalidad nueva, usa las skills de Copilot en este orden y revisa cada artefacto antes de avanzar:

1. `/speckit-specify` define el problema, el alcance y los criterios de aceptación.
2. `/speckit-clarify` resuelve ambigüedades importantes cuando haga falta.
3. `/speckit-plan` decide el enfoque técnico compatible con esta arquitectura.
4. `/speckit-tasks` desglosa el trabajo; `/speckit-analyze` comprueba coherencia.
5. `/speckit-implement` ejecuta las tareas acordadas.
6. `/speckit-converge` busca trabajo pendiente respecto a la especificación.

Para arreglos pequeños, usa un flujo de diagnóstico y verificación proporcionado al cambio; no hace falta crear una especificación de funcionalidad artificial.

## Skills de Copilot incluidas

- `next-bundle-optimizer`: analizar tamaño y carga inicial de bundles Next.js.
- `playwright-cli`: interactuar con la web y apoyar pruebas de navegador. En esta plantilla usa `npx playwright cli <comando>` para ejecutar el CLI local, por ejemplo `npx playwright cli open http://localhost:3000`.
- `modern-web-guidance`: consultar guías de APIs web, accesibilidad y rendimiento actuales.
- `impeccable`: diseñar, revisar y mejorar interfaces.
- `security-audit`: análisis defensivo de seguridad, sujeto a las restricciones de aislamiento descritas por la skill.
- `caveman`: modo opcional de respuestas concisas; actívalo solo cuando resulte útil.

Las skills están copiadas en `.github/skills/` para que viajen con cada repositorio. Sus fuentes y licencias se documentan en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); `.github/skills-lock.json` registra las revisiones fijadas para las instaladas mediante Skills CLI.

La skill `next-dev-loop` no se incluye: requiere `agent-browser`, que duplica el flujo Playwright adoptado aquí. Impeccable se incluye sin activar sus hooks automáticos. Sus comandos pueden descargar un motor local verificado al primer uso.

## Publicar como plantilla de GitHub

Sube este repositorio y, en GitHub, abre **Settings → General → Template repository** y activa **Template repository**. Después, cada proyecto nuevo puede crearse con **Use this template**.

Al crear un proyecto, cambia los nombres de paquete `@web-template/*`, el título y los textos de ejemplo. Define la base de datos, autenticación, contratos de API y despliegue según los requisitos reales, no por defecto.