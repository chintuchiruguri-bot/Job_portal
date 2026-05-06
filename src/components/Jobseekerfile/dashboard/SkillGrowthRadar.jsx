import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { skill: 'React', current: 95, target: 100, market: 85 },
  { skill: 'Python', current: 88, target: 95, market: 90 },
  { skill: 'ML/AI', current: 78, target: 90, market: 95 },
  { skill: 'System Design', current: 82, target: 95, market: 80 },
  { skill: 'Cloud (AWS)', current: 75, target: 90, market: 85 },
  { skill: 'TypeScript', current: 90, target: 95, market: 80 },
];

export default function SkillRadarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(0,0,0,0.1)" />
        <PolarAngleAxis 
          dataKey="skill" 
          style={{ fontSize: '0.875rem', fontWeight: 600, fill: '#64748b' }}
        />
        <PolarRadiusAxis 
          angle={90} 
          domain={[0, 100]}
          style={{ fontSize: '0.75rem', fill: '#94a3b8' }}
        />
        <Radar 
          name="Your Level" 
          dataKey="current" 
          stroke="#667eea" 
          fill="#667eea" 
          fillOpacity={0.6}
          strokeWidth={2}
        />
        <Radar 
          name="Target Level" 
          dataKey="target" 
          stroke="#10b981" 
          fill="#10b981" 
          fillOpacity={0.3}
          strokeWidth={2}
          strokeDasharray="5 5"
        />
        <Radar 
          name="Market Average" 
          dataKey="market" 
          stroke="#f59e0b" 
          fill="#f59e0b" 
          fillOpacity={0.2}
          strokeWidth={2}
          strokeDasharray="3 3"
        />
        <Legend 
          wrapperStyle={{ fontSize: '0.875rem', fontWeight: 600 }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'rgba(255,255,255,0.95)', 
            border: '1px solid rgba(0,0,0,0.1)', 
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            fontSize: '0.875rem'
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}