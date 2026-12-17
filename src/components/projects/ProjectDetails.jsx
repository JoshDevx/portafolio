/**
 * Ficha del proyecto: problema, datos, proceso, resultado y herramientas.
 * Se usa <dl> porque son pares etiqueta/valor.
 *
 * Con `collapsible`, solo quedan a la vista el problema y las herramientas;
 * datos, proceso y resultado se pliegan en un <details> nativo
 * ("Ver detalle"), accesible con teclado y lector de pantalla sin JavaScript.
 */
export default function ProjectDetails({ project, collapsible = false }) {
  const problem = { label: 'Problema de negocio', value: project.problem };
  const tools = { label: 'Herramientas', value: project.tools };
  const extra = [
    { label: 'Datos usados', value: project.data_used },
    { label: 'Proceso', value: project.process },
    { label: project.result_label || 'Hallazgos', value: project.result },
  ].filter((row) => row.value);

  if (!collapsible || extra.length === 0) {
    return <DetailList rows={[problem, ...extra, tools]} />;
  }

  return (
    <div className="project-details-wrap">
      <DetailList rows={[problem, tools]} />

      <details className="project-more">
        <summary className="project-more__toggle">
          <span className="project-more__text project-more__text--closed">Ver detalle</span>
          <span className="project-more__text project-more__text--open">Ocultar detalle</span>
          <span className="project-more__icon" aria-hidden="true" />
        </summary>
        <DetailList rows={extra} />
      </details>
    </div>
  );
}

/** Lista de pares etiqueta/valor; omite las filas vacías. */
function DetailList({ rows }) {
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
