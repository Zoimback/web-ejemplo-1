"use client";

import Link from "next/link";
import { useState } from "react";
import { jobAreaLabels, type JobOpening } from "@/content/jobs";
import type { JobArea } from "@/content/company";

type JobListProps = {
  jobs: JobOpening[];
};

const areas: (JobArea | "todas")[] = ["todas", "ingenieria", "operaciones", "software", "negocio"];

export function JobList({ jobs }: JobListProps) {
  const [selectedArea, setSelectedArea] = useState<JobArea | "todas">("todas");
  const filteredJobs = selectedArea === "todas" ? jobs : jobs.filter(({ area }) => area === selectedArea);

  return (
    <div className="job-list">
      <div className="job-filters" role="group" aria-label="Filtrar por área">
        {areas.map((area) => (
          <button
            key={area}
            type="button"
            aria-pressed={selectedArea === area}
            onClick={() => setSelectedArea(area)}
          >
            {area === "todas" ? "Todas" : jobAreaLabels[area]}
          </button>
        ))}
      </div>
      <p className="job-count" role="status" aria-live="polite">
        {filteredJobs.length} {filteredJobs.length === 1 ? "vacante" : "vacantes"}
      </p>
      {filteredJobs.length > 0 ? (
        <div className="job-list__items">
          {filteredJobs.map((job) => (
            <article className="job-card" data-testid="job-card" key={job.slug}>
              <p className="job-card__area">{jobAreaLabels[job.area]}</p>
              <h3>{job.title}</h3>
              <p className="job-card__summary">{job.summary}</p>
              <div className="job-card__meta">
                <span>{job.location}</span>
                <span>{job.employment}</span>
              </div>
              <Link href={`/trabaja-con-nosotros/${job.slug}/`}>Ver vacante</Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="job-empty">
          <p>No hay vacantes en esta área en este momento.</p>
          <button type="button" onClick={() => setSelectedArea("todas")}>Ver todas</button>
        </div>
      )}
    </div>
  );
}