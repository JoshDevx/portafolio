/**
 * Encabezado de sección: etiqueta + título h2 + introducción opcional.
 * El id del h2 es `${id}-titulo`, que la <section> usa en aria-labelledby.
 */
export default function SectionHeader({ id, eyebrow, title, intro }) {
  return (
    <>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={`${id}-titulo`} className="section__title">
        {title}
      </h2>
      {intro && <p className="section__intro">{intro}</p>}
    </>
  );
}
