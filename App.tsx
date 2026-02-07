
import React, { useState, useEffect, useCallback } from 'react';
import { 
  ScraperConfig, 
  ScrapedData, 
  LogEntry, 
  TaskStatus, 
  SystemStats 
} from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ScraperControl from './components/ScraperControl';
import LogConsole from './components/LogConsole';
import ResultsTable from './components/ResultsTable';
import { simulateScrape } from './services/scraperEngine';

const INITIAL_CONFIGS: ScraperConfig[] = [
  {
    id: '1',
    name: 'E-Commerce Tracker',
    targetUrl: 'https://example-shop.com/deals',
    paginationSelector: '.next-page',
    selectors: {
      title: 'h2.product-name',
      price: '.price-tag',
      description: '.short-desc',
      date: '.listing-date',
      link: 'a.buy-link'
    },
    requestInterval: 3000,
    maxPages: 5
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pipelines' | 'database' | 'logs'>('dashboard');
  const [configs, setConfigs] = useState<ScraperConfig[]>(INITIAL_CONFIGS);
  const [data, setData] = useState<ScrapedData[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isScraping, setIsScraping] = useState(false);
  const [stats, setStats] = useState<SystemStats>({
    totalScraped: 0,
    activePipelines: 1,
    successRate: 98.4,
    dbStorageSize: '12.4 MB'
  });

  const addLog = useCallback((message: string, level: 'INFO' | 'WARN' | 'ERROR' = 'INFO') => {
    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100));
  }, []);

  const runScrape = async (configId: string) => {
    const config = configs.find(c => c.id === configId);
    if (!config || isScraping) return;

    setIsScraping(true);
    addLog(`Pipeline trigger: ${config.name}`, 'INFO');
    
    try {
      const results = await simulateScrape(config, (msg, lvl) => addLog(msg, lvl || 'INFO'));
      setData(prev => [...results, ...prev]);
      setStats(prev => ({
        ...prev,
        totalScraped: prev.totalScraped + results.length
      }));
      addLog(`Pipeline ${config.name} finished successfully.`, 'INFO');
    } catch (err) {
      addLog(`Pipeline ${config.name} failed. Check console for details.`, 'ERROR');
    } finally {
      setIsScraping(false);
    }
  };

  const clearData = () => {
    setData([]);
    setStats(prev => ({ ...prev, totalScraped: 0 }));
    addLog('Database cleared manually.', 'WARN');
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 bg-slate-50 overflow-y-auto">
        <header className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">ScrapeFlow Pro</h1>
            <p className="text-sm text-slate-500">Automated Data Extraction & Lifecycle Management</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => runScrape(configs[0].id)}
              disabled={isScraping}
              className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors ${
                isScraping 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isScraping ? (
                <><i className="fas fa-spinner fa-spin"></i> Running...</>
              ) : (
                <><i className="fas fa-play"></i> Run All Pipelines</>
              )}
            </button>
            <button 
              onClick={clearData}
              className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <i className="fas fa-trash-alt mr-2"></i> Clear DB
            </button>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <Dashboard stats={stats} data={data} logs={logs} />
          )}
          
          {activeTab === 'pipelines' && (
            <ScraperControl 
              configs={configs} 
              onRun={runScrape} 
              isScraping={isScraping} 
            />
          )}

          {activeTab === 'database' && (
            <ResultsTable data={data} />
          )}

          {activeTab === 'logs' && (
            <LogConsole logs={logs} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
