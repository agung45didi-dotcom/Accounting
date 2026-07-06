import React, { useState, useMemo } from 'react';
import { ChartOfAccount, JournalEntry } from '../types';
import { formatCurrency } from '../data';
import { Printer, Download } from 'lucide-react';

interface ReportsViewProps {
  journals: JournalEntry[];
  accounts: ChartOfAccount[];
}

type ReportType = 'posisi_keuangan' | 'aktifitas' | 'perubahan_asset' | 'arus_kas';

export const ReportsView: React.FC<ReportsViewProps> = ({ journals, accounts }) => {
  const [activeReport, setActiveReport] = useState<ReportType>('posisi_keuangan');

  const balances = useMemo(() => {
    const bals: Record<string, number> = {};
    accounts.forEach(acc => bals[acc.id] = 0);
    
    journals.forEach(journal => {
      journal.lines.forEach(line => {
        const acc = accounts.find(a => a.id === line.accountId);
        if (!acc) return;
        
        const isDebitNormal = acc.type === 'Asset' || acc.type === 'Expense';
        if (isDebitNormal) {
          bals[acc.id] += line.debit - line.credit;
        } else {
          bals[acc.id] += line.credit - line.debit;
        }
      });
    });
    return bals;
  }, [journals, accounts]);

  const getTotalByType = (type: string) => {
    return accounts
      .filter(a => a.type === type)
      .reduce((sum, acc) => sum + (balances[acc.id] || 0), 0);
  };

  const renderPosisiKeuangan = () => {
    const assets = accounts.filter(a => a.type === 'Asset');
    const liabilities = accounts.filter(a => a.type === 'Liability');
    const netAssets = accounts.filter(a => a.type === 'Net Asset');
    
    const totalAssets = getTotalByType('Asset');
    const totalLiabilities = getTotalByType('Liability');
    
    const totalRevenue = getTotalByType('Revenue');
    const totalExpense = getTotalByType('Expense');
    const surplusDeficit = totalRevenue - totalExpense;
    
    const totalNetAssets = getTotalByType('Net Asset') + surplusDeficit;

    return (
      <div className="bg-white p-12 max-w-5xl mx-auto border border-gray-200/80 shadow-lg rounded-xl">
        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <h2 className="text-3xl font-serif font-bold text-gray-900 uppercase tracking-widest">Laporan Posisi Keuangan</h2>
          <p className="text-gray-500 font-medium mt-2">Per 31 Desember 2023</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="font-bold text-xl border-b-2 border-gray-900 pb-2 mb-6 uppercase tracking-wider">Aset</h3>
            <div className="space-y-3">
              {assets.map(acc => (
                balances[acc.id] !== 0 && (
                  <div key={acc.id} className="flex justify-between text-sm">
                    <span className="text-gray-800">{acc.name}</span>
                    <span className="font-mono">{formatCurrency(balances[acc.id])}</span>
                  </div>
                )
              ))}
            </div>
            <div className="flex justify-between font-bold text-lg mt-8 pt-3 border-t border-gray-400">
              <span className="uppercase tracking-wider text-sm">Total Aset</span>
              <span className="font-mono text-indigo-700">{formatCurrency(totalAssets)}</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl border-b-2 border-gray-900 pb-2 mb-6 uppercase tracking-wider">Liabilitas</h3>
            <div className="space-y-3">
              {liabilities.map(acc => (
                balances[acc.id] !== 0 && (
                  <div key={acc.id} className="flex justify-between text-sm">
                    <span className="text-gray-800">{acc.name}</span>
                    <span className="font-mono">{formatCurrency(balances[acc.id])}</span>
                  </div>
                )
              ))}
              {liabilities.length === 0 || totalLiabilities === 0 ? <div className="text-sm italic text-gray-400">Tidak ada liabilitas</div> : null}
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-3 border-t border-gray-200">
              <span className="uppercase tracking-wider text-sm">Total Liabilitas</span>
              <span className="font-mono text-indigo-700">{formatCurrency(totalLiabilities)}</span>
            </div>

            <h3 className="font-bold text-xl border-b-2 border-gray-900 pb-2 mt-12 mb-6 uppercase tracking-wider">Aset Netto</h3>
            <div className="space-y-3">
              {netAssets.map(acc => (
                balances[acc.id] !== 0 && (
                  <div key={acc.id} className="flex justify-between text-sm">
                    <span className="text-gray-800">{acc.name}</span>
                    <span className="font-mono">{formatCurrency(balances[acc.id])}</span>
                  </div>
                )
              ))}
              <div className="flex justify-between text-sm">
                <span className="text-gray-800">Surplus (Defisit) Tahun Berjalan</span>
                <span className="font-mono">{formatCurrency(surplusDeficit)}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-3 border-t border-gray-200">
              <span className="uppercase tracking-wider text-sm">Total Aset Netto</span>
              <span className="font-mono text-indigo-700">{formatCurrency(totalNetAssets)}</span>
            </div>
            
            <div className="flex justify-between font-bold text-xl mt-8 pt-4 border-t-4 border-double border-gray-900 bg-gray-50 -mx-4 px-4 pb-4">
              <span className="uppercase tracking-wider text-sm self-center">Total Liabilitas & Aset Netto</span>
              <span className="font-mono text-indigo-800">{formatCurrency(totalLiabilities + totalNetAssets)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLaporanAktifitas = () => {
    const revenues = accounts.filter(a => a.type === 'Revenue');
    const expenses = accounts.filter(a => a.type === 'Expense');
    
    const totalRevenue = getTotalByType('Revenue');
    const totalExpense = getTotalByType('Expense');
    const surplusDeficit = totalRevenue - totalExpense;

    return (
      <div className="bg-white p-12 max-w-4xl mx-auto border border-gray-200/80 shadow-lg rounded-xl">
        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <h2 className="text-3xl font-serif font-bold text-gray-900 uppercase tracking-widest">Laporan Aktifitas</h2>
          <p className="text-gray-500 font-medium mt-2">Untuk periode yang berakhir pada 31 Desember 2023</p>
        </div>
        
        <div className="space-y-10">
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-indigo-900 border-b border-indigo-100 pb-2">Pendapatan</h3>
            <div className="space-y-3 px-4">
              {revenues.map(acc => (
                balances[acc.id] !== 0 && (
                  <div key={acc.id} className="flex justify-between text-sm">
                    <span className="text-gray-800">{acc.name}</span>
                    <span className="font-mono">{formatCurrency(balances[acc.id])}</span>
                  </div>
                )
              ))}
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-gray-300">
              <span className="uppercase tracking-wider text-sm">Total Pendapatan</span>
              <span className="font-mono text-indigo-700">{formatCurrency(totalRevenue)}</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-rose-900 border-b border-rose-100 pb-2">Beban operasional</h3>
            <div className="space-y-3 px-4">
              {expenses.map(acc => (
                balances[acc.id] !== 0 && (
                  <div key={acc.id} className="flex justify-between text-sm">
                    <span className="text-gray-800">{acc.name}</span>
                    <span className="font-mono">{formatCurrency(balances[acc.id])}</span>
                  </div>
                )
              ))}
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-gray-300">
              <span className="uppercase tracking-wider text-sm">Total Beban</span>
              <span className="font-mono text-rose-700">{formatCurrency(totalExpense)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-xl mt-12 pt-6 border-t-4 border-double border-gray-900 bg-gray-50 p-6 rounded-lg">
            <span className="uppercase tracking-widest">Surplus / (Defisit)</span>
            <span className={`font-mono text-2xl ${surplusDeficit < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {formatCurrency(surplusDeficit)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderPerubahanAsset = () => {
    const totalRevenue = getTotalByType('Revenue');
    const totalExpense = getTotalByType('Expense');
    const surplusDeficit = totalRevenue - totalExpense;
    const beginningBalance = 0; 

    return (
      <div className="bg-white p-12 max-w-4xl mx-auto border border-gray-200/80 shadow-lg rounded-xl">
        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <h2 className="text-3xl font-serif font-bold text-gray-900 uppercase tracking-widest">Laporan Perubahan Aset Netto</h2>
          <p className="text-gray-500 font-medium mt-2">Untuk periode yang berakhir pada 31 Desember 2023</p>
        </div>
        
        <div className="space-y-6">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Aset Netto Awal Tahun</span>
            <span className="font-mono">{formatCurrency(beginningBalance)}</span>
          </div>
          <div className="flex justify-between text-base">
            <span className="pl-6 text-gray-800">Surplus (Defisit) Tahun Berjalan</span>
            <span className="font-mono">{formatCurrency(surplusDeficit)}</span>
          </div>
          <div className="flex justify-between text-base text-gray-500">
            <span className="pl-6">Penyesuaian periode lalu</span>
            <span className="font-mono">{formatCurrency(0)}</span>
          </div>
          
          <div className="flex justify-between items-center font-bold text-xl mt-10 pt-6 border-t-4 border-double border-gray-900 bg-gray-50 p-6 rounded-lg">
            <span className="uppercase tracking-widest">Aset Netto Akhir Tahun</span>
            <span className="font-mono text-indigo-800 text-2xl">{formatCurrency(beginningBalance + surplusDeficit)}</span>
          </div>
        </div>
      </div>
    );
  };

  const renderArusKas = () => {
    const totalRevenue = getTotalByType('Revenue'); 
    const totalExpense = getTotalByType('Expense'); 
    const cashFlowOperations = totalRevenue - totalExpense;
    
    return (
      <div className="bg-white p-12 max-w-4xl mx-auto border border-gray-200/80 shadow-lg rounded-xl">
        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <h2 className="text-3xl font-serif font-bold text-gray-900 uppercase tracking-widest">Laporan Arus Kas</h2>
          <p className="text-gray-500 font-medium mt-2">Untuk periode yang berakhir pada 31 Desember 2023</p>
        </div>
        
        <div className="space-y-10">
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-gray-900 border-b border-gray-200 pb-2">Arus Kas dari Aktivitas Operasi</h3>
            <div className="flex justify-between text-sm px-4 py-2 hover:bg-gray-50 transition-colors">
              <span className="text-gray-800">Penerimaan Kas dari Donatur & SPP</span>
              <span className="font-mono">{formatCurrency(totalRevenue)}</span>
            </div>
            <div className="flex justify-between text-sm px-4 py-2 hover:bg-gray-50 transition-colors">
              <span className="text-gray-800">Pembayaran Kas untuk Pegawai & Operasional</span>
              <span className="font-mono text-rose-600">({formatCurrency(totalExpense)})</span>
            </div>
            <div className="flex justify-between font-bold text-base mt-3 pt-3 border-t border-gray-300">
              <span className="uppercase tracking-wider text-sm">Kas Bersih dari Aktivitas Operasi</span>
              <span className="font-mono">{formatCurrency(cashFlowOperations)}</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-gray-900 border-b border-gray-200 pb-2">Arus Kas dari Aktivitas Investasi</h3>
            <div className="flex justify-between text-sm px-4 text-gray-500 italic">
              <span>Tidak ada aktivitas investasi</span>
              <span className="font-mono">{formatCurrency(0)}</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-gray-900 border-b border-gray-200 pb-2">Arus Kas dari Aktivitas Pendanaan</h3>
            <div className="flex justify-between text-sm px-4 text-gray-500 italic">
              <span>Tidak ada aktivitas pendanaan</span>
              <span className="font-mono">{formatCurrency(0)}</span>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <div className="flex justify-between font-bold text-lg border-b border-gray-300 pb-4 mb-4">
              <span className="uppercase tracking-widest text-sm self-center">Kenaikan (Penurunan) Bersih Kas</span>
              <span className="font-mono">{formatCurrency(cashFlowOperations)}</span>
            </div>
            <div className="flex justify-between text-base mb-4">
              <span className="text-gray-600">Kas dan Setara Kas Awal Periode</span>
              <span className="font-mono">{formatCurrency(0)}</span>
            </div>
            <div className="flex justify-between items-center font-bold text-xl pt-4 border-t-4 border-double border-gray-900">
              <span className="uppercase tracking-widest">Kas Akhir Periode</span>
              <span className="font-mono text-2xl text-indigo-800">{formatCurrency(cashFlowOperations)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-200/60">
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
          {[
            { id: 'posisi_keuangan', label: 'Posisi Keuangan' },
            { id: 'aktifitas', label: 'Aktifitas' },
            { id: 'perubahan_asset', label: 'Perubahan Aset Netto' },
            { id: 'arus_kas', label: 'Arus Kas' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveReport(tab.id as ReportType)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all whitespace-nowrap ${
                activeReport === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
            <Printer className="w-4 h-4" /> Print
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-colors">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>
      
      <div className="print:m-0 print:p-0">
        {activeReport === 'posisi_keuangan' && renderPosisiKeuangan()}
        {activeReport === 'aktifitas' && renderLaporanAktifitas()}
        {activeReport === 'perubahan_asset' && renderPerubahanAsset()}
        {activeReport === 'arus_kas' && renderArusKas()}
      </div>
    </div>
  );
};
