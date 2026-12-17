/** Cifra clave del proyecto, destacada en color de acento. */
export default function ProjectImpact({ value, label }) {
  if (!value) return null;

  return (
    <p className="project-impact">
      <strong className="project-impact__value">{value}</strong>
      {label && <span className="project-impact__label">{label}</span>}
    </p>
  );
}
