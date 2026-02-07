
import React from 'react';
import { LogEntry } from '../types';

interface LogConsoleProps {
  logs: LogEntry[];
}

const LogConsole: React.FC<LogConsoleProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col h-[calc(100vh-250px)]">
      <div className="bg-slate-800 px-6 py-3 flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5 mr-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs font-bold text-slate-400 font-mono tracking-wider">SYSTEM_LOGS_STREAM</span>
        </div>
        <div className="flex gap-4 text-[10px] text-slate-500 font-bold uppercase">
          <span>Buffer: 100 lines</span>
          <span>Status: Listening</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 font-mono text-sm space-y-2 custom-scrollbar">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-4 group">
            <span className="text-slate-600 flex-shrink-0 select-none">[{log.timestamp}]</span>
            <span className={`flex-shrink-0 font-bold w-12 ${
              log.level === 'ERROR' ? 'text-red-400' : log.level === 'WARN' ? 'text-amber-400' : 'text-indigo-400'
            }`}>
              {log.level}
            </span>
            <span className={`break-all ${
              log.level === 'ERROR' ? 'text-red-200' : log.level === 'WARN' ? 'text-amber-100' : 'text-slate-300'
            }`}>
              {log.message}
            </span>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-slate-600 italic">Starting engine... ready for input.</div>
        )}
        <div className="flex gap-4 animate-pulse">
           <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
           <span className="text-indigo-400 font-bold">INFO</span>
           <span className="text-slate-300">_</span>
        </div>
      </div>

      <div className="bg-slate-900 border-t border-slate-800 p-2 flex gap-4">
        <button className="text-[10px] font-bold text-slate-500 hover:text-white transition-colors px-2 uppercase">Clear Terminal</button>
        <button className="text-[10px] font-bold text-slate-500 hover:text-white transition-colors px-2 uppercase">Pause Stream</button>
        <button className="text-[10px] font-bold text-slate-500 hover:text-white transition-colors px-2 uppercase ml-auto">Export Output</button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
};

export default LogConsole;
