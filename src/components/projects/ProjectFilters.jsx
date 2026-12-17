/**
 * Botones para filtrar los proyectos por herramienta.
 * Cada botón usa aria-pressed para que el lector de pantalla anuncie
 * cuál está activo; el conteo de resultados se anuncia con role="status".
 */
export default function ProjectFilters({ tools, active, onChange, shown, total }) {
  const options = [{ value: null, label: 'Todos' }, ...tools.map((tool) => ({ value: tool, label: tool }))];

  return (
    <div className="project-filters">
      <div className="project-filters__group" role="group" aria-label="Filtrar proyectos por herramienta">
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            className="project-filters__chip"
            aria-pressed={active === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p className="project-filters__count" role="status">
        {active ? `${shown} de ${total} proyectos usan ${active}` : `${total} proyectos`}
      </p>
    </div>
  );
}
