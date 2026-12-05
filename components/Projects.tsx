import React, { useMemo, useState, type CSSProperties } from 'react';
import { projects, type Project } from '../lib/projects';
import ProjectArtwork from './ProjectArtwork';

const filters: { value: 'all' | Project['kind']; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'websites', label: 'Websites' },
  { value: 'products', label: 'Products' },
  { value: 'concepts', label: 'Concepts' },
];

const closingProjects = new Set(['glock-media', 'the-akkaas']);
const displayProjects = [
  ...projects.filter((project) => !closingProjects.has(project.slug)),
  ...projects.filter((project) => closingProjects.has(project.slug)),
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]['value']>('all');
  const visibleProjects = useMemo(
    () => filter === 'all' ? displayProjects : displayProjects.filter((project) => project.kind === filter),
    [filter],
  );

  return (
    <section className="project-gallery" aria-labelledby="projects-title">
      <div className="editorial-wrap">
        <header id="projects" className="gallery-heading">
          <div className="gallery-heading-top editorial-label">
            <span>Selected projects</span>
            <span>Websites / products / concepts</span>
          </div>
          <h2 id="projects-title">Things I’ve <em>built.</em></h2>
          <div className="gallery-heading-bottom">
            <p>A look at the sites and digital experiences behind the work.</p>
            <span className="gallery-total editorial-label">{String(projects.length).padStart(2, '0')} projects in the collection</span>
          </div>
        </header>

        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label="Filter projects">
            {filters.map(({ value, label }) => (
              <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
                {label}<sup aria-hidden="true">{value === 'all' ? projects.length : projects.filter((project) => project.kind === value).length}</sup>
              </button>
            ))}
          </div>
          <span className="gallery-showing editorial-label" role="status">Showing {visibleProjects.length} / {projects.length}</span>
        </div>

        <ol className="gallery-grid" aria-label="Project index">
          {visibleProjects.map((project, index) => (
            <li key={project.slug} className={index === 0 ? 'gallery-item gallery-item--feature' : 'gallery-item'}>
              <article id={`project-${project.slug}`} className="gallery-card" tabIndex={-1} style={{ '--card-accent': project.accent } as CSSProperties}>
                <div className="gallery-card-visual">
                  <ProjectArtwork project={project} eager={index === 0} />
                  <span className="gallery-card-index editorial-label" aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}</span>
                </div>
                <div className="gallery-card-content">
                  <div className="gallery-card-kicker editorial-label"><span>{project.kind}</span><span>{project.category}</span></div>
                  <h3>{project.title}</h3>
                  <p className="gallery-card-summary">{project.summary}</p>
                  {project.role && <p className="gallery-card-role"><span className="editorial-label">My role</span>{project.role}</p>}
                  {(project.contribution || project.decision) && (
                    <details className="gallery-card-details">
                      <summary>Inside the work <span aria-hidden="true">+</span></summary>
                      {project.contribution && <p><strong>The work</strong>{project.contribution}</p>}
                      {project.decision && <p><strong>Approach</strong>{project.decision}</p>}
                    </details>
                  )}
                  {project.preview?.availability === 'public' && (
                    <a className="gallery-card-link" href={project.preview.url} target="_blank" rel="noopener noreferrer">
                      Visit live website <span className="sr-only"> — {project.title}</span><span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Projects;
