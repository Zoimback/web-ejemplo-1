import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { PageBanner } from "@/components/layout/page-banner";
import { JobList } from "@/components/careers/job-list";
import { benefits, cultureValues, jobs } from "@/content/jobs";

export const metadata: Metadata = {
  title: "Trabaja con nosotros",
  description: "Explora la cultura, los beneficios y las vacantes ficticias de Meridian Orbital.",
};

export default function CareersPage() {
  return (
    <main id="contenido">
      <SiteHeader />
      <PageBanner
        image="banner-trabaja"
        eyebrow="Personas · Ingeniería · Operaciones"
        title="Construyamos lo que viene."
        description="Conoce una cultura de trabajo inventada para mostrar una experiencia de carreras completa y accesible."
      />
      <section className="career-values content-width">
        <div className="section-heading">
          <p className="page-banner__eyebrow">Una misión compartida</p>
          <h2>Por qué Meridian</h2>
        </div>
        <div className="career-values__list">
          {cultureValues.map((value) => (
            <article key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="career-benefits content-width">
        <div className="section-heading">
          <p className="page-banner__eyebrow">Condiciones para hacer buen trabajo</p>
          <h2>Beneficios</h2>
        </div>
        <ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
      </section>
      <section className="career-openings content-width" id="vacantes">
        <div className="section-heading">
          <p className="page-banner__eyebrow">Vacantes abiertas · Contenido ficticio</p>
          <h2>Vacantes abiertas</h2>
        </div>
        <JobList jobs={jobs} />
      </section>
    </main>
  );
}