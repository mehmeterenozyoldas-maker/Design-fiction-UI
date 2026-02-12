import React, { useState, useEffect } from 'react';
import { ViewMode, Detection } from '../types';

interface MainViewerProps {
  mode: ViewMode;
  detections: Detection[];
  scanning: boolean;
}

export const MainViewer: React.FC<MainViewerProps> = ({ mode, detections, scanning }) => {
  const [loading, setLoading] = useState(false);
  
  // Effect to simulate loading glitch when mode changes
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [mode]);

  // Determine CSS filters based on mode to simulate different bands/processing
  const getFilterStyle = () => {
    switch (mode) {
      case ViewMode.RAW:
        return 'grayscale(100%) contrast(120%) brightness(0.8)'; // Band 10 approximation
      case ViewMode.RGB:
        return 'saturate(110%) contrast(110%)'; // Normal RGB
      case ViewMode.PCA:
        return 'hue-rotate(180deg) contrast(150%) saturate(150%)'; // False color PCA look
      case ViewMode.EDGE:
        return 'invert(100%) grayscale(100%) contrast(300%)'; // High contrast for edges
      case ViewMode.OBJECT:
        return 'sepia(100%) hue-rotate(-50deg) saturate(200%) contrast(120%)'; // Orange/Infrared look
      default:
        return 'none';
    }
  };

  return (
    <div className="relative w-full h-full bg-black overflow-hidden group border border-slate-800 rounded-sm">
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 grid-bg opacity-30 pointer-events-none"></div>

      {/* Crosshairs */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-cyan-900/50 -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-1/2 h-full w-[1px] bg-cyan-900/50 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 border border-neon-blue/30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-neon-blue"></div>
        <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-neon-blue"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-neon-blue"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-neon-blue"></div>
      </div>

      {/* The "Satellite" Image */}
      {/* Using a specific high-res industrial/aerial like image from picsum or similar placeholder service */}
      <div className={`w-full h-full transition-all duration-700 ease-in-out ${loading ? 'opacity-50 scale-105 blur-sm' : 'opacity-100 scale-100'}`}>
         <img 
          src="https://picsum.photos/seed/wyvern001/1200/800" 
          alt="Satellite Feed" 
          className="w-full h-full object-cover"
          style={{ filter: getFilterStyle() }}
        />
        {/* Edge detection overlay simulation (only visible in EDGE mode) */}
        {mode === ViewMode.EDGE && (
          <div className="absolute inset-0 bg-blend-difference mix-blend-exclusion opacity-50 pointer-events-none" 
               style={{ backgroundImage: 'url(https://picsum.photos/seed/wyvern001/1200/800)', filter: 'invert(1) blur(1px)' }}>
          </div>
        )}
      </div>

      {/* Scanning Bar */}
      {scanning && (
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          <div className="w-full h-1 bg-neon-blue shadow-[0_0_15px_#00f3ff] absolute top-0 animate-[scan_2s_linear_infinite] opacity-50"></div>
        </div>
      )}

      {/* Detections Overlay */}
      <svg className="absolute inset-0 z-30 w-full h-full pointer-events-none">
        {detections.map((d) => (
          <g key={d.id} className="animate-pulse-fast">
            <circle 
              cx={`${d.x}%`} 
              cy={`${d.y}%`} 
              r={d.r} 
              fill="rgba(255, 170, 0, 0.15)" 
              stroke="#ffaa00" 
              strokeWidth="1.5"
            />
            <text x={`${d.x}%`} y={`${d.y + 10}%`} fill="#ffaa00" fontSize="10" fontFamily="monospace" textAnchor="middle">
              CONF: {(d.confidence * 100).toFixed(0)}%
            </text>
             {/* Crosshair on target */}
             <line x1={`${d.x - 2}%`} y1={`${d.y}%`} x2={`${d.x + 2}%`} y2={`${d.y}%`} stroke="#ffaa00" strokeWidth="1" />
             <line x1={`${d.x}%`} y1={`${d.y - 2}%`} x2={`${d.x}%`} y2={`${d.y + 2}%`} stroke="#ffaa00" strokeWidth="1" />
          </g>
        ))}
      </svg>

      {/* HUD Info */}
      <div className="absolute bottom-8 left-8 z-40 font-mono text-xs text-neon-blue space-y-1">
        <div className="bg-black/50 px-2 py-1 border-l-2 border-neon-blue">
          MODE: {mode}
        </div>
        <div className="bg-black/50 px-2 py-1 border-l-2 border-neon-blue">
          ZOOM: 1.0x
        </div>
        <div className="bg-black/50 px-2 py-1 border-l-2 border-neon-blue">
          FILTER: {loading ? 'CALIBRATING...' : 'ACTIVE'}
        </div>
      </div>
    </div>
  );
};