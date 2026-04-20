import React from 'react';
import { Activity, Trash2, Truck } from 'lucide-react';

const Dashboard = ({ bins, totalWaste, criticalCount }) => {
  return (
    <>
      <h2><Activity color="var(--accent-cyan)" /> Real-Time Status</h2>
      
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="stat-card">
          <span className="stat-label">Avg Fill Level</span>
          <span className="stat-value">{totalWaste.toFixed(1)}%</span>
        </div>
        <div className="stat-card" style={{ background: criticalCount > 0 ? 'rgba(248, 113, 113, 0.1)' : '' }}>
          <span className="stat-label">Critical Bins</span>
          <span className="stat-value" style={{ color: criticalCount > 0 ? 'var(--accent-red)' : '' }}>
            {criticalCount}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
        {bins.sort((a,b) => b.fillLevel - a.fillLevel).map(bin => (
          <div key={bin.id} style={{ 
            background: 'var(--bg-secondary)', 
            padding: '1rem', 
            borderRadius: '12px',
            border: '1px solid var(--glass-border)'
          }}>
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Trash2 size={18} color="var(--text-secondary)" />
                <span style={{ fontWeight: 600 }}>{bin.id}</span>
              </div>
              <span className={`status-pill ${bin.fillLevel > 80 ? 'status-critical' : bin.fillLevel > 50 ? 'status-warning' : 'status-ok'}`}>
                {bin.fillLevel}%
              </span>
            </div>
            
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ 
                width: `${bin.fillLevel}%`, 
                height: '100%', 
                background: bin.fillLevel > 80 ? 'var(--accent-red)' : bin.fillLevel > 50 ? 'var(--accent-orange)' : 'var(--accent-green)',
                transition: 'width 1s ease-in-out'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
