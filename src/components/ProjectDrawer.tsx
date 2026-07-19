import React, { useState, useEffect } from 'react';
import type { Project } from '../types';
import { projectsData, mapAreas } from '../data/projects';

interface ProjectDrawerProps {
  selectedArea: string | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ selectedArea, onClose }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter projects for the selected map area
  const areaProjects = projectsData.filter((p) => p.mapArea === selectedArea);
  const areaConfig = mapAreas.find((a) => a.id === selectedArea);

  // Reset selected project when the map area changes
  useEffect(() => {
    if (areaProjects.length === 1) {
      // Auto-select if there is exactly 1 project in the area
      setSelectedProject(areaProjects[0]);
    } else {
      setSelectedProject(null);
    }
  }, [selectedArea]);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedArea) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArea, onClose]);

  const handleBackToList = () => {
    setSelectedProject(null);
  };

  return (
    <aside className={`project-drawer glass-panel ${selectedArea ? 'drawer-active' : ''}`}>
      {/* Header */}
      <div className="drawer-header">
        <div>
          <h3 className="drawer-title">
            {selectedProject ? selectedProject.title : areaConfig?.name || 'Area Details'}
          </h3>
          {(!selectedProject || selectedProject.title !== areaConfig?.name) && (
            <p className="drawer-subtitle">
              {selectedProject ? `${areaConfig?.name}` : 'Explore projects in this region'}
            </p>
          )}
        </div>
        <button onClick={onClose} className="drawer-close-btn" aria-label="Close drawer">
          ✕
        </button>
      </div>

      {/* Content */}
      <div className="drawer-content">
        {selectedArea && areaProjects.length === 0 && (
          <p className="project-description">No projects found in this area yet. Stay tuned!</p>
        )}

        {/* List View */}
        {!selectedProject && areaProjects.length > 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p className="project-description" style={{ marginBottom: '8px' }}>
              {areaConfig?.description}
            </p>
            {areaProjects.map((project) => (
              <div
                key={project.id}
                className="project-list-card"
                onClick={() => setSelectedProject(project)}
              >
                <h4 style={{ fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>
                  {project.title}
                </h4>
                <p className="project-description" style={{ fontSize: '13px' }}>
                  {project.description}
                </p>
                {project.date && (
                  <span
                    className="badge"
                    style={{ marginTop: '8px', display: 'inline-block', fontSize: '11px' }}
                  >
                    {project.date}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Detailed View */}
        {selectedProject && (
          <div className="project-detail-view">
            {/* Show Back button if there are multiple projects to choose from */}
            {areaProjects.length > 1 && (
              <button onClick={handleBackToList} className="back-btn">
                ← Back to list
              </button>
            )}

            {/* Project Meta */}
            <div className="project-meta">
              {selectedProject.date && (
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent-gold)' }}>
                  {selectedProject.date}
                </div>
              )}
              <p className="project-description" style={{ fontWeight: 500, fontSize: '15px' }}>
                {selectedProject.description}
              </p>
            </div>

            {/* Long Description */}
            <p className="project-description">{selectedProject.longDescription}</p>

            {/* Tags */}
            <div className="project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>

            {/* External Links */}
            {(selectedProject.githubUrl || selectedProject.liveUrl) && (
              <div className="project-links">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    GitHub
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
export default ProjectDrawer;
