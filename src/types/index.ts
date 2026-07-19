export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  mapArea: string;
  date?: string; // e.g. "2024 - Present" for timeline items
}

export interface MapAreaConfig {
  id: string;
  name: string;
  description: string;
  // Can be a single polygon's coordinates, or an array of multiple polygons (e.g. disconnected bridges)
  coordinates: [number, number][] | [number, number][][]; 
  color: string;
  pulseLatLng: [number, number]; // Center coordinate for the pulsating custom marker
}
