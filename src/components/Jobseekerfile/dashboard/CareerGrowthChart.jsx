import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { month: 'Jan', applications: 12, interviews: 3, offers: 1 },
  { month: 'Feb', applications: 18, interviews: 5, offers: 2 },
  { month: 'Mar', applications: 24, interviews: 8, offers: 3 },
  { month: 'Apr', applications: 32, interviews: 12, offers: 4 },
  { month: 'May', applications: 28, interviews: 10, offers: 3 },
  { month: 'Jun', applications: 35, interviews: 15, offers: 5 },
];

export default function CareerGrowthChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
        <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '0.875rem', fontWeight: 600 }} />
        <YAxis stroke="#64748b" style={{ fontSize: '0.875rem', fontWeight: 600 }} />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'rgba(255,255,255,0.95)', 
            border: '1px solid rgba(0,0,0,0.1)', 
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        />
        <Legend 
          wrapperStyle={{ fontSize: '0.875rem', fontWeight: 600 }}
        />
        <Area 
          type="monotone" 
          dataKey="applications" 
          stroke="#667eea" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorApplications)" 
          name="Applications"
        />
        <Area 
          type="monotone" 
          dataKey="interviews" 
          stroke="#10b981" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorInterviews)" 
          name="Interviews"
        />
        <Area 
          type="monotone" 
          dataKey="offers" 
          stroke="#f59e0b" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorOffers)" 
          name="Offers"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}