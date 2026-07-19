import { useState } from 'react';
import Map from './components/Map';
import HUD from './components/HUD';
import ProjectDrawer from './components/ProjectDrawer';

function App() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const handleSelectArea = (areaId: string | null) => {
    setSelectedArea(areaId);
  };

  return (
    <>
      {/* 2D Interactive Map Engine */}
      <Map
        selectedArea={selectedArea}
        onSelectArea={handleSelectArea}
      />

      {/* Heads-up-Display Control Layers */}
      <HUD
        onSelectArea={handleSelectArea}
        selectedArea={selectedArea}
      />

      {/* Slide-out Glassmorphic Detail Panel */}
      <ProjectDrawer
        selectedArea={selectedArea}
        onClose={() => handleSelectArea(null)}
      />
    </>
  );
}

export default App;
