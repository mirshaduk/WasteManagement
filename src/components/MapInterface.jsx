import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Custom pin creation based on fill status
const createCustomIcon = (level) => {
  let color = '#34d399'; // Green
  if (level > 80) color = '#f87171'; // Red
  else if (level > 50) color = '#fbbf24'; // Orange

  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="32" height="32" stroke="white" stroke-width="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" fill="white" />
    </svg>`;

  return L.divIcon({
    html: svgIcon,
    className: 'custom-leaflet-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32]
  });
};

const MapInterface = ({ bins }) => {
  // Mock route generating: connecting critical bins
  const routeCoordinates = bins
    .filter(b => b.fillLevel > 50)
    .map(b => [b.lat, b.lng]);

  const mapCenter = [31.2534, 75.7035]; // LPU Campus

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 1000 }}>
        <h2>Live GIS Map</h2>
      </div>
      
      <MapContainer 
        center={mapCenter} 
        zoom={15} 
        style={{ height: '100%', width: '100%', borderRadius: '16px', background: 'var(--bg-secondary)' }}
        zoomControl={false}
      >
        {/* Dark mode friendly map tiles */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {bins.map(bin => (
          <Marker 
            key={bin.id} 
            position={[bin.lat, bin.lng]}
            icon={createCustomIcon(bin.fillLevel)}
          >
            <Popup>
              <div>
                <h3>{bin.id}</h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '100%', background: '#333', height: '10px', borderRadius: '5px' }}>
                    <div style={{ 
                      width: `${bin.fillLevel}%`, 
                      background: bin.fillLevel > 80 ? 'var(--accent-red)' : bin.fillLevel > 50 ? 'var(--accent-orange)' : 'var(--accent-green)', 
                      height: '100%', borderRadius: '5px' 
                    }}></div>
                  </div>
                  <span>{bin.fillLevel}%</span>
                </div>
                <p className="text-muted" style={{ margin: '8px 0 0 0', fontSize: '12px' }}>
                  Last check: Just now
                </p>
              </div>
            </Popup>
          </Marker>
        ))}

        {routeCoordinates.length > 1 && (
          <Polyline 
            positions={routeCoordinates} 
            pathOptions={{ color: 'var(--accent-cyan)', weight: 4, opacity: 0.7, dashArray: '10, 10' }} 
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapInterface
