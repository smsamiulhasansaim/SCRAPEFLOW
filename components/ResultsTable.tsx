
import React, { useState } from 'react';
import { ScrapedData } from '../types';

interface ResultsTableProps {
  data: ScrapedData[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Extracted Datasets</h2>
          <p className="text-sm text-slate-500">Structured data normalized from HTML targets</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input 
              type="text" 
              placeholder="Search database..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all w-64"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <i className="fas fa-file-export"></i> Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest border-b border-slate-100">
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Extracted At</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    item.status === 'CLEAN' ? 'bg-indigo-100 text-indigo-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 max-w-xs">
                  <div className="text-sm font-semibold text-slate-800 truncate">{item.title}</div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">{item.link}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-slate-800">${item.price}</span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
                </td>
                <td className="px-6 py-4 text-xs text-slate-400">
                  {new Date(item.scrapedAt).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-slate-400 hover:text-indigo-600"><i className="fas fa-eye"></i></button>
                    <button className="text-slate-400 hover:text-red-500"><i className="fas fa-trash"></i></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                  <i className="fas fa-inbox text-4xl mb-3 block opacity-20"></i>
                  No records found in current view.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
        <span className="text-xs text-slate-500">Showing {filteredData.length} of {data.length} records</span>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs hover:bg-slate-50 disabled:opacity-50" disabled>Prev</button>
          <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
        </div>
      </div>
    </div>
  );
};

export default ResultsTable;
