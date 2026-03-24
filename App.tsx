import React, { useState, useEffect } from 'react';
import { ActivityLog } from './components/ActivityLog';
import { MainViewer } from './components/MainViewer';
import { ActivityChart } from './components/ActivityChart';
import { ViewMode, Detection, LogEntry } from './types';
import { 
  Shield, 
  Video, 
  Fingerprint, 
  Clock, 
  Network, 
  Menu, 
  MapPin, 
  FileText,
  AlertTriangle,
  Activity,
  User
} from 'lucide-react';

const CASE_ID = "2040-OSL-8921A";

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SURVEILLANCE);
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
    addLog("INITIALIZING POLITIET KONTROLL SYSTEM v9.2...", "INFO");
    setTimeout(() => addLog(`LOADING CASE FILE... ${CASE_ID}`, "INFO"), 500);
    setTimeout(() => addLog("ESTABLISHING SECURE CONNECTION TO DRONE NETWORK...", "INFO"), 1200);
    setTimeout(() => addLog("LIVE FEED ESTABLISHED. ENCRYPTION LEVEL: QUANTUM", "SUCCESS"), 2500);
  }, []);

  const handleModeChange = (mode: ViewMode) => {
    if (mode === viewMode) return;
    
    setViewMode(mode);
    setDetections([]); // Clear detections on mode change
    
    switch(mode) {
      case ViewMode.SURVEILLANCE:
        addLog(`SWITCHING TO LIVE DRONE SURVEILLANCE FEED`, "INFO");
        break;
      case ViewMode.BIOMETRIC:
        addLog(`ACTIVATING FACIAL AND GAIT RECOGNITION SCANNERS`, "WARN");
        handleBiometricScan();
        break;
      case ViewMode.TIMELINE:
        addLog(`RECONSTRUCTING EVENT TIMELINE FROM CCTV DATA...`, "INFO");
        break;
      case ViewMode.FORENSIC:
        addLog(`APPLYING SPECTRAL FORENSIC FILTERS`, "INFO");
        break;
      case ViewMode.NETWORK:
        addLog(`ANALYZING SUSPECT COMMUNICATION NETWORK...`, "WARN");
        break;
    }
  };

  const handleBiometricScan = () => {
    setScanning(true);
    addLog("RUNNING BIOMETRIC MATCHING ALGORITHM...", "INFO");
    
    // Simulate processing time
    setTimeout(() => {
      setScanning(false);
      const newDetections: Detection[] = [
        { id: 1, x: 45, y: 55, r: 15, confidence: 0.98, type: 'PERSON', label: 'MATCH: SUSPECT A' },
        { id: 2, x: 70, y: 30, r: 12, confidence: 0.85, type: 'PERSON', label: 'UNKNOWN' },
      ];
      setDetections(newDetections);
      addLog(`SCAN COMPLETE: ${newDetections.length} INDIVIDUALS IDENTIFIED`, "SUCCESS");
      newDetections.forEach(d => {
        if (d.label?.includes('MATCH')) {
          addLog(`ALERT: ${d.label} DETECTED AT (${d.x}, ${d.y})`, "ERROR");
        } else {
          addLog(`INDIVIDUAL #${d.id}: LOCATED AT (${d.x}, ${d.y})`, "INFO");
        }
      });
    }, 2500);
  };

  return (
    <div className="w-screen h-screen bg-nordic-bg text-nordic-text font-sans flex overflow-hidden selection:bg-nordic-blue selection:text-white">
      
      {/* Sidebar Navigation */}
      <div className={`border-r border-nordic-border bg-nordic-panel flex flex-col transition-all duration-300 shadow-sm z-30 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <div className="h-16 flex items-center justify-center border-b border-nordic-border bg-nordic-bg/50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Shield className="text-nordic-blue" size={24} strokeWidth={1.5} />
            {sidebarOpen && <span className="font-sans font-semibold text-lg tracking-wide text-nordic-darkblue">POLITIET</span>}
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-1 p-3">
          <div className="text-[10px] font-semibold text-nordic-muted uppercase tracking-wider mb-2 px-2 opacity-70">
            {sidebarOpen ? 'Investigation Tools' : 'Tools'}
          </div>
          <NavButton 
            active={viewMode === ViewMode.SURVEILLANCE} 
            onClick={() => handleModeChange(ViewMode.SURVEILLANCE)} 
            icon={<Video size={18}/>} 
            label="Surveillance Feed" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.BIOMETRIC} 
            onClick={() => handleModeChange(ViewMode.BIOMETRIC)} 
            icon={<Fingerprint size={18}/>} 
            label="Biometric Scan" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.TIMELINE} 
            onClick={() => handleModeChange(ViewMode.TIMELINE)} 
            icon={<Clock size={18}/>} 
            label="Event Timeline" 
            expanded={sidebarOpen}
          />
          <NavButton 
            active={viewMode === ViewMode.FORENSIC} 
            onClick={() => handleModeChange(ViewMode.FORENSIC)} 
            icon={<Activity size={18}/>} 
            label="Scene Forensics" 
            expanded={sidebarOpen}
          />
           <NavButton 
            active={viewMode === ViewMode.NETWORK} 
            onClick={() => handleModeChange(ViewMode.NETWORK)} 
            icon={<Network size={18}/>} 
            label="Suspect Network" 
            expanded={sidebarOpen}
          />
        </div>

        <div className="p-4 border-t border-nordic-border bg-nordic-bg/30">
           {sidebarOpen && (
             <div className="mb-4">
                <div className="text-[10px] font-semibold text-nordic-muted uppercase tracking-wider mb-2">System Status</div>
                <div className="flex items-center justify-between text-xs font-mono text-nordic-darkblue mb-1">
                   <span>Uplink</span>
                   <span className="text-emerald-600 font-semibold">SECURE</span>
                </div>
                 <div className="w-full bg-nordic-border h-1.5 rounded-full overflow-hidden">
                   <div className="bg-nordic-blue w-[92%] h-full rounded-full"></div>
                 </div>
             </div>
           )}
           <NavButton 
            active={false} 
            onClick={() => addLog("GENERATING CASE REPORT...", "INFO")} 
            icon={<FileText size={18}/>} 
            label="Generate Report" 
            expanded={sidebarOpen}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative bg-nordic-bg">
        
        {/* Header */}
        <header className="h-16 bg-nordic-panel border-b border-nordic-border flex items-center justify-between px-6 z-20 shadow-sm">
           <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold text-nordic-muted uppercase tracking-wider">Active Case</span>
                <span className="font-mono text-sm font-semibold text-nordic-darkblue">{CASE_ID}</span>
              </div>
              <div className="h-8 w-px bg-nordic-border"></div>
              <span className="text-xs font-medium text-nordic-red px-2.5 py-1 border border-nordic-red/20 rounded-md bg-nordic-red/5 flex items-center gap-1.5">
                <AlertTriangle size={12} />
                HIGH PRIORITY
              </span>
           </div>
           <div className="flex items-center gap-6 text-xs font-mono">
              <div className="flex items-center gap-2 text-nordic-muted">
                <MapPin size={14} />
                <span>59.9139° N, 10.7522° E (OSLO)</span>
              </div>
              <div className="flex items-center gap-2 text-nordic-blue font-semibold bg-nordic-blue/5 px-3 py-1.5 rounded-md border border-nordic-blue/10">
                 <div className="w-2 h-2 bg-nordic-blue rounded-full animate-pulse"></div>
                 LIVE FEED
              </div>
              <div className="h-8 w-px bg-nordic-border"></div>
              <div className="flex items-center gap-2 text-nordic-darkblue">
                <User size={14} />
                <span>OFFICER: K. LARSEN</span>
              </div>
           </div>
        </header>

        {/* Workspace Grid */}
        <main className="flex-1 p-4 gap-4 grid grid-cols-12 grid-rows-6 overflow-hidden">
          
          {/* Main Viewport */}
          <div className="col-span-9 row-span-4 relative group rounded-xl overflow-hidden shadow-sm border border-nordic-border bg-nordic-panel">
             <MainViewer mode={viewMode} detections={detections} scanning={scanning} />
          </div>

          {/* Right Info Panel */}
          <div className="col-span-3 row-span-4 flex flex-col gap-4">
             <div className="flex-1 rounded-xl overflow-hidden shadow-sm border border-nordic-border bg-nordic-panel">
                <ActivityChart />
             </div>
             <div className="h-1/3 bg-nordic-panel border border-nordic-border rounded-xl p-4 font-mono text-xs overflow-hidden relative shadow-sm">
                 <h3 className="text-nordic-darkblue font-semibold mb-3 flex items-center gap-2 text-sm font-sans">
                   <FileText size={16} className="text-nordic-blue"/> 
                   CASE METADATA
                 </h3>
                 <div className="space-y-3 text-nordic-muted">
                    <div className="flex justify-between items-center border-b border-nordic-border/50 pb-1">
                      <span>INCIDENT_TIME</span>
                      <span className="text-nordic-darkblue font-medium">23:42:11 CET</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-nordic-border/50 pb-1">
                      <span>DRONE_ALTITUDE</span>
                      <span className="text-nordic-darkblue font-medium">120m</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-nordic-border/50 pb-1">
                      <span>VISIBILITY</span>
                      <span className="text-nordic-darkblue font-medium">CLEAR</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-nordic-border/50 pb-1">
                      <span>SUSPECTS_LOGGED</span>
                      <span className="text-nordic-darkblue font-medium">2</span>
                    </div>
                 </div>
             </div>
          </div>

          {/* Bottom Console / Log */}
          <div className="col-span-12 row-span-2 flex gap-4">
            <div className="w-1/3 bg-nordic-panel border border-nordic-border rounded-xl p-4 relative overflow-hidden shadow-sm">
               <div className="font-sans text-sm font-semibold text-nordic-darkblue mb-2 flex items-center gap-2">
                 <Activity size={16} className="text-nordic-blue" />
                 AI PREDICTIVE ANALYSIS
               </div>
               <div className="font-mono text-xs text-nordic-muted h-full overflow-hidden leading-relaxed">
                 {`> Analyzing suspect trajectory...
> Probability of fleeing via E18: 87%
> Cross-referencing registered vehicles...
> Match found: Black SUV, Reg #AB12345
> Alerting units in Sector 4.
> Calculating interception vectors...
> Optimal intercept point: 59.9112° N, 10.7331° E
> ETA: 3 mins 42 secs`}
               </div>
            </div>
            <div className="w-2/3 rounded-xl overflow-hidden shadow-sm border border-nordic-border bg-nordic-panel">
              <ActivityLog logs={logs} />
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
}> = ({ active, onClick, icon, label, expanded }) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 group ${
        active 
        ? 'bg-nordic-blue/10 text-nordic-blue font-medium' 
        : 'text-nordic-muted hover:bg-nordic-bg hover:text-nordic-darkblue'
      }`}
    >
      <div className={`${active ? 'text-nordic-blue' : 'text-nordic-muted group-hover:text-nordic-blue'}`}>
        {icon}
      </div>
      {expanded && (
        <span className={`font-sans text-sm ${active ? 'font-semibold' : ''}`}>
          {label}
        </span>
      )}
    </button>
  );
};

export default App;