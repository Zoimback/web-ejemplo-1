import Link from "next/link";
import { departmentContacts } from "@/content/company";
import type { JobOpening } from "@/content/jobs";
import { buildMailtoUrl } from "@/lib/mailto";

type JobDetailProps = {
  job: JobOpening;
};

export function JobDetail({ job }: JobDetailProps) {
  const talentEmail = departmentContacts.find(({ reason }) => reason === "talento")!.email;
  const applicationUrl = buildMailtoUrl({
    to: talentEmail,
    subject: `Candidatura ${job.reference} — ${job.title}`,
    body: `Hola,\r\n\r\nMe gustaría presentar mi candidatura para ${job.title} (${job.reference}).\r\n\r\nNombre: [tu nombre]\r\nEnlace al CV: [añade tu enlace]\r\n`,
  });

  return (
    <article className="job-detail content-width">
      <Link className="job-detail__back" href="/trabaja-con-nosotros/">← Todas las vacantes</Link>
      <p className="job-card__area">{job.reference} · {job.area}</p>
      <h1>{job.title}</h1>
      <p className="job-detail__summary">{job.summary}</p>
      <div className="job-detail__meta">
        <span>{job.location}</span><span>{job.employment}</span>
      </div>
      <div className="job-detail__body">
        <section>
          <h2>Responsabilidades</h2>
          <ul>{job.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2>Requisitos</h2>
          <ul>{job.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <a className="project-action" href={applicationUrl}>Enviar candidatura</a>
      <p className="fiction-note">Empresa y vacantes ficticias. Esta página no guarda tus datos.</p>
    </article>
  );
}