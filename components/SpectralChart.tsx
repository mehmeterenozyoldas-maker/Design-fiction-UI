import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = Array.from({ length: 23 }, (_, i) => ({
  band: `B${i + 1}`,
  radiance: Math.random() * 0.5 + 0.2 + (i > 10 && i < 15 ? 0.4 : 0),
  reflectance: Math.random() * 0.3 + 0.1,
}));

export const SpectralChart: React.FC = () => {
  return (
    <div className="h-full w-full bg-panel-bg border border-slate-800 rounded-sm relative p-2">
       <div className="absolute top-2 left-3 z-10">
        <span className="text-xs font-mono text-neon-orange uppercase tracking-wider">Spectral Signature</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorRef" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffaa00" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ffaa00" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis dataKey="band" tick={{fill: '#475569', fontSize: 10}} interval={2} />
          <YAxis hide domain={[0, 1.2]} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            itemStyle={{ color: '#e2e8f0', fontSize: '12px', fontFamily: 'monospace' }}
            labelStyle={{ color: '#94a3b8', fontSize: '10px' }}
          />
          <Area type="monotone" dataKey="radiance" stroke="#00f3ff" fillOpacity={1} fill="url(#colorRad)" strokeWidth={2} isAnimationActive={true} />
          <Area type="monotone" dataKey="reflectance" stroke="#ffaa00" fillOpacity={1} fill="url(#colorRef)" strokeWidth={1} strokeDasharray="4 4" isAnimationActive={true} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};