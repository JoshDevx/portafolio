import Section from '../ui/Section.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { ABOUT } from '../../data/about.js';
import './About.css';

/** Sección "Sobre mí": texto a la izquierda y tarjetas de puntos fuertes a la derecha. */
export default function About() {
  return (
    <Section id="sobre-mi" alt>
      <div className="about">
        <div>
          <SectionHeader id="sobre-mi" eyebrow={ABOUT.eyebrow} title={ABOUT.title} />
          {ABOUT.paragraphs.map((text) => (
            <p key={text} className="about__paragraph">
              {text}
            </p>
          ))}
        </div>

        <ul className="about__highlights">
          {ABOUT.highlights.map((item) => (
            <li key={item.title} className="highlight lift">
              <h3 className="highlight__title">{item.title}</h3>
              <p className="highlight__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
