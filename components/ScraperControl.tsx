
import React from 'react';
import { ScraperConfig } from '../types';

interface ScraperControlProps {
  configs: ScraperConfig[];
  onRun: (id: string) => void;
  isScraping: boolean;
}

const ScraperControl: React.FC<ScraperControlProps> = ({ configs, onRun, isScraping }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Scraping Pipelines</h2>
          <p className="text-sm text-slate-500">Configure and monitor your automated agents</p>
        </div>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-700 transition-colors">
          <i className="fas fa-plus mr-2"></i> New Pipeline
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {configs.map((config) => (
          <div key={config.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:border-indigo-300 transition-all">
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-2xl">
                    <i className="fas fa-microchip"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{config.name}</h3>
                    <p className="text-sm text-slate-400 font-mono">{config.targetUrl}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    IDLE / READY
                  </div>
                  <button 
                    onClick={() => onRun(config.id)}
                    disabled={isScraping}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isScraping ? <i className="fas fa-sync fa-spin"></i> : <i className="fas fa-play mr-2"></i>}
                    Run Now
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pagination</span>
                  <p className="text-sm font-medium text-slate-700">{config.maxPages} Pages Limit</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Delay</span>
                  <p className="text-sm font-medium text-slate-700">{config.requestInterval}ms (Anti-Block)</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Storage</span>
                  <p className="text-sm font-medium text-slate-700">MySQL / sc_deals_v2</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cron Schedule</span>
                  <p className="text-sm font-medium text-slate-700">0 0 * * * (Daily)</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">BeautifulSoup4</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">MySQL-Connector</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">Requests</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">De-dupe v2</span>
              </div>
            </div>
            
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
               <span>Last execution: 2 hours ago</span>
               <div className="flex gap-4">
                  <button className="hover:text-indigo-600 transition-colors">Edit Selectors</button>
                  <button className="hover:text-indigo-600 transition-colors">View History</button>
                  <button className="text-red-400 hover:text-red-600 transition-colors">Delete</button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScraperControl;
