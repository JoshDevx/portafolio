import Section from '../ui/Section.jsx';
import TagList from '../ui/TagList.jsx';
import { SKILLS, SKILLS_INTRO, SKILLS_LEARNING } from '../../data/skills.js';
import './Skills.css';

/** Sección "Habilidades": una tarjeta por área con sus herramientas. */
export default function Skills() {
  return (
    <Section
      id="habilidades"
      eyebrow="Habilidades"
      title="Herramientas que uso en mi trabajo"
      intro={SKILLS_INTRO}
    >
      <ul className="skills">
        {SKILLS.map((skill) => (
          <li key={skill.name} className="skill lift">
            <h3 className="skill__name">{skill.name}</h3>
            <p className="skill__level">{skill.level}</p>
            <TagList tags={skill.tags} label={`Detalle de ${skill.name}`} />
          </li>
        ))}
      </ul>

      <p className="skills__learning">{SKILLS_LEARNING}</p>
    </Section>
  );
}
