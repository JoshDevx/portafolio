import { useState } from 'react';

/**
 * Listado de proyectos del panel con acciones de editar y eliminar.
 * La eliminación pide confirmación en la propia fila (sin confirm()).
 */
export default function ProjectTable({ projects, onEdit, onDelete }) {
  // id del proyecto que está pidiendo confirmación de borrado
  const [confirmingId, setConfirmingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(project) {
    setDeletingId(project.id);
    await onDelete(project);
    setDeletingId(null);
    setConfirmingId(null);
  }

  if (projects.length === 0) {
    return <p className="admin__empty">Todavía no hay proyectos. Crea el primero.</p>;
  }

  return (
    <ul className="project-list">
      {projects.map((project) => (
        <li key={project.id} className="project-row">
          {project.image_url ? (
            <img src={project.image_url} alt="" className="project-row__thumb" loading="lazy" />
          ) : (
            <span className="project-row__thumb project-row__thumb--empty" aria-hidden="true" />
          )}

          <div className="project-row__info">
            <h3 className="project-row__title">{project.title}</h3>
            <p className="project-row__meta">
              {project.featured && <span className="project-row__badge">Destacado</span>}
              {project.category || 'Sin categoría'} · orden {project.sort_order}
            </p>
          </div>

          <div className="project-row__actions">
            {confirmingId === project.id ? (
              <>
                <span className="project-row__confirm" role="status">
                  ¿Eliminar este proyecto?
                </span>
                <button
                  type="button"
                  className="btn btn--danger btn--small"
                  onClick={() => handleDelete(project)}
                  disabled={deletingId === project.id}
                >
                  {deletingId === project.id ? 'Eliminando…' : 'Sí, eliminar'}
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => setConfirmingId(null)}
                  disabled={deletingId === project.id}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => onEdit(project)}
                >
                  Editar <span className="visually-hidden">{project.title}</span>
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--small project-row__delete"
                  onClick={() => setConfirmingId(project.id)}
                >
                  Eliminar <span className="visually-hidden">{project.title}</span>
                </button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
