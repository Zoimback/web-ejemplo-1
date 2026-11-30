import { milestones } from "@/content/milestones";
import { ResponsiveImage } from "@/components/responsive-image";
import { TimelineFallback } from "@/components/timeline/timeline-fallback";
import styles from "@/components/timeline/timeline.module.css";

const categoryLabels = {
  fundacion: "Fundación",
  financiacion: "Financiación",
  infraestructura: "Infraestructura",
  lanzamiento: "Lanzamiento",
  mision: "Misión",
} as const;

export function Timeline() {
  return (
    <section className={styles.timeline} aria-label="Hitos de Meridian Orbital">
      <TimelineFallback />
      <div className={styles.axisLabel}>MERIDIAN ORBITAL · 2011—2026</div>
      <div className={styles.trackLayer} aria-hidden="true">
        <span className={styles.track} />
        <span className={styles.progress} data-testid="timeline-progress" />
      </div>
      <ol className={styles.list} id="trayectoria-timeline">
        {milestones.map((milestone, index) => (
          <li className={styles.milestone} data-testid="milestone" key={milestone.id}>
            <span className={styles.marker} aria-hidden="true" />
            <div className={styles.meta}>
              <time dateTime={`${milestone.year}${milestone.month ? `-${String(milestone.month).padStart(2, "0")}` : ""}`}>
                {milestone.year}
              </time>
              <span>{categoryLabels[milestone.category]}</span>
            </div>
            <h2>{milestone.title}</h2>
            <p>{milestone.description}</p>
            {milestone.image && (
              <ResponsiveImage
                className={styles.image}
                name={milestone.image}
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            )}
            <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}