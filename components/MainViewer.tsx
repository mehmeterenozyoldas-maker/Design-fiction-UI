import React, { useState, useEffect } from 'react';
import { ViewMode, Detection } from '../types';

interface MainViewerProps {
  mode: ViewMode;
  detections: Detection[];
  scanning: boolean;
}

export const MainViewer: React.FC<MainViewerProps> = ({ mode, detections, scanning }) => {
  const [loading, setLoading] = useState(false);
  
  // Effect to simulate loading when mode changes
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [mode]);

  // Determine CSS filters based on mode
  const getFilterStyle = () => {
    switch (mode) {
      case ViewMode.SURVEILLANCE:
        return 'contrast(105%) brightness(1.05)'; 
      case ViewMode.BIOMETRIC:
        return 'grayscale(80%) contrast(120%) brightness(0.9)';
      case ViewMode.TIMELINE:
        return 'sepia(30%) hue-rotate(180deg) contrast(110%)'; 
      case ViewMode.FORENSIC:
        return 'invert(10%) grayscale(50%) contrast(150%) hue-rotate(200deg)'; 
      case ViewMode.NETWORK:
        return 'blur(2px) brightness(0.7)'; 
      default:
        return 'none';
    }
  };

  return (
    <div className="relative w-full h-full bg-nordic-bg overflow-hidden group">
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 grid-bg opacity-50 pointer-events-none"></div>

      {/* Crosshairs */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-nordic-blue/20 -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-1/2 h-full w-[1px] bg-nordic-blue/20 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-nordic-blue/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-nordic-blue rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* The "Surveillance" Image */}
      <div className={`w-full h-full transition-all duration-700 ease-in-out ${loading ? 'opacity-50 scale-105 blur-sm' : 'opacity-100 scale-100'}`}>
         <img 
          src="https://picsum.photos/seed/oslo2040/1200/800" 
          alt="Surveillance Feed" 
          className="w-full h-full object-cover"
          style={{ filter: getFilterStyle() }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Scanning Bar */}
      {scanning && (
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          <div className="w-full h-24 bg-gradient-to-b from-transparent via-nordic-blue/20 to-transparent absolute top-0 animate-[scan_2s_linear_infinite]"></div>
          <div className="w-full h-px bg-nordic-blue absolute top-12 animate-[scan_2s_linear_infinite] shadow-[0_0_10px_#0284c7]"></div>
        </div>
      )}

      {/* Detections Overlay */}
      <svg className="absolute inset-0 z-30 w-full h-full pointer-events-none">
        {detections.map((d) => (
          <g key={d.id} className="animate-pulse-slow">
            <rect 
              x={`${d.x - d.r/2}%`} 
              y={`${d.y - d.r}%`} 
              width={`${d.r}%`} 
              height={`${d.r * 2}%`} 
              fill="rgba(239, 68, 68, 0.1)" 
              stroke={d.label?.includes('MATCH') ? '#ef4444' : '#0284c7'} 
              strokeWidth="2"
              rx="4"
            />
            <rect 
              x={`${d.x - d.r/2}%`} 
              y={`${d.y - d.r - 8}%`} 
              width={`${d.label ? d.label.length * 0.8 : 10}%`} 
              height="6%" 
              fill={d.label?.includes('MATCH') ? '#ef4444' : '#0284c7'} 
              rx="2"
            />
            <text x={`${d.x - d.r/2 + 1}%`} y={`${d.y - d.r - 4}%`} fill="#ffffff" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              {d.label || 'UNKNOWN'} ({(d.confidence * 100).toFixed(0)}%)
            </text>
          </g>
        ))}
      </svg>

      {/* HUD Info */}
      <div className="absolute bottom-6 left-6 z-40 font-mono text-xs text-nordic-darkblue space-y-2">
        <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded border border-nordic-border shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-nordic-blue"></span>
          MODE: {mode}
        </div>
        <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded border border-nordic-border shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-nordic-muted"></span>
          ZOOM: 1.0x
        </div>
      </div>
    </div>
  );
};
