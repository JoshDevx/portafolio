import Section from '../ui/Section.jsx';
import { EXPERIENCE } from '../../data/experience.js';
import './Experience.css';

/** Sección "Experiencia": un bloque por puesto con sus logros. */
export default function Experience() {
  return (
    <Section id="experiencia" alt eyebrow="Experiencia" title="Dónde he aplicado datos">
      <ol className="jobs">
        {EXPERIENCE.map((job) => (
          <li key={job.role + job.period} className="job">
            <div className="job__header">
              <div>
                <h3 className="job__role">{job.role}</h3>
                <p className="job__company">{job.company}</p>
              </div>
              <p className="job__period">{job.period}</p>
            </div>

            {job.award && (
              <p className="job__award">
                <span className="job__award-label">Reconocimiento</span>
                {job.award}
              </p>
            )}

            <ul className="job__achievements">
              {job.achievements.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
