import ProjectDetails from './ProjectDetails.jsx';
import ZoomableImage from './ZoomableImage.jsx';

/**
 * Tarjeta de proyecto. Con `project.wide` ocupa todo el ancho de la grilla
 * y coloca la captura junto al texto (como el último proyecto del diseño).
 */
export default function ProjectCard({ project, onZoom }) {
  const titleId = `${project.slug}-titulo`;

  return (
    <article className={`project lift${project.wide ? ' project--wide' : ''}`} aria-labelledby={titleId}>
      {project.image_url && (
        <ZoomableImage
          src={project.image_url}
          alt={project.image_alt}
          onZoom={onZoom}
          cover
          className="project__cover"
        />
      )}

      <div className="project__body">
        <p className="project__category">{project.category}</p>
        <h3 id={titleId} className="project__title">
          {project.title}
        </h3>
        <ProjectDetails project={project} />

        {project.extra_image_url && (
          <div className="project__links">
            <a
              href={project.extra_image_url}
              className="project__link"
              onClick={(event) => {
                event.preventDefault();
                onZoom({
                  src: project.extra_image_url,
                  alt: project.extra_image_alt || project.extra_image_label,
                });
              }}
            >
              {project.extra_image_label} <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
