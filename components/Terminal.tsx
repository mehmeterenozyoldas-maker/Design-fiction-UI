import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface TerminalProps {
  logs: LogEntry[];
}

export const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-panel-bg border border-slate-800 rounded-sm overflow-hidden relative">
      <div className="bg-slate-900/80 px-3 py-1 border-b border-slate-800 flex justify-between items-center">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">System Log</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-slate-600"></div>
          <div className="w-2 h-2 rounded-full bg-slate-600"></div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 font-mono text-xs space-y-1 scrollbar-hide">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-2 animate-fadeIn opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
            <span className={`shrink-0 ${
              log.level === 'ERROR' ? 'text-red-500' :
              log.level === 'WARN' ? 'text-yellow-500' :
              log.level === 'SUCCESS' ? 'text-neon-blue' : 'text-slate-300'
            }`}>
              {log.level}
            </span>
            <span className="text-slate-300 break-all">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      
      {/* Decorative corners */}
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-neon-blue/30"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-neon-blue/30"></div>
    </div>
  );
};