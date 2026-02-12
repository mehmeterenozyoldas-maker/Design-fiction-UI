import React, { useState, useEffect, useCallback } from 'react';
import { Terminal } from './components/Terminal';
import { MainViewer } from './components/MainViewer';
import { SpectralChart } from './components/SpectralChart';
import { ViewMode, Detection, LogEntry } from './types';
import { 
  Scan, 
  Aperture, 
  Layers, 
  Activity, 
  Disc, 
  Terminal as TerminalIcon, 
  Map as MapIcon, 
  Download,
  AlertCircle
} from 'lucide-react';

// Mock Constants based on Python code
const TOTAL_BANDS = 23;
const IMAGE_ID = "wyvern_dragonette-001_20240930T070744_08fd7f5a";

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.RAW);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [scanning, setScanning] = useState(false);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const addLog = (message: string, level: LogEntry['level'] = 'INFO') => {
    setLogs(prev => [...prev, {
      id: Date.now(),
      timestamp: new Date().toISOString().split('T')[1].slice(0, 12),
      level,
      message
    }]);
  };

  // Initial Load Sequence
  useEffect(() => {
    addLog("INITIALIZING WYVERN OS v4.2.0...", "INFO");
    setTimeout(() => addLog(`CONNECTING TO STAC API... ${IMAGE_ID}`, "INFO"), 500);
    setTimeout(() => addLog("DOWNLOADING CLOUD OPTIMIZED GEOTIFF...", "INFO"), 1200);
    setTimeout(() => addLog("ASSET LOADED: 23 BANDS [HYPERSPECTRAL]", "SUCCESS"), 2500);
  }, []);

  const handleModeChange = (mode: ViewMode) => {
    if (mode === viewMode) return;
    
    setViewMode(mode);
    setDetections([]); // Clear detections on mode change
    
    switch(mode) {
      case ViewMode.RAW:
        addLog(`SWITCHING TO BAND 10 (~650nm) VISUALIZATION`, "INFO");
        break;
      case ViewMode.RGB:
        addLog(`COMPOSITING BANDS R[4], G[3], B[2]`, "INFO");
        break;
      case ViewMode.PCA:
        addLog(`EXECUTING PCA TRANSFORM (N_COMPONENTS=3)...`, "WARN");
        setTimeout(() => addLog(`PCA EIGENVECTORS CALCULATED`, "SUCCESS"), 800);
        break;
      case ViewMode.EDGE:
        addLog(`APPLYING CANNY EDGE DETECTION (50, 150)`, "INFO");
        break;
      case ViewMode.OBJECT:
        addLog(`INITIALIZING HOUGH CIRCLE TRANSFORM...`, "WARN");
        handleObjectDetection();
        break;
    }
  };

  const handleObjectDetection = () => {
    setScanning(true);
    addLog("CV2.HOUGHCIRCLES: dp=1.2, minDist=100, p1=100, p2=20", "INFO");
    
    // Simulate processing time
    setTimeout(() => {
      setScanning(false);
      const newDetections: Detection[] = [
        { id: 1, x: 30, y: 40, r: 25, confidence: 0.92, type: 'STORAGE_TANK' },
        { id: 2, x: 65, y: 25, r: 20, confidence: 0.88, type: 'SILO' },
        { id: 3, x: 55, y: 70, r: 35, confidence: 0.95, type: 'STORAGE_TANK' },
      ];
      setDetections(newDetections);
      addLog(`DETECTION COMPLETE: ${newDetections.length} OBJECTS FOUND`, "SUCCESS");
      newDetections.forEach(d => {
        addLog(`OBJ #${d.id}: CIRCLE AT (${d.x}, ${d.y}) R=${d.r}`, "INFO");
      });
    }, 2000);
  };

  return (
    <div className="w-screen h-screen bg-dark-bg text-slate-200 font-sans flex overflow-hidden scanlines selection:bg-neon-blue selection:text-black">
      
      {/* Sidebar Navigation */}
      <div className={`border-r border-slate-800 bg-panel-bg flex flex-col transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <div className="h-16 flex items-center justify-center border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Aperture className="text-neon-blue animate-spin-slow" size={24} />
            {sidebarOpen && <span className="font-display font-bold text-xl tracking-widest text-white">WYVERN<span className="text-neon-blue">OS</span></span>}
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-2 p-2">
          <NavButton 
            active={viewMode === ViewMode.RAW} 
            onClick={() => handleModeChange(ViewMode.RAW)} 
            icon={<Layers size={20}/>} 
            label="RAW BAND 10" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.RGB} 
            onClick={() => handleModeChange(ViewMode.RGB)} 
            icon={<MapIcon size={20}/>} 
            label="RGB COMPOSITE" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.PCA} 
            onClick={() => handleModeChange(ViewMode.PCA)} 
            icon={<Activity size={20}/>} 
            label="PCA TRANSFORM" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.EDGE} 
            onClick={() => handleModeChange(ViewMode.EDGE)} 
            icon={<Scan size={20}/>} 
            label="EDGE DETECTION" 
            expanded={sidebarOpen}
          />
           <NavButton 
            active={viewMode === ViewMode.OBJECT} 
            onClick={() => handleModeChange(ViewMode.OBJECT)} 
            icon={<Disc size={20}/>} 
            label="HOUGH TRANSFORM" 
            expanded={sidebarOpen}
            color="orange"
          />
        </div>

        <div className="p-2 border-t border-slate-800">
           {sidebarOpen && (
             <div className="mb-4 px-2">
                <div className="text-[10px] text-slate-500 font-mono mb-1">SYSTEM STATUS</div>
                <div className="flex items-center justify-between text-xs font-mono text-neon-blue">
                   <span>MEM: 64TB</span>
                   <span>OK</span>
                </div>
                 <div className="w-full bg-slate-800 h-1 mt-1">
                   <div className="bg-neon-blue w-[70%] h-full"></div>
                 </div>
             </div>
           )}
           <NavButton 
            active={false} 
            onClick={() => addLog("EXPORTING TIFF...", "WARN")} 
            icon={<Download size={20}/>} 
            label="EXPORT TIFF" 
            expanded={sidebarOpen}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <header className="h-12 bg-panel-bg border-b border-slate-800 flex items-center justify-between px-4 z-20">
           <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-slate-500">ID: {IMAGE_ID}</span>
              <span className="font-mono text-xs text-neon-orange px-2 border border-neon-orange/30 rounded bg-neon-orange/10">
                CLOUD_OPT_GEOTIFF
              </span>
           </div>
           <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-slate-400">LAT: 53.5461 N</span>
              <span className="text-slate-400">LNG: 113.4938 W</span>
              <div className="flex items-center gap-2 text-neon-blue">
                 <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></div>
                 LIVE FEED
              </div>
           </div>
        </header>

        {/* Workspace Grid */}
        <main className="flex-1 p-2 gap-2 grid grid-cols-12 grid-rows-6 overflow-hidden bg-black/50 backdrop-blur-sm">
          
          {/* Main Viewport */}
          <div className="col-span-9 row-span-4 relative group">
             <MainViewer mode={viewMode} detections={detections} scanning={scanning} />
          </div>

          {/* Right Info Panel */}
          <div className="col-span-3 row-span-4 flex flex-col gap-2">
             <div className="flex-1">
                <SpectralChart />
             </div>
             <div className="h-1/3 bg-panel-bg border border-slate-800 p-3 font-mono text-xs overflow-hidden relative">
                 <div className="absolute top-0 left-0 w-full h-1 bg-neon-purple"></div>
                 <h3 className="text-neon-purple mb-2 flex items-center gap-2">
                   <Activity size={14}/> 
                   METADATA
                 </h3>
                 <div className="space-y-2 text-slate-400">
                    <div className="flex justify-between"><span>SUN_ELEV</span><span className="text-slate-200">45.2°</span></div>
                    <div className="flex justify-between"><span>CLOUD_COVER</span><span className="text-slate-200">1.2%</span></div>
                    <div className="flex justify-between"><span>OFF_NADIR</span><span className="text-slate-200">12.5°</span></div>
                    <div className="flex justify-between"><span>GSB</span><span className="text-slate-200">2.5m</span></div>
                    <div className="mt-4 pt-2 border-t border-slate-800">
                      <div className="text-neon-blue">BANDS: {TOTAL_BANDS}</div>
                      <div>RADIOMETRIC_RES: 12BIT</div>
                    </div>
                 </div>
             </div>
          </div>

          {/* Bottom Console / Log */}
          <div className="col-span-12 row-span-2 flex gap-2">
            <div className="w-1/3 bg-panel-bg border border-slate-800 p-2 relative overflow-hidden">
               <div className="absolute top-2 right-2">
                  <AlertCircle size={16} className="text-slate-600"/>
               </div>
               <div className="font-mono text-[10px] text-slate-500 mb-1">PYTHON KERNEL</div>
               <div className="font-mono text-xs text-green-500 h-full overflow-hidden opacity-70">
                 {`import rasterio
import numpy as np
from sklearn.decomposition import PCA
import cv2

# LOADING DRAGONETTE-001
src = rasterio.open(fname)
arr = src.read()
band = arr[10].astype(float)
#...
`}
               </div>
            </div>
            <div className="w-2/3">
              <Terminal logs={logs} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Helper sub-component for nav buttons
const NavButton: React.FC<{
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
  expanded: boolean;
  color?: 'blue' | 'orange';
}> = ({ active, onClick, icon, label, expanded, color = 'blue' }) => {
  const activeClass = color === 'blue' 
    ? 'bg-neon-blue/10 text-neon-blue border-r-2 border-neon-blue' 
    : 'bg-neon-orange/10 text-neon-orange border-r-2 border-neon-orange';
    
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 transition-all duration-200 hover:bg-slate-800/50 group ${active ? activeClass : 'text-slate-400 border-r-2 border-transparent'}`}
    >
      <div className={`${active ? (color === 'blue' ? 'text-neon-blue shadow-[0_0_10px_#00f3ff]' : 'text-neon-orange shadow-[0_0_10px_#ffaa00]') : ''}`}>
        {icon}
      </div>
      {expanded && (
        <span className={`font-mono text-sm tracking-wide ${active ? 'font-bold' : ''}`}>
          {label}
        </span>
      )}
    </button>
  );
};

export default App;