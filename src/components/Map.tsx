import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mapAreas } from '../data/projects';
import mapBackground from '../assets/map_background.png';

interface MapProps {
  selectedArea: string | null;
  onSelectArea: (areaId: string | null) => void;
}

export const Map: React.FC<MapProps> = ({ selectedArea, onSelectArea }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polygonsRef = useRef<{ [key: string]: L.FeatureGroup }>({});
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  // 1. Initialize Map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create Map under CRS.Simple (flat 2D pixel coordinate space)
    const map = L.map(mapRef.current, {
      crs: L.CRS.Simple,
      minZoom: -0.5,  // Temporary placeholder, updated dynamically below
      maxZoom: 3.5,   // Allow zooming in deeply to see high-res details
      zoomSnap: 0.05, // Fine-grained zoom snapping
      zoomDelta: 0.005, // Very slow, smooth scroll steps
      wheelPxPerZoomLevel: 240, // Extremely low sensitivity for wheel zooming
      maxBounds: [[0, 0], [1000, 1778]], // Strictly lock within 16:9 image coordinates so blank spaces never show
      maxBoundsViscosity: 1.0, // Hard stop at boundaries to prevent seeing the outside
      attributionControl: false,
      zoomControl: false,
      scrollWheelZoom: true // Enable default mouse wheel zooming
    });

    mapInstanceRef.current = map;

    // Add Image Overlay in 16:9 Aspect Ratio (Width: 1778, Height: 1000)
    const bounds: L.LatLngBoundsExpression = [[0, 0], [1000, 1778]];
    L.imageOverlay(mapBackground, bounds).addTo(map);

    // Dynamic cover-fit calculations to prevent parchment borders on large screens
    const updateMinZoom = () => {
      const size = map.getSize();
      if (size.x === 0 || size.y === 0) return;
      // Width is now 1778 for 16:9 aspect ratio
      const scaleX = size.x / 1778;
      const scaleY = size.y / 1000;
      const coverScale = Math.max(scaleX, scaleY);
      const calculatedMinZoom = Math.log2(coverScale);

      map.setMinZoom(calculatedMinZoom);
      map.setMaxZoom(calculatedMinZoom + 2.5);
    };

    map.on('resize', updateMinZoom);
    updateMinZoom(); // Calculate size immediately on mount

    // Start completely zoomed out so the entire 16:9 map is visible on load
    map.setView([500, 889], map.getMinZoom());

    // Render clickable polygons and pulsating pins
    mapAreas.forEach((area) => {
      const polyOptions = {
        color: area.color,
        fillColor: area.color,
        fillOpacity: 0.1,
        weight: 2,
        dashArray: area.id === 'road' ? '4, 8' : undefined,
        className: `leaflet-interactive area-${area.id}`
      };

      const group = L.featureGroup().addTo(map);

      // Support for multiple disconnected polygons (e.g. multiple bridges)
      if (area.coordinates.length > 0 && Array.isArray(area.coordinates[0][0])) {
        const multiCoords = area.coordinates as [number, number][][];
        multiCoords.forEach(coords => {
          L.polygon(coords as any, polyOptions).addTo(group);
        });
      } else {
        const singleCoords = area.coordinates as [number, number][];
        L.polygon(singleCoords as any, polyOptions).addTo(group);
      }

      polygonsRef.current[area.id] = group;

      // Custom pulsating icon
      const pinHtml = `
        <div class="pulse-marker-container">
          <div class="pulse-marker-ring" style="background-color: ${area.color}; border: 2px solid ${area.color}"></div>
          <div class="pulse-marker-dot" style="background-color: ${area.color}"></div>
        </div>
      `;
      const customIcon = L.divIcon({
        html: pinHtml,
        className: `custom-pulse-marker marker-${area.id}`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker(area.pulseLatLng, { icon: customIcon }).addTo(map);
      markersRef.current[area.id] = marker;

      // Event Handlers
      const triggerSelect = () => {
        onSelectArea(area.id);
      };

      group.on('mouseover', () => {
        group.setStyle({ fillOpacity: 0.3, weight: 4 });
      });

      group.on('mouseout', () => {
        if (selectedArea !== area.id) {
          group.setStyle({ fillOpacity: 0.1, weight: 2 });
        }
      });

      group.on('click', triggerSelect);
      marker.on('click', triggerSelect);
    });

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [onSelectArea]);

  // 2. Respond to Selected Area Updates (Pan and Zoom to the node)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Reset styles on all polygons
    Object.keys(polygonsRef.current).forEach((key) => {
      const poly = polygonsRef.current[key];
      const area = mapAreas.find((a) => a.id === key);
      if (area) {
        const isSelected = selectedArea === key;
        poly.setStyle({
          fillOpacity: isSelected ? 0.35 : 0.1,
          weight: isSelected ? 4 : 2,
          color: area.color
        });
      }
    });

    // If an area is active, pan/zoom to it
    if (selectedArea) {
      const areaConfig = mapAreas.find((a) => a.id === selectedArea);
      if (areaConfig) {
        // Zoom into the marker very gently
        map.setView(areaConfig.pulseLatLng, map.getMinZoom() + 0.5, {
          animate: true,
          duration: 0.8
        });
      }
    } else {
      // Zoom out gently
      map.setView([450, 889], map.getMinZoom() + 0.2, {
        animate: true,
        duration: 0.8
      });
    }
  }, [selectedArea]);



  const handleZoomIn = () => {
    const map = mapInstanceRef.current;
    if (map) {
      map.setZoom(Math.min(map.getMaxZoom(), map.getZoom() + 0.05), { animate: true });
    }
  };

  const handleZoomOut = () => {
    const map = mapInstanceRef.current;
    if (map) {
      map.setZoom(Math.max(map.getMinZoom(), map.getZoom() - 0.05), { animate: true });
    }
  };

  const handleRecenter = () => {
    const map = mapInstanceRef.current;
    if (map) {
      map.setView([500, 889], map.getMinZoom(), { animate: true, duration: 0.8 });
      onSelectArea(null);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div ref={mapRef} className="map-container" />
      
      {/* Edit Mode HUD (Commented out)
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1000, background: 'rgba(0,0,0,0.8)', color: 'white', padding: '16px', borderRadius: '12px', minWidth: '300px', backdropFilter: 'blur(10px)', fontFamily: 'monospace' }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#fbbf24' }}>Edit Mode Active (New Map)</h3>
        <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#cbd5e1' }}>Click on the map to define coordinates for a region (e.g. click 4 corners of a house). Then copy the array below and paste it in chat for me.</p>
        <div style={{ background: '#1e293b', padding: '8px', borderRadius: '6px', fontSize: '12px', marginBottom: '8px', wordBreak: 'break-all' }}>
          {JSON.stringify(editCoords)}
        </div>
        <button 
          onClick={() => setEditCoords([])}
          style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
          Clear Points
        </button>
      </div>
      */}

      {/* Floating Zoom & Utility Controls stack (placed on the left side under the logo) */}
      <div className="zoom-controls-container">
        <button onClick={handleZoomIn} className="glass-panel zoom-btn" aria-label="Zoom in">+</button>
        <button onClick={handleZoomOut} className="glass-panel zoom-btn" aria-label="Zoom out">−</button>
        <button onClick={handleRecenter} className="glass-panel zoom-btn" aria-label="Recenter Map" style={{ fontSize: '15px' }}>⟲</button>
      </div>
    </div>
  );
};
export default Map;
