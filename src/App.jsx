import React, { useState, useEffect } from 'react';
import './index.css';
import { Leaf, Bell, Settings } from 'lucide-react';
import MapInterface from './components/MapInterface';
import Dashboard from './components/Dashboard';
import AnalyticsPanel from './components/AnalyticsPanel';
import Alerts from './components/Alerts';

// Mock Data Generators for ESP32 and routes
const generateMockBins = () => {
  return Array.from({ length: 8 }).map((_, i) => ({
    id: `BIN-${1000 + i}`,
    lat: 31.2534 + (Math.random() - 0.5) * 0.015,
    lng: 75.7035 + (Math.random() - 0.5) * 0.015,
    fillLevel: Math.floor(Math.random() * 100),
    lastUpdated: new Date().toISOString()
  }));
};

function App() {
  const [bins, setBins] = useState(generateMockBins());
  const [alerts, setAlerts] = useState([]);

  // Simulate real-time data incoming from backend APIs
  useEffect(() => {
    const interval = setInterval(() => {
      setBins(currentBins => {
        const newBins = currentBins.map(bin => {
          const addedWaste = Math.floor(Math.random() * 5); // Add 0-4%
          const newLevel = Math.min(bin.fillLevel + addedWaste, 100);
          
          if (newLevel >= 90 && bin.fillLevel < 90) {
            const alertId = Date.now() + Math.random();
            setAlerts(prev => [...prev, { id: alertId, message: `Critical Level Reach: ${bin.id} is at ${newLevel}% capacity. Dispatch required!` }]);
            setTimeout(() => {
              setAlerts(prev => prev.filter(a => a.id !== alertId));
            }, 8000); // Auto remove alert after 8s
          }
          
          return { ...bin, fillLevel: newLevel };
        });
        return newBins;
      });
    }, 5000); // Every 5 seconds update

    return () => clearInterval(interval);
  }, []);

  const totalWaste = bins.reduce((acc, bin) => acc + bin.fillLevel, 0) / bins.length;
  const criticalBins = bins.filter(b => b.fillLevel > 80).length;

  return (
    <div className="app-container">
      <header className="navbar glass-panel" style={{ padding: '0.75rem 1.5rem', marginBottom: '0.5rem' }}>
        <div className="logo">
          <Leaf size={28} color="var(--accent-green)" />
          <span>EcoRoute UI</span>
        </div>
        <div className="flex-center" style={{ gap: '1.5rem' }}>
          <div style={{ position: 'relative' }}>
            <Bell size={24} color="var(--text-secondary)" />
            {alerts.length > 0 && (
              <span style={{
                position: 'absolute', top: -5, right: -5,
                background: 'var(--accent-red)', width: 12, height: 12, borderRadius: '50%'
              }}></span>
            )}
          </div>
          <Settings size={24} color="var(--text-secondary)" />
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(45deg, var(--accent-cyan), var(--accent-green))'
          }}></div>
        </div>
      </header>

      <main className="main-content">
        <section className="map-area glass-panel" style={{ padding: 0 }}>
           <MapInterface bins={bins} />
           <Alerts alerts={alerts} />
        </section>
        
        <section className="dashboard-area glass-panel">
          <Dashboard bins={bins} totalWaste={totalWaste} criticalCount={criticalBins} />
        </section>
        
        <section className="analytics-area glass-panel">
          <AnalyticsPanel />
        </section>
      </main>
    </div>
  );
}

export default App;
