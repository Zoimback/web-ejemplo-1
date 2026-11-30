import type { ImageName } from "@/content/images";

export type MilestoneCategory =
  | "fundacion"
  | "financiacion"
  | "infraestructura"
  | "lanzamiento"
  | "mision";

export type Milestone = {
  id: string;
  year: number;
  month?: number;
  title: string;
  description: string;
  category: MilestoneCategory;
  image?: ImageName;
};

export const milestones: Milestone[] = [
  {
    id: "fundacion-madrid",
    year: 2011,
    month: 5,
    title: "Una idea toma forma",
    description: "Un pequeño equipo de ingeniería funda Meridian Orbital en Madrid para diseñar sistemas de lanzamiento ligeros y operaciones espaciales útiles.",
    category: "fundacion",
    image: "hito-2011-fundacion",
  },
  {
    id: "capital-semilla",
    year: 2012,
    month: 9,
    title: "Primer capital semilla",
    description: "Una ronda inicial financia el banco de pruebas y los primeros estudios de propulsión para la familia de lanzadores Altair.",
    category: "financiacion",
  },
  {
    id: "ensayo-motor-vega-m",
    year: 2014,
    month: 4,
    title: "El motor Vega-M enciende por primera vez",
    description: "El equipo completa el primer ensayo estático de un prototipo de motor líquido y valida los sensores de su banco de pruebas.",
    category: "lanzamiento",
    image: "hito-2014-motor",
  },
  {
    id: "centro-toulouse",
    year: 2016,
    month: 2,
    title: "Nuevo centro de integración en Toulouse",
    description: "La compañía abre un centro de integración para ensamblar, verificar y ensayar las plataformas de observación terrestre Kestrel.",
    category: "infraestructura",
  },
  {
    id: "primer-satelite-kestrel",
    year: 2017,
    month: 11,
    title: "Kestrel-0 viaja en vuelo compartido",
    description: "El primer demostrador tecnológico de la plataforma Kestrel alcanza órbita en una misión compartida y transmite sus primeras telemetrías.",
    category: "mision",
    image: "hito-2017-primer-satelite",
  },
  {
    id: "acuerdo-observacion",
    year: 2018,
    month: 6,
    title: "Acuerdo para datos de observación",
    description: "Un programa europeo ficticio selecciona la plataforma Kestrel para estudiar revisitas frecuentes y productos de datos abiertos.",
    category: "mision",
  },
  {
    id: "primer-lanzamiento-altair",
    year: 2019,
    month: 8,
    title: "Primer lanzamiento orbital de Altair",
    description: "El lanzador ligero Altair completa su primer vuelo de demostración y coloca una carga de prueba en una órbita terrestre baja.",
    category: "lanzamiento",
    image: "hito-2019-primer-lanzamiento",
  },
  {
    id: "serie-b",
    year: 2020,
    month: 10,
    title: "Financiación para ampliar operaciones",
    description: "Una ronda de inversión de crecimiento permite construir una segunda línea de integración y preparar vuelos de calificación.",
    category: "financiacion",
  },
  {
    id: "kestrel-1-operativo",
    year: 2021,
    month: 3,
    title: "Kestrel-1 inicia operaciones",
    description: "La primera plataforma Kestrel completa su puesta en servicio y empieza a producir observaciones experimentales de costas y cultivos.",
    category: "mision",
  },
  {
    id: "recuperacion-altair",
    year: 2022,
    month: 7,
    title: "Primera recuperación de una etapa",
    description: "Un vuelo de prueba valida la secuencia de descenso y recuperación marina de la primera etapa reutilizable de Altair.",
    category: "lanzamiento",
    image: "hito-2022-reutilizacion",
  },
  {
    id: "primer-servicio-hermes",
    year: 2023,
    month: 5,
    title: "Hermes realiza su primer servicio orbital",
    description: "El remolcador Hermes despliega una carga secundaria y completa una operación de proximidad con un satélite de ensayo.",
    category: "mision",
  },
  {
    id: "plataforma-lanzamiento",
    year: 2024,
    month: 9,
    title: "Infraestructura de lanzamiento ampliada",
    description: "La empresa incorpora una instalación de preparación de cargas junto a un puerto europeo para reducir tiempos de campaña.",
    category: "infraestructura",
  },
  {
    id: "constelacion-kestrel",
    year: 2025,
    month: 6,
    title: "Ocho satélites Kestrel en formación",
    description: "La constelación demostrativa alcanza ocho unidades operativas y coordina adquisiciones para mejorar la frecuencia de revisita.",
    category: "mision",
    image: "hito-2025-constelacion",
  },
  {
    id: "cierre-demo-2026",
    year: 2026,
    month: 1,
    title: "Una nueva etapa de servicios",
    description: "Meridian presenta una generación revisada de servicios de lanzamiento y operación orbital para responder a nuevas cargas europeas.",
    category: "lanzamiento",
  },
];