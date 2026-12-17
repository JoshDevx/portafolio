import { useState } from 'react';
import Section from '../ui/Section.jsx';
import FeaturedProject from '../projects/FeaturedProject.jsx';
import ProjectCard from '../projects/ProjectCard.jsx';
import ImageDialog from '../projects/ImageDialog.jsx';
import { PROJECTS, PROJECTS_INTRO } from '../../data/projects.js';
import '../projects/Projects.css';

/** Sección de proyectos: uno destacado arriba y el resto en grilla. */
export default function Projects() {
  // Imagen abierta en el visor ({ src, alt }) o null si está cerrado
  const [zoomedImage, setZoomedImage] = useState(null);

  const featured = PROJECTS.find((project) => project.featured);
  const others = PROJECTS.filter((project) => !project.featured);

  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos"
      title="Del problema de negocio a los hallazgos"
      intro={PROJECTS_INTRO}
    >
      <div className="projects">
        {featured && <FeaturedProject project={featured} onZoom={setZoomedImage} />}

        <div className="projects__grid">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} onZoom={setZoomedImage} />
          ))}
        </div>
      </div>

      <ImageDialog image={zoomedImage} onClose={() => setZoomedImage(null)} />
    </Section>
  );
}
