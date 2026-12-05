import React, { type CSSProperties } from 'react';
import type { Project } from '../lib/projects';

const ProjectArtwork: React.FC<{ project: Project; eager?: boolean }> = ({ project, eager }) => (
  project.cover ? (
    <div className="project-artwork project-artwork--capture" aria-hidden="true">
      <img src={project.cover} alt="" width="1264" height="711" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  ) : <div
    aria-hidden="true"
    className={project.slug === 'glock-media' ? 'project-artwork glock-artwork' : 'project-artwork'}
    style={{ '--project-accent': project.accent } as CSSProperties}
  >
    <div className="artwork-orbit" />
    <div className="artwork-copy">
      <span className="editorial-label">{project.category}</span>
      <strong>{project.title}</strong>
    </div>
  </div>
);

export default ProjectArtwork;
