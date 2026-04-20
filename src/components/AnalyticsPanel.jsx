import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const generateForecastData = () => {
  const data = [];
  const now = new Date();
  for(let i=0; i<7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    data.push({
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      predicted: Math.floor(60 + Math.sin(i) * 20 + Math.random() * 10), // Mock ARIMA/LSTM data
    });
  }
  return data;
};

const AnalyticsPanel = () => {
  const data = generateForecastData();

  return (
    <>
      <h2><TrendingUp color="var(--accent-green)" /> AI Forecast</h2>
      <p className="text-muted" style={{ marginBottom: '1rem' }}>7 Day Waste Generation Prediction (LSTM Model)</p>
      
      <div style={{ width: '100%', height: '180px', flexGrow: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: 'var(--accent-cyan)' }}
            />
            <Area type="monotone" dataKey="predicted" stroke="var(--accent-cyan)" strokeWidth={3} fillOpacity={1} fill="url(#colorPredicted)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default AnalyticsPanel;
