import { ResponsiveImage } from "@/components/responsive-image";
import { Starfield } from "@/components/home/starfield";
import { SiteHeader } from "@/components/layout/site-header";
import { Capabilities } from "@/components/home/capabilities";
import { KeyFigures } from "@/components/home/key-figures";
import { company } from "@/content/company";
import Link from "next/link";

export default function Page() {
  return (
    <main id="contenido">
      <section className="hero-plate-stage" aria-label="Meridian Orbital">
        <Starfield className="r-starfield-ground starfield-canvas" />
        <SiteHeader overlay />
        <div className="r-orbital-path" aria-hidden="true" />
        <p className="r-hero-eyebrow hero-eyebrow">Exploración espacial · Desde 2011</p>
        <h1 className="r-hero-headline hero-headline">
          <span>Acceso al espacio,</span>
          <span>desde Europa.</span>
        </h1>
        <p className="r-hero-description hero-description">
          Diseñamos acceso orbital fiable y servicios espaciales útiles desde Europa.
        </p>
        <Link className="r-primary-project-action hero-primary-action" href="/contacto/">
          Hablemos de tu proyecto
        </Link>
        <Link className="r-trajectory-action hero-secondary-action" href="/trayectoria/">
          Explora la trayectoria
        </Link>
        <p className="r-orbital-coordinates hero-coordinates" aria-label="40 grados 25 minutos norte, 3 grados 42 minutos oeste; órbita baja terrestre">
          40°25′ N · 3°42′ O / ÓRBITA LEO
        </p>
        <ResponsiveImage
          className="r-earth-horizon"
          name="hero-earth"
          alt=""
          sizes="100vw"
          priority
          plateSrc="/plates/hero-earth.png"
        />
        <ResponsiveImage
          className="capability-strip-image capability-strip-image--launcher"
          name="cap-launchers"
          plateSrc="/plates/cap-launchers.png"
        />
        <ResponsiveImage
          className="capability-strip-image capability-strip-image--satellite"
          name="cap-satellites"
          plateSrc="/plates/cap-satellites.png"
        />
        <ResponsiveImage
          className="capability-strip-image capability-strip-image--services"
          name="cap-orbital-services"
          plateSrc="/plates/cap-orbital-services.png"
        />
        <div className="hero-fold-caption" id="capacidades">
          <p className="r-fold-caption hero-fold-caption__title">Ingeniería orbital con propósito.</p>
        </div>
      </section>
      <Capabilities />
      <KeyFigures />
      <section className="home-mission content-width">
        <p className="page-banner__eyebrow">La misión</p>
        <h2>{company.mission}</h2>
        <p>{company.fictionalNotice}</p>
      </section>
      <section className="home-contact-cta">
        <p>¿Tienes una historia que merece llegar más lejos?</p>
        <Link href="/contacto/">Hablemos de tu proyecto</Link>
      </section>
    </main>
  );
}