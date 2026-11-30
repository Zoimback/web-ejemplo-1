import { capabilities, company } from "@/content/company";
import { ResponsiveImage } from "@/components/responsive-image";

export function Capabilities() {
  return (
    <section className="home-capabilities content-width" id="capacidades">
      <header className="section-heading">
        <p className="page-banner__eyebrow">Sistemas · Misiones · Operación</p>
        <h2>Una ruta completa hacia la órbita.</h2>
        <p>{company.fictionalNotice}</p>
      </header>
      <div className="home-capabilities__list">
        {capabilities.map((capability, index) => (
          <article className="home-capability" key={capability.id}>
            <ResponsiveImage
              className="home-capability__image"
              name={capability.image}
              sizes="(min-width: 900px) 34vw, 92vw"
            />
            <div className="home-capability__copy">
              <span className="home-capability__index">0{index + 1}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}