/**
 * Utilidades para los filtros de proyectos.
 * El campo `tools` es texto libre ("Power BI, DAX, Excel."), así que aquí
 * se convierte en una lista para poder filtrar por herramienta.
 */

/** "Power BI, DAX, Excel." → ['Power BI', 'DAX', 'Excel'] */
export function getProjectTools(project) {
  return (project.tools ?? '')
    .split(',')
    .map((tool) => tool.trim().replace(/\.$/, ''))
    .filter(Boolean);
}

/**
 * Herramientas útiles para filtrar, de la más usada a la menos usada.
 * Se omiten las que aparecen en todos los proyectos (p. ej. Power BI),
 * porque filtrar por ellas no cambiaría nada.
 */
export function getFilterTools(projects) {
  const counts = new Map();

  projects.forEach((project) => {
    new Set(getProjectTools(project)).forEach((tool) => {
      counts.set(tool, (counts.get(tool) ?? 0) + 1);
    });
  });

  return [...counts.entries()]
    .filter(([, count]) => count < projects.length)
    .sort(([toolA, countA], [toolB, countB]) => countB - countA || toolA.localeCompare(toolB, 'es'))
    .map(([tool]) => tool);
}
