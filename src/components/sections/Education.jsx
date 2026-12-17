import Section from '../ui/Section.jsx';
import { STUDIES, CERTIFICATIONS } from '../../data/education.js';
import './Education.css';

/** Sección "Formación": estudios formales y cursos/certificaciones. */
export default function Education() {
  return (
    <Section id="formacion" alt eyebrow="Formación" title="Estudios y aprendizaje continuo">
      <div className="education">
        {STUDIES.map((study) => (
          <article key={study.title} className="study">
            <p className="study__status">{study.status}</p>
            <h3 className="study__title">{study.title}</h3>
            <p className="study__institution">{study.institution}</p>
            <p className="study__description">{study.description}</p>
          </article>
        ))}

        {/* Tarjeta ancha: las certificaciones no caben en una columna estrecha */}
        <article className="study study--wide" aria-labelledby="certificaciones-titulo">
          <p className="study__status">Cursos y certificaciones</p>
          <h3 id="certificaciones-titulo" className="study__title">
            Aprendizaje continuo en datos
          </h3>
          <ul className="certs">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name} className="cert">
                <span className="cert__name">{cert.name}</span>
                <span className="cert__meta">
                  {cert.issuer} · {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
