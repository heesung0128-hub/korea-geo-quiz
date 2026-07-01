import React from 'react';
import Southkorea from '@react-map/south-korea';

const SouthKoreaMap = ({ activeRegion }) => {
  // Define city colors
  const activeColor = 'var(--secondary)';
  const baseColor = 'rgba(255, 255, 255, 0.1)';
  
  // Highlight the current region
  const cityColors = {};
  if (activeRegion) {
    cityColors[activeRegion] = activeColor;
  }

  return (
    <div className="map-container" style={{ width: '100%', height: '400px', display: 'flex', justifyContent: 'center' }}>
      <Southkorea
        type="select-single"
        size={400}
        mapColor={baseColor}
        strokeColor="rgba(255, 255, 255, 0.3)"
        strokeWidth={1}
        hoverColor="rgba(255, 255, 255, 0.3)"
        selectColor={activeColor}
        cityColors={cityColors}
        hints={true}
        disableClick={true}
      />
    </div>
  );
};

export default SouthKoreaMap;
