import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal } from 'lucide-react';

interface ActivityLogProps {
  logs: LogEntry[];
}

export const ActivityLog: React.FC<ActivityLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-nordic-panel overflow-hidden relative">
      <div className="bg-nordic-bg/50 px-4 py-3 border-b border-nordic-border flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-nordic-blue" />
          <span className="text-sm font-semibold text-nordic-darkblue font-sans">System Event Log</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-nordic-border"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-nordic-border"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2 scrollbar-hide">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 animate-fadeIn transition-opacity border-b border-nordic-border/30 pb-2 last:border-0">
            <span className="text-nordic-muted shrink-0 w-24">[{log.timestamp}]</span>
            <span className={`shrink-0 w-16 font-semibold ${
              log.level === 'ERROR' ? 'text-nordic-red' :
              log.level === 'WARN' ? 'text-amber-500' :
              log.level === 'SUCCESS' ? 'text-emerald-600' : 'text-nordic-blue'
            }`}>
              {log.level}
            </span>
            <span className="text-nordic-darkblue break-all">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
