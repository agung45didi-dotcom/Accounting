import React from 'react';
import { 
  Building2, 
  LayoutDashboard, 
  BookOpen, 
  FileSpreadsheet, 
  LineChart, 
  PieChart, 
  Wallet,
  Settings,
  ShieldCheck
} from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'coa', label: 'Chart of Accounts', icon: BookOpen },
    { id: 'journal', label: 'Journal Entries', icon: FileSpreadsheet },
    { id: 'general_ledger', label: 'General Ledger', icon: Wallet },
    { id: 'trial_balance', label: 'Trial Balance', icon: LineChart },
    { id: 'reports', label: 'Financial Reports', icon: PieChart },
  ];

  return (
    <div className="w-72 bg-[#0a0f1a] text-white flex flex-col h-screen fixed left-0 top-0 border-r border-white/10 shadow-2xl z-20">
      <div className="p-6 flex items-center gap-4 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/50 border border-white/10">
          <Building2 className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Sistem Yayasan</h1>
          <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-semibold mt-0.5 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Yayasan Pusat
          </p>
        </div>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">
          Financial Suite
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive 
                  ? 'bg-white/10 text-white shadow-inner border border-white/10 backdrop-blur-sm' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5 bg-gradient-to-t from-black/20 to-transparent">
        <button 
          onClick={() => onViewChange('settings')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group border border-transparent ${
            currentView === 'settings'
              ? 'bg-white/10 text-white shadow-inner border-white/10 backdrop-blur-sm'
              : 'text-gray-400 hover:bg-white/5 hover:text-white hover:border-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <Settings className={`w-5 h-5 transition-colors ${currentView === 'settings' ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
            Pengaturan Sistem
          </div>
        </button>
      </div>
    </div>
  );
};
