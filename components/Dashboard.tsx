
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { SystemStats, ScrapedData, LogEntry } from '../types';

interface DashboardProps {
  stats: SystemStats;
  data: ScrapedData[];
  logs: LogEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, data, logs }) => {
  // Generate some dummy chart data based on real states
  const chartData = [
    { name: 'Mon', count: 120 },
    { name: 'Tue', count: 450 },
    { name: 'Wed', count: 320 },
    { name: 'Thu', count: 210 },
    { name: 'Fri', count: 540 },
    { name: 'Sat', count: 180 },
    { name: 'Sun', count: stats.totalScraped },
  ];

  const pieData = [
    { name: 'Cleaned', value: 85 },
    { name: 'Duplicate', value: 10 },
    { name: 'Errors', value: 5 },
  ];

  const COLORS = ['#4f46e5', '#94a3b8', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Records (MySQL)" 
          value={stats.totalScraped.toLocaleString()} 
          icon="fa-database" 
          color="text-indigo-600"
          bg="bg-indigo-50"
        />
        <StatCard 
          label="Active Pipelines" 
          value={stats.activePipelines.toString()} 
          icon="fa-robot" 
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard 
          label="Success Rate" 
          value={`${stats.successRate}%`} 
          icon="fa-check-circle" 
          color="text-amber-600"
          bg="bg-amber-50"
        />
        <StatCard 
          label="Storage Usage" 
          value={stats.dbStorageSize} 
          icon="fa-server" 
          color="text-slate-600"
          bg="bg-slate-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Extraction Volume (7 Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Area type="monotone" dataKey="count" stroke="#4f46e5" fillOpacity={1} fill="url(#colorCount)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Data Integrity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs font-medium text-slate-500">
             <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-indigo-600"></div> Clean</div>
             <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-slate-400"></div> Dupes</div>
             <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-500"></div> Error</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent System Events</h3>
          <button className="text-indigo-600 font-medium text-sm hover:underline">View All Logs</button>
        </div>
        <div className="divide-y divide-slate-50">
          {logs.slice(0, 5).map((log) => (
            <div key={log.id} className="p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
              <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                log.level === 'ERROR' ? 'bg-red-500' : log.level === 'WARN' ? 'bg-amber-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm text-slate-700 font-medium">{log.message}</p>
                <span className="text-xs text-slate-400">{log.timestamp}</span>
              </div>
            </div>
          ))}
          {logs.length === 0 && (
             <div className="p-8 text-center text-slate-400 italic">No events logged yet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; icon: string; color: string; bg: string }> = ({ label, value, icon, color, bg }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-10 h-10 ${bg} ${color} rounded-lg flex items-center justify-center`}>
        <i className={`fas ${icon} text-lg`}></i>
      </div>
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live</span>
    </div>
    <h4 className="text-slate-500 text-sm font-medium">{label}</h4>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

export default Dashboard;
