import React, { useState, useEffect } from 'react';
import { mapAreas, projectsData } from '../data/projects';
import type { Project } from '../types';

interface HUDProps {
  onSelectArea: (areaId: string | null) => void;
  selectedArea: string | null;
}

export const HUD: React.FC<HUDProps> = ({
  onSelectArea,
  selectedArea
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Project[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Filter project lists by search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = projectsData.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query))
    );

    setSearchResults(filtered);
  }, [searchQuery]);

  const handleSearchResultClick = (project: Project) => {
    onSelectArea(project.mapArea);
    setSearchQuery('');
    setShowResults(false);
  };

  return (
    <div className="hud-container">


      {/* Bottom Interface */}
      <footer className="hud-bottom">


        {/* Legend (Map Regions Quick-Link) */}
        <div className="glass-panel legend-panel">
          <div className="legend-title">Regions Legend</div>
          {mapAreas.map((area) => (
            <div
              key={area.id}
              className="legend-item"
              onClick={() => onSelectArea(area.id)}
              style={{ fontWeight: selectedArea === area.id ? 'bold' : 'normal' }}
            >
              <div className="legend-dot" style={{ backgroundColor: area.color }} />
              <span>{area.name}</span>
            </div>
          ))}
        </div>

        {/* Search Panel */}
        <div style={{ position: 'relative' }}>
          <div className="glass-panel search-panel">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search projects or tags..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                }}
                style={{ opacity: 0.5, fontSize: '12px' }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {showResults && searchResults.length > 0 && (
            <div
              className="glass-panel"
              style={{
                position: 'absolute',
                bottom: '60px',
                right: '0',
                width: '100%',
                maxHeight: '250px',
                overflowY: 'auto',
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                padding: '8px'
              }}
            >
              {searchResults.map((project) => (
                <div
                  key={project.id}
                  onClick={() => handleSearchResultClick(project)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    textAlign: 'left',
                    transition: 'background 0.2s ease'
                  }}
                  className="project-list-card"
                >
                  <div style={{ fontWeight: 600 }}>{project.title}</div>
                  <div style={{ fontSize: '11px', opacity: 0.8 }} className="project-description">
                    {project.description}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Close search dropdown when clicking outside */}
          {showResults && searchQuery && searchResults.length === 0 && (
            <div
              className="glass-panel"
              style={{
                position: 'absolute',
                bottom: '60px',
                right: '0',
                width: '100%',
                padding: '12px',
                fontSize: '12px',
                textAlign: 'center',
                zIndex: 200
              }}
            >
              No matching projects found.
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};
export default HUD;
