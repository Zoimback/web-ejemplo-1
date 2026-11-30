import type { JobArea } from "@/content/company";

export type JobOpening = {
  slug: string;
  reference: string;
  title: string;
  area: JobArea;
  location: string;
  employment: "Jornada completa" | "Media jornada" | "Prácticas";
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobAreaLabels: Record<JobArea, string> = {
  ingenieria: "Ingeniería",
  operaciones: "Operaciones",
  software: "Software",
  negocio: "Negocio",
};

export const jobs: JobOpening[] = [
  {
    slug: "ingeniero-propulsion",
    reference: "MO-2026-001",
    title: "Ingeniero/a de propulsión",
    area: "ingenieria",
    location: "Madrid",
    employment: "Jornada completa",
    summary: "Diseña y verifica subsistemas de propulsión para el vehículo Altair.",
    responsibilities: ["Definir requisitos de subsistemas", "Preparar campañas de ensayo", "Analizar telemetría y cerrar informes técnicos"],
    requirements: ["Grado en ingeniería aeroespacial o mecánica", "Experiencia en sistemas de propulsión", "Inglés técnico escrito y hablado"],
  },
  {
    slug: "ingeniero-gnc",
    reference: "MO-2026-002",
    title: "Ingeniero/a GNC",
    area: "ingenieria",
    location: "Toulouse",
    employment: "Jornada completa",
    summary: "Desarrolla navegación, guiado y control para operaciones en órbita baja.",
    responsibilities: ["Modelar dinámicas de vuelo", "Validar algoritmos en simulación", "Apoyar revisiones de diseño y seguridad"],
    requirements: ["Formación en automática o aeroespacial", "Experiencia con simulación numérica", "Capacidad para documentar decisiones de ingeniería"],
  },
  {
    slug: "tecnico-integracion-ait",
    reference: "MO-2026-003",
    title: "Técnico/a de integración AIT",
    area: "operaciones",
    location: "Toulouse",
    employment: "Jornada completa",
    summary: "Integra y verifica plataformas satelitales en el centro de Toulouse.",
    responsibilities: ["Preparar bancos y útiles de integración", "Ejecutar procedimientos de verificación", "Registrar incidencias y resultados"],
    requirements: ["Formación técnica en electrónica o mecánica", "Experiencia de laboratorio o sala limpia", "Rigor con procedimientos y trazabilidad"],
  },
  {
    slug: "operador-mision",
    reference: "MO-2026-004",
    title: "Operador/a de misión",
    area: "operaciones",
    location: "Madrid",
    employment: "Jornada completa",
    summary: "Coordina turnos y procedimientos de operaciones para misiones de demostración.",
    responsibilities: ["Preparar planes diarios de operaciones", "Supervisar telemetría durante ventanas de misión", "Coordinar respuesta a anomalías"],
    requirements: ["Experiencia en operaciones 24/7 o sistemas críticos", "Disponibilidad para turnos planificados", "Comunicación clara bajo presión"],
  },
  {
    slug: "ingeniero-software-vuelo",
    reference: "MO-2026-005",
    title: "Ingeniero/a de software de vuelo",
    area: "software",
    location: "Remoto (UE)",
    employment: "Jornada completa",
    summary: "Implementa software verificable para computadores de vuelo y cargas útiles.",
    responsibilities: ["Desarrollar módulos de software embebido", "Diseñar pruebas unitarias e integración", "Participar en revisiones de código y requisitos"],
    requirements: ["Experiencia con C++ o Rust embebido", "Conocimientos de pruebas y análisis estático", "Interés por sistemas de alta fiabilidad"],
  },
  {
    slug: "desarrollador-segmento-terreno",
    reference: "MO-2026-006",
    title: "Desarrollador/a de segmento terreno",
    area: "software",
    location: "Madrid",
    employment: "Jornada completa",
    summary: "Construye herramientas para planificar misiones y distribuir productos de datos.",
    responsibilities: ["Desarrollar interfaces para operadores", "Integrar servicios de catálogo y telemetría", "Mejorar observabilidad y automatización"],
    requirements: ["Experiencia con TypeScript y APIs web", "Práctica con bases de datos", "Cuidado por accesibilidad y experiencia de usuario"],
  },
  {
    slug: "responsable-alianzas-institucionales",
    reference: "MO-2026-007",
    title: "Responsable de alianzas institucionales",
    area: "negocio",
    location: "Madrid",
    employment: "Jornada completa",
    summary: "Desarrolla colaboraciones con organismos, universidades y socios industriales.",
    responsibilities: ["Identificar oportunidades de colaboración", "Preparar propuestas y acuerdos", "Coordinar interlocución con equipos técnicos"],
    requirements: ["Experiencia en desarrollo de negocio B2B", "Español e inglés profesionales", "Capacidad para traducir necesidades técnicas a propuestas"],
  },
  {
    slug: "practicas-analisis-mision",
    reference: "MO-2026-008",
    title: "Prácticas en análisis de misión",
    area: "ingenieria",
    location: "Toulouse",
    employment: "Prácticas",
    summary: "Apoya análisis de órbita, rendimiento y planificación de cargas secundarias.",
    responsibilities: ["Preparar análisis preliminares de misión", "Mantener notebooks técnicos versionados", "Resumir resultados para revisiones"],
    requirements: ["Estudios universitarios de ingeniería o física", "Conocimientos básicos de mecánica orbital", "Curiosidad y atención al detalle"],
  },
];

export const cultureValues = [
  { title: "Rigor técnico", description: "Las decisiones se documentan, se revisan y se contrastan con ensayo." },
  { title: "Trabajo entre disciplinas", description: "Ingeniería, operaciones y producto diseñan juntos desde el principio." },
  { title: "Responsabilidad orbital", description: "Planificamos cada misión pensando en su ciclo de vida completo." },
];

export const benefits = [
  "Presupuesto anual para formación",
  "Horario flexible y trabajo híbrido",
  "Seguro médico y bienestar",
  "Apoyo para movilidad internacional",
  "Tiempo reservado para revisión técnica",
  "Vacaciones ampliadas por antigüedad",
];