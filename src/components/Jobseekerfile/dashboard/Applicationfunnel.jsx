import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { stage: 'Applied', count: 250, percentage: 100 },
  { stage: 'Screened', count: 120, percentage: 48 },
  { stage: 'Phone Screen', count: 68, percentage: 27 },
  { stage: 'Technical', count: 42, percentage: 17 },
  { stage: 'Final Round', count: 24, percentage: 10 },
  { stage: 'Offers', count: 12, percentage: 5 },
];

const COLORS = ['#667eea', '#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.95)',
        border: '1px solid rgba(0,0,0,0.1)',
        borderRadius: 8,
        padding: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <p style={{ fontWeight: 700, marginBottom: 8, color: '#1e293b' }}>
          {payload[0].payload.stage}
        </p>
        <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: 4 }}>
          Count: <strong>{payload[0].value}</strong>
        </p>
        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
          Conversion: <strong>{payload[0].payload.percentage}%</strong>
        </p>
      </div>
    );
  }
  return null;
};

export default function ApplicationFunnelChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
        <XAxis 
          type="number" 
          stroke="#64748b"
          style={{ fontSize: '0.875rem', fontWeight: 600 }}
        />
        <YAxis 
          type="category" 
          dataKey="stage" 
          stroke="#64748b"
          style={{ fontSize: '0.875rem', fontWeight: 600 }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          wrapperStyle={{ fontSize: '0.875rem', fontWeight: 600 }}
        />
        <Bar 
          dataKey="count" 
          name="Applications"
          radius={[0, 8, 8, 0]}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}