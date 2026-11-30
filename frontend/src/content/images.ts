export type ImageName =
  | "logo-mark"
  | "og-image"
  | "hero-earth"
  | "hero-earth-mobile"
  | "cap-launchers"
  | "cap-satellites"
  | "cap-orbital-services"
  | "banner-trayectoria"
  | "banner-trabaja"
  | "banner-contacto"
  | "hito-2011-fundacion"
  | "hito-2014-motor"
  | "hito-2017-primer-satelite"
  | "hito-2019-primer-lanzamiento"
  | "hito-2022-reutilizacion"
  | "hito-2025-constelacion";

export type ImageDefinition = {
  width: number;
  height: number;
  anchor: "centre" | "south";
  widths: number[];
  priority: boolean;
  alt: string;
};

export const images: Record<ImageName, ImageDefinition> = {
  "logo-mark": {
    width: 1024,
    height: 1024,
    anchor: "centre",
    widths: [64, 128],
    priority: true,
    alt: "Meridian Orbital",
  },
  "og-image": {
    width: 1200,
    height: 630,
    anchor: "centre",
    widths: [1200],
    priority: false,
    alt: "La Tierra de noche vista desde la órbita",
  },
  "hero-earth": {
    width: 3840,
    height: 1400,
    anchor: "south",
    widths: [960, 1600, 2560, 3840],
    priority: true,
    alt: "",
  },
  "hero-earth-mobile": {
    width: 1200,
    height: 1800,
    anchor: "south",
    widths: [600, 900, 1200],
    priority: true,
    alt: "",
  },
  "cap-launchers": {
    width: 1600,
    height: 1200,
    anchor: "centre",
    widths: [480, 800, 1200, 1600],
    priority: false,
    alt: "Lanzador reutilizable Altair en la plataforma de lanzamiento al anochecer",
  },
  "cap-satellites": {
    width: 1600,
    height: 1200,
    anchor: "centre",
    widths: [480, 800, 1200, 1600],
    priority: false,
    alt: "Satélite de observación Kestrel en órbita sobre la Tierra",
  },
  "cap-orbital-services": {
    width: 1600,
    height: 1200,
    anchor: "centre",
    widths: [480, 800, 1200, 1600],
    priority: false,
    alt: "Remolcador orbital Hermes aproximándose a un satélite para acoplarse",
  },
  "banner-trayectoria": {
    width: 2400,
    height: 900,
    anchor: "centre",
    widths: [800, 1600, 2400],
    priority: true,
    alt: "Estela de un lanzamiento nocturno sobre el océano",
  },
  "banner-trabaja": {
    width: 2400,
    height: 900,
    anchor: "centre",
    widths: [800, 1600, 2400],
    priority: true,
    alt: "Ingenieros integrando un satélite en una sala limpia",
  },
  "banner-contacto": {
    width: 2400,
    height: 900,
    anchor: "centre",
    widths: [800, 1600, 2400],
    priority: true,
    alt: "Sala de control de misión de noche",
  },
  "hito-2011-fundacion": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Primera oficina de Meridian Orbital en Madrid, 2011",
  },
  "hito-2014-motor": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Primer encendido estático del motor en el banco de pruebas, 2014",
  },
  "hito-2017-primer-satelite": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Primer satélite propio preparado para el lanzamiento, 2017",
  },
  "hito-2019-primer-lanzamiento": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Primer lanzamiento orbital del cohete Altair, 2019",
  },
  "hito-2022-reutilizacion": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Primera recuperación de la primera etapa en una plataforma marina, 2022",
  },
  "hito-2025-constelacion": {
    width: 1200,
    height: 800,
    anchor: "centre",
    widths: [480, 800, 1200],
    priority: false,
    alt: "Constelación de satélites Kestrel en órbita, 2025",
  },
};

export const imageNames = Object.keys(images) as ImageName[];