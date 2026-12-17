import './Section.css';

/**
 * Envoltorio reutilizable para cada sección de la página.
 *
 * @param {string}  id        Ancla usada por la navegación.
 * @param {boolean} alt       Fondo blanco con bordes (alterna con el fondo gris).
 * @param {string}  eyebrow   Etiqueta pequeña en mayúsculas sobre el título.
 * @param {string}  title     Título de la sección (h2).
 * @param {string}  intro     Párrafo opcional bajo el título.
 */
export default function Section({ id, alt = false, eyebrow, title, intro, children }) {
  const titleId = title ? `${id}-titulo` : undefined;

  return (
    <section
      id={id}
      className={`section${alt ? ' section--alt' : ''}`}
      aria-labelledby={titleId}
    >
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && (
          <h2 id={titleId} className="section__title">
            {title}
          </h2>
        )}
        {intro && <p className="section__intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
