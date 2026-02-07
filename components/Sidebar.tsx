
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-line', label: 'System Overview' },
    { id: 'pipelines', icon: 'fa-robot', label: 'Automation Tasks' },
    { id: 'database', icon: 'fa-database', label: 'MySQL Storage' },
    { id: 'logs', icon: 'fa-terminal', label: 'Process Logs' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center text-white text-xl">
            <i className="fas fa-bolt"></i>
          </div>
          <div>
            <span className="block font-bold text-white tracking-tight">SCRAPEFLOW</span>
            <span className="text-xs font-mono text-indigo-400">v2.4.0-STABLE</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white' 
                : 'hover:bg-slate-800 text-slate-400'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4 mb-4">
          <p className="text-xs font-bold text-slate-500 mb-2 uppercase">Server Health</p>
          <div className="flex items-center justify-between text-sm mb-1">
            <span>CPU Usage</span>
            <span className="text-green-400">12%</span>
          </div>
          <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-400 h-full w-[12%]"></div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          Pipeline Engine Ready
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
