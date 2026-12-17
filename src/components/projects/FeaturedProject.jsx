import ProjectDetails from './ProjectDetails.jsx';
import ZoomableImage from './ZoomableImage.jsx';
import ProjectImpact from './ProjectImpact.jsx';

/** Proyecto principal: ficha + captura lado a lado y diagrama del flujo de datos. */
export default function FeaturedProject({ project, onZoom }) {
  const flow = project.flow ?? [];
  const flowLabel = `Flujo: ${flow.map((step) => step.name).join(', ')}`;

  return (
    <article className="project project--featured" aria-labelledby={`${project.slug}-titulo`}>
      <div className="project__split">
        <div className="project__body project__body--featured">
          <p className="project__category project__category--accent">{project.category}</p>
          <h3 id={`${project.slug}-titulo`} className="project__title project__title--lg">
            {project.title}
          </h3>
          <ProjectImpact value={project.impact_value} label={project.impact_label} />
          <ProjectDetails project={project} />
        </div>

        {project.image_url && (
          <div className="project__media">
            <ZoomableImage
              src={project.image_url}
              alt={project.image_alt}
              onZoom={onZoom}
              className="zoomable--framed"
            />
            {project.image_caption && <p className="project__caption">{project.image_caption}</p>}
          </div>
        )}
      </div>

      {flow.length > 0 && (
        <div className="project__flow">
          <h4 className="project-details__label">Flujo de datos</h4>
          {/* Lista ordenada: el orden de los pasos importa */}
          <ol className="flow" aria-label={flowLabel}>
            {flow.map((step) => (
              <li key={step.name} className="flow__step">
                <span className="flow__name">{step.name}</span>
                <span className="flow__detail">{step.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}
