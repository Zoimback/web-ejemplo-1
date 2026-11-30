import { keyFigures } from "@/content/company";
import { StatCounter } from "@/components/home/stat-counter";

export function KeyFigures() {
  return (
    <section className="home-figures">
      <div className="content-width">
        <header className="section-heading">
          <p className="page-banner__eyebrow">Datos ficticios · Años de demostración</p>
          <h2>La misión, en cifras.</h2>
        </header>
        <dl className="home-figures__list">
          {keyFigures.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.label}</dt>
              <dd><StatCounter figure={figure} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}