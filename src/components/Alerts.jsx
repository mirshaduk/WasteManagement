import React from 'react';
import { AlertTriangle } from 'lucide-react';

const Alerts = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="alerts-container">
      {alerts.map(alert => (
        <div key={alert.id} className="alert">
          <AlertTriangle color="var(--accent-red)" size={20} />
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{alert.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Alerts;
