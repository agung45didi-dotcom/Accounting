import React, { useMemo } from 'react';
import { ChartOfAccount, JournalEntry } from '../types';
import { formatCurrency } from '../data';
import { CheckCircle2, AlertCircle, LineChart } from 'lucide-react';

interface TrialBalanceViewProps {
  journals: JournalEntry[];
  accounts: ChartOfAccount[];
}

export const TrialBalanceView: React.FC<TrialBalanceViewProps> = ({ journals, accounts }) => {
  const trialBalanceData = useMemo(() => {
    const balances: Record<string, { debit: number, credit: number, net: number, account: ChartOfAccount }> = {};
    
    accounts.forEach(acc => {
      balances[acc.id] = { debit: 0, credit: 0, net: 0, account: acc };
    });

    journals.forEach(journal => {
      journal.lines.forEach(line => {
        if (balances[line.accountId]) {
          balances[line.accountId].debit += line.debit;
          balances[line.accountId].credit += line.credit;
        }
      });
    });

    const result = Object.values(balances).map(item => {
      const isDebitNormal = item.account.type === 'Asset' || item.account.type === 'Expense';
      let netDebit = 0;
      let netCredit = 0;
      
      if (isDebitNormal) {
        const net = item.debit - item.credit;
        if (net >= 0) netDebit = net;
        else netCredit = Math.abs(net);
      } else {
        const net = item.credit - item.debit;
        if (net >= 0) netCredit = net;
        else netDebit = Math.abs(net);
      }
      
      return {
        ...item,
        netDebit,
        netCredit
      };
    }).filter(item => item.netDebit > 0 || item.netCredit > 0); 

    result.sort((a, b) => a.account.code.localeCompare(b.account.code));

    return result;
  }, [journals, accounts]);

  const totalDebit = trialBalanceData.reduce((sum, item) => sum + item.netDebit, 0);
  const totalCredit = trialBalanceData.reduce((sum, item) => sum + item.netCredit, 0);
  
  const isBalanced = totalDebit === totalCredit;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 bg-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Trial Balance</h2>
          <p className="text-sm text-gray-500 mt-1">Neraca Saldo as of {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border ${
          isBalanced 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
            : 'bg-rose-50 text-rose-700 border-rose-200/60'
        }`}>
          {isBalanced ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {isBalanced ? 'Balanced' : 'Unbalanced'}
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Account Code</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Account Name</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Debit</th>
              <th className="px-8 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Credit</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {trialBalanceData.map((row) => (
              <tr key={row.account.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-semibold text-indigo-600">{row.account.code}</td>
                <td className="px-8 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.account.name}</td>
                <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-medium text-gray-900 text-right">
                  {row.netDebit > 0 ? formatCurrency(row.netDebit) : '-'}
                </td>
                <td className="px-8 py-4 whitespace-nowrap text-sm font-mono font-medium text-gray-900 text-right">
                  {row.netCredit > 0 ? formatCurrency(row.netCredit) : '-'}
                </td>
              </tr>
            ))}
            {trialBalanceData.length === 0 && (
              <tr>
                <td colSpan={4} className="px-8 py-16 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <LineChart className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">No Data</h3>
                  <p className="text-gray-500">No active accounts to display for trial balance.</p>
                </td>
              </tr>
            )}
          </tbody>
          <tfoot className="bg-gray-50/80 border-t border-gray-200">
            <tr>
              <td colSpan={2} className="px-8 py-5 whitespace-nowrap text-sm font-bold text-gray-700 text-right uppercase tracking-widest">
                Grand Total
              </td>
              <td className={`px-8 py-5 whitespace-nowrap text-sm font-mono font-bold text-right border-t-4 ${
                !isBalanced ? 'border-rose-500 text-rose-600' : 'border-emerald-500 text-emerald-700 bg-emerald-50/30'
              }`}>
                {formatCurrency(totalDebit)}
              </td>
              <td className={`px-8 py-5 whitespace-nowrap text-sm font-mono font-bold text-right border-t-4 ${
                !isBalanced ? 'border-rose-500 text-rose-600' : 'border-emerald-500 text-emerald-700 bg-emerald-50/30'
              }`}>
                {formatCurrency(totalCredit)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
