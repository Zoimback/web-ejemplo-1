import type { ImageName } from "@/content/images";

export type ContactReason = "general" | "prensa" | "comercial" | "talento";
export type JobArea = "ingenieria" | "operaciones" | "software" | "negocio";

export type Site = {
  name: string;
  city: string;
  address: string;
  role: string;
};

export type DepartmentContact = {
  reason: ContactReason;
  label: string;
  email: string;
  description: string;
};

export type KeyFigure = {
  value: number;
  suffix?: string;
  label: string;
};

export type Capability = {
  id: "lanzadores" | "satelites" | "servicios-orbitales";
  title: string;
  description: string;
  image: ImageName;
};

export const company = {
  name: "Meridian Orbital",
  legalName: "Meridian Orbital S.L.",
  founded: 2011,
  mission:
    "Diseñamos acceso orbital fiable y servicios espaciales útiles desde Europa.",
  fictionalNotice: "Empresa ficticia: datos y trayectoria creados con fines demostrativos.",
};

export const sites: Site[] = [
  {
    name: "Sede central",
    city: "Madrid",
    address: "Calle de la Innovación 18, 28022 Madrid, España",
    role: "Dirección, ingeniería de sistemas y operaciones comerciales.",
  },
  {
    name: "Centro de integración",
    city: "Toulouse",
    address: "Allée des Orbites 6, 31400 Toulouse, Francia",
    role: "Integración, verificación y ensayos de plataformas espaciales.",
  },
];

export const departmentContacts: DepartmentContact[] = [
  {
    reason: "general",
    label: "Información general",
    email: "hola@meridian-orbital.example",
    description: "Consultas generales sobre Meridian Orbital.",
  },
  {
    reason: "prensa",
    label: "Prensa",
    email: "prensa@meridian-orbital.example",
    description: "Solicitudes de prensa, entrevistas y material corporativo.",
  },
  {
    reason: "comercial",
    label: "Desarrollo comercial",
    email: "alianzas@meridian-orbital.example",
    description: "Colaboraciones, clientes institucionales y acuerdos comerciales.",
  },
  {
    reason: "talento",
    label: "Talento",
    email: "talento@meridian-orbital.example",
    description: "Vacantes, prácticas y consultas sobre el equipo.",
  },
];

export const keyFigures: KeyFigure[] = [
  { value: 37, label: "satélites en órbita" },
  { value: 24, label: "lanzamientos" },
  { value: 410, label: "personas en el equipo" },
  { value: 96, suffix: "%", label: "misiones completadas con éxito" },
];

export const capabilities: Capability[] = [
  {
    id: "lanzadores",
    title: "Lanzadores reutilizables",
    description:
      "Altair conecta cargas ligeras con órbitas precisas mediante una arquitectura diseñada para recuperar y volver a volar.",
    image: "cap-launchers",
  },
  {
    id: "satelites",
    title: "Satélites de observación",
    description:
      "La plataforma Kestrel convierte instrumentación compacta en observaciones frecuentes para comprender mejor la Tierra.",
    image: "cap-satellites",
  },
  {
    id: "servicios-orbitales",
    title: "Servicios en órbita",
    description:
      "El remolcador Hermes facilita transferencias, despliegues y operaciones de proximidad para activos espaciales.",
    image: "cap-orbital-services",
  },
];