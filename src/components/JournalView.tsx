import React, { useState } from 'react';
import { ChartOfAccount, JournalEntry } from '../types';
import { formatCurrency } from '../data';
import { Plus, X, FileSpreadsheet } from 'lucide-react';

interface JournalViewProps {
  journals: JournalEntry[];
  accounts: ChartOfAccount[];
}

export const JournalView: React.FC<JournalViewProps> = ({ journals, accounts }) => {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Journal Entries</h2>
            <p className="text-sm text-gray-500 mt-1">Record and view transactions (Jurnal Umum)</p>
          </div>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm active:scale-95 ${
              showAddForm 
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-500/20'
            }`}>
            {showAddForm ? <><X className="w-4 h-4"/> Cancel</> : <><Plus className="w-4 h-4" /> New Entry</>}
          </button>
        </div>
        
        {showAddForm && (
          <div className="p-8 border-b border-indigo-100 bg-indigo-50/30">
            <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-widest mb-6">Create Journal Entry</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Transaction Date</label>
                <input type="date" className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description / Memo</label>
                <input type="text" placeholder="What is this transaction for?" className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors" />
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-sm">
                Save Journal
              </button>
            </div>
          </div>
        )}

        <div className="divide-y divide-gray-100 bg-gray-50/30">
          {journals.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((journal) => (
            <div key={journal.id} className="p-8 hover:bg-white transition-colors group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{journal.description}</h3>
                  <p className="text-sm text-gray-500 mt-1 font-mono">{new Date(journal.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="text-[10px] font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-lg tracking-widest uppercase">
                  Ref: {journal.id}
                </div>
              </div>
              
              <div className="bg-white rounded-xl border border-gray-200/80 overflow-hidden shadow-sm">
                <table className="min-w-full divide-y divide-gray-100">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Account</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-widest w-40">Debit</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-widest w-40">Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {journal.lines.map((line) => {
                      const account = accounts.find(a => a.id === line.accountId);
                      return (
                        <tr key={line.id} className="hover:bg-gray-50/50">
                          <td className="px-6 py-3 text-sm text-gray-900 font-medium">
                            {line.credit > 0 && <span className="mr-8 inline-block"></span>}
                            <span className="font-mono text-gray-500 mr-2">{account?.code}</span>
                            {account?.name || 'Unknown Account'}
                          </td>
                          <td className="px-6 py-3 text-sm font-mono font-medium text-gray-900 text-right">
                            {line.debit > 0 ? formatCurrency(line.debit) : '-'}
                          </td>
                          <td className="px-6 py-3 text-sm font-mono font-medium text-gray-900 text-right">
                            {line.credit > 0 ? formatCurrency(line.credit) : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-gray-50/80 border-t border-gray-200">
                    <tr>
                      <td className="px-6 py-4 text-sm font-bold text-gray-700 text-right uppercase tracking-widest">Total</td>
                      <td className="px-6 py-4 text-sm font-mono font-bold text-indigo-700 text-right">
                        {formatCurrency(journal.lines.reduce((sum, l) => sum + l.debit, 0))}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono font-bold text-indigo-700 text-right">
                        {formatCurrency(journal.lines.reduce((sum, l) => sum + l.credit, 0))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          ))}
          
          {journals.length === 0 && (
            <div className="p-16 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileSpreadsheet className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No Journal Entries</h3>
              <p className="text-gray-500">Record your first transaction to see it here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
