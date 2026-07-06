import React from 'react';
import { ChartOfAccount } from '../types';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface COAViewProps {
  accounts: ChartOfAccount[];
}

export const COAView: React.FC<COAViewProps> = ({ accounts }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Chart of Accounts</h2>
          <p className="text-sm text-gray-500 mt-1">Manage the ledger structure (Buku Besar)</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm hover:shadow-md hover:shadow-indigo-500/20 active:scale-95">
          <Plus className="w-4 h-4" /> Add Account
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Code</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Account Name</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Classification</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {accounts.sort((a, b) => a.code.localeCompare(b.code)).map((acc) => (
              <tr key={acc.id} className="hover:bg-gray-50/80 transition-colors group">
                <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-semibold text-indigo-600">{acc.code}</td>
                <td className="px-8 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{acc.name}</td>
                <td className="px-8 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 inline-flex text-[11px] leading-5 font-bold uppercase tracking-wider rounded-lg border
                    ${acc.type === 'Asset' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' : 
                      acc.type === 'Liability' ? 'bg-rose-50 text-rose-700 border-rose-200/50' : 
                      acc.type === 'Net Asset' ? 'bg-purple-50 text-purple-700 border-purple-200/50' : 
                      acc.type === 'Revenue' ? 'bg-blue-50 text-blue-700 border-blue-200/50' : 
                      'bg-amber-50 text-amber-700 border-amber-200/50'}`}>
                    {acc.type}
                  </span>
                </td>
                <td className="px-8 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {accounts.length === 0 && (
              <tr>
                <td colSpan={4} className="px-8 py-12 text-center text-sm text-gray-500 font-medium">
                  No accounts found. Start building your chart of accounts.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
