import { useEffect, useMemo, useState } from 'react';
import Section from '../ui/Section.jsx';
import FeaturedProject from '../projects/FeaturedProject.jsx';
import ProjectCard from '../projects/ProjectCard.jsx';
import ImageDialog from '../projects/ImageDialog.jsx';
import ProjectFilters from '../projects/ProjectFilters.jsx';
import { useProjects } from '../../hooks/useProjects.js';
import { PROJECTS_INTRO } from '../../data/projects.js';
import { getFilterTools, getProjectTools } from '../../lib/projectTools.js';
import '../projects/Projects.css';

/** Sección de proyectos: filtros, uno destacado arriba y el resto en grilla. */
export default function Projects() {
  const { projects, loading } = useProjects();

  // Imagen abierta en el visor ({ src, alt }) o null si está cerrado
  const [zoomedImage, setZoomedImage] = useState(null);

  // Al cargar los proyectos la página crece: si se entró con un ancla
  // (p. ej. /#formacion), se vuelve a llevar al usuario a esa sección.
  useEffect(() => {
    if (loading || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [loading]);

  // Herramienta elegida en los filtros (null = todos los proyectos)
  const [activeTool, setActiveTool] = useState(null);
  const filterTools = useMemo(() => getFilterTools(projects), [projects]);

  const visible = activeTool
    ? projects.filter((project) => getProjectTools(project).includes(activeTool))
    : projects;

  const featured = visible.find((project) => project.featured);
  const others = visible.filter((project) => project !== featured);

  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos"
      title="Del problema de negocio a los hallazgos"
      intro={PROJECTS_INTRO}
    >
      {loading ? (
        <p className="projects__status" role="status">
          Cargando proyectos…
        </p>
      ) : (
        <div className="projects">
          {filterTools.length > 0 && (
            <ProjectFilters
              tools={filterTools}
              active={activeTool}
              onChange={setActiveTool}
              shown={visible.length}
              total={projects.length}
            />
          )}

          {featured && <FeaturedProject project={featured} onZoom={setZoomedImage} />}

          {others.length > 0 && (
            <div className="projects__grid">
              {others.map((project) => (
                <ProjectCard key={project.slug} project={project} onZoom={setZoomedImage} />
              ))}
            </div>
          )}
        </div>
      )}

      <ImageDialog image={zoomedImage} onClose={() => setZoomedImage(null)} />
    </Section>
  );
}
