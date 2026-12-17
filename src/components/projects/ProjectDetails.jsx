/**
 * Ficha del proyecto: problema, datos, proceso, resultado y herramientas.
 * Se usa <dl> porque son pares etiqueta/valor.
 */
export default function ProjectDetails({ project }) {
  const rows = [
    { label: 'Problema de negocio', value: project.problem },
    { label: 'Datos usados', value: project.data_used },
    { label: 'Proceso', value: project.process },
    { label: project.result_label || 'Hallazgos', value: project.result },
    { label: 'Herramientas', value: project.tools },
  ];

  return (
    <dl className="project-details">
      {rows
        .filter((row) => row.value)
        .map((row) => (
          <div key={row.label}>
            <dt className="project-details__label">{row.label}</dt>
            <dd className="project-details__value">{row.value}</dd>
          </div>
        ))}
    </dl>
  );
}
