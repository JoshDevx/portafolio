import SectionHeader from './SectionHeader.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import './Section.css';

/**
 * Envoltorio reutilizable para cada sección de la página.
 *
 * @param {string}  id      Ancla usada por la navegación.
 * @param {boolean} alt     Fondo blanco con bordes (alterna con el fondo gris).
 * @param {string}  eyebrow Etiqueta pequeña en mayúsculas sobre el título.
 * @param {string}  title   Título (h2). Si se omite, la sección dibuja su propio
 *                          <SectionHeader> dentro de su layout (p. ej. Sobre mí).
 * @param {string}  intro   Párrafo opcional bajo el título.
 */
export default function Section({ id, alt = false, eyebrow, title, intro, children }) {
  const revealRef = useReveal();

  return (
    <section
      id={id}
      className={`section${alt ? ' section--alt' : ''}`}
      aria-labelledby={`${id}-titulo`}
    >
      <div ref={revealRef} className="container reveal">
        {title && <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />}
        {children}
      </div>
    </section>
  );
}
