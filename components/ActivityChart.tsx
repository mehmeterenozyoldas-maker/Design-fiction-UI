import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Activity } from 'lucide-react';

const data = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  activity: Math.random() * 40 + 10 + (i > 18 && i < 23 ? 50 : 0),
  risk: Math.random() * 20 + 5 + (i > 20 ? 30 : 0),
}));

export const ActivityChart: React.FC = () => {
  return (
    <div className="h-full w-full bg-nordic-panel relative p-4 flex flex-col">
       <div className="mb-4 flex items-center gap-2">
        <Activity size={16} className="text-nordic-blue" />
        <span className="text-sm font-semibold text-nordic-darkblue font-sans">Activity Timeline (24h)</span>
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="time" tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} interval={3} axisLine={false} tickLine={false} />
            <YAxis tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#0f172a', fontSize: '12px', fontFamily: 'sans-serif', fontWeight: 500 }}
              labelStyle={{ color: '#64748b', fontSize: '10px', fontFamily: 'monospace' }}
            />
            <Area type="monotone" dataKey="activity" stroke="#0284c7" fillOpacity={1} fill="url(#colorActivity)" strokeWidth={2} isAnimationActive={true} />
            <Area type="monotone" dataKey="risk" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisk)" strokeWidth={2} isAnimationActive={true} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
