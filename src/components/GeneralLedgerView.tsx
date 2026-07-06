import React, { useState, useMemo } from 'react';
import { ChartOfAccount, JournalEntry } from '../types';
import { formatCurrency } from '../data';
import { Wallet } from 'lucide-react';
import { CustomSelect } from './CustomSelect';

interface GeneralLedgerViewProps {
  journals: JournalEntry[];
  accounts: ChartOfAccount[];
}

export const GeneralLedgerView: React.FC<GeneralLedgerViewProps> = ({ journals, accounts }) => {
  const [selectedAccountId, setSelectedAccountId] = useState<string>(accounts[0]?.id || '');

  const accountOptions = [...accounts].sort((a, b) => a.code.localeCompare(b.code)).map(acc => ({
    id: acc.id,
    label: `${acc.code} — ${acc.name}`
  }));

  const ledgerData = useMemo(() => {
    if (!selectedAccountId) return [];
    
    let runningBalance = 0;
    const entries: any[] = [];
    
    const account = accounts.find(a => a.id === selectedAccountId);
    if (!account) return [];
    
    const isDebitNormal = account.type === 'Asset' || account.type === 'Expense';

    journals.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).forEach(journal => {
      const relatedLines = journal.lines.filter(l => l.accountId === selectedAccountId);
      
      relatedLines.forEach(line => {
        if (isDebitNormal) {
          runningBalance += line.debit - line.credit;
        } else {
          runningBalance += line.credit - line.debit;
        }
        
        entries.push({
          date: journal.date,
          description: journal.description,
          ref: journal.id,
          debit: line.debit,
          credit: line.credit,
          balance: runningBalance
        });
      });
    });
    
    return entries;
  }, [journals, selectedAccountId, accounts]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">General Ledger</h2>
          <p className="text-sm text-gray-500 mt-1">Detailed account transactions (Buku Besar Rinci)</p>
        </div>
        <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-200">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Account</label>
          <div className="w-64">
            <CustomSelect 
              value={selectedAccountId} 
              onChange={setSelectedAccountId}
              options={accountOptions}
              placeholder="Select an account"
            />
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Date</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Description</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Ref</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Debit</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Credit</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Balance</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {ledgerData.length > 0 ? (
              ledgerData.map((entry, idx) => (
                <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-mono text-gray-500">
                    {new Date(entry.date).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-8 py-4 text-sm font-medium text-gray-900">{entry.description}</td>
                  <td className="px-8 py-4 whitespace-nowrap text-[10px] font-bold text-gray-400 uppercase tracking-widest">{entry.ref}</td>
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-medium text-gray-900 text-right">
                    {entry.debit > 0 ? formatCurrency(entry.debit) : '-'}
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-medium text-gray-900 text-right">
                    {entry.credit > 0 ? formatCurrency(entry.credit) : '-'}
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-bold text-indigo-700 text-right bg-indigo-50/30">
                    {formatCurrency(entry.balance)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-8 py-16 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">No Transactions</h3>
                  <p className="text-gray-500">No journal entries found for this account.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
