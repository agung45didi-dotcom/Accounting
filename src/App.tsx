import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { COAView } from './components/COAView';
import { JournalView } from './components/JournalView';
import { GeneralLedgerView } from './components/GeneralLedgerView';
import { TrialBalanceView } from './components/TrialBalanceView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { ProfileView } from './components/ProfileView';
import { PreferencesView } from './components/PreferencesView';
import { ViewState } from './types';
import { 
  INITIAL_TENANTS, 
  INITIAL_INSTITUTIONS, 
  INITIAL_COA, 
  INITIAL_JOURNALS 
} from './data';
import { Building, TrendingUp, Users, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  
  const [tenants] = useState(INITIAL_TENANTS);
  const [institutions] = useState(INITIAL_INSTITUTIONS);
  const [accounts] = useState(INITIAL_COA);
  const [journals] = useState(INITIAL_JOURNALS);

  const [selectedTenantId, setSelectedTenantId] = useState<string>(tenants[0].id);
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>(
    institutions.filter(i => i.tenantId === tenants[0].id)[0]?.id || ''
  );

  useEffect(() => {
    const insts = institutions.filter(i => i.tenantId === selectedTenantId);
    if (insts.length > 0) {
      setSelectedInstitutionId(insts[0].id);
    } else {
      setSelectedInstitutionId('');
    }
  }, [selectedTenantId, institutions]);

  const activeAccounts = accounts.filter(a => a.tenantId === selectedTenantId);
  const activeJournals = journals.filter(j => j.institutionId === selectedInstitutionId);
  const currentInst = institutions.find(i => i.id === selectedInstitutionId);

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 flex flex-col ml-72 min-w-0">
        <Header 
          tenants={tenants}
          institutions={institutions}
          selectedTenantId={selectedTenantId}
          selectedInstitutionId={selectedInstitutionId}
          onTenantChange={setSelectedTenantId}
          onInstitutionChange={setSelectedInstitutionId}
          onViewChange={setCurrentView}
        />
        
        <main className="flex-1 p-10 overflow-y-auto">
          {currentView === 'dashboard' && (
            <div className="space-y-8 max-w-7xl mx-auto">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Financial Overview</h2>
                <p className="text-sm text-gray-500 mt-1">Real-time metrics for <span className="font-semibold text-gray-700">{currentInst?.name || 'the selected entity'}</span>.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/60 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-24 h-24 text-indigo-600" />
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Transactions</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-gray-900">{activeJournals.length}</p>
                        <span className="text-xs font-medium text-green-600 flex items-center bg-green-50 px-1.5 py-0.5 rounded-md"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 12%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/60 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                    <Building className="w-24 h-24 text-teal-600" />
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Accounts</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-gray-900">{activeAccounts.length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/60 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                    <Users className="w-24 h-24 text-purple-600" />
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Entity Units</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-gray-900">
                          {institutions.filter(i => i.tenantId === selectedTenantId).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <h3 className="text-lg font-bold text-gray-900">Recent Journal Entries</h3>
                  <button onClick={() => setCurrentView('journal')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">View All</button>
                </div>
                <div className="p-0">
                  {activeJournals.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {activeJournals.slice(0, 5).map(j => (
                        <div key={j.id} className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors group">
                          <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs uppercase border border-indigo-100">
                              {j.id.slice(0, 2)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{j.description}</p>
                              <p className="text-xs text-gray-500 font-mono mt-0.5">{new Date(j.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })} • Ref: {j.id.toUpperCase()}</p>
                            </div>
                          </div>
                          <div className="text-xs font-bold bg-gray-100 px-3 py-1.5 rounded-lg text-gray-600 uppercase tracking-wider">
                            {j.lines.length} Lines
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <p className="text-gray-500 font-medium">No recent activity for this unit.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          
          <div className="max-w-7xl mx-auto">
            {currentView === 'coa' && (
              <COAView accounts={activeAccounts} />
            )}
            
            {currentView === 'journal' && (
              <JournalView journals={activeJournals} accounts={activeAccounts} />
            )}
            
            {currentView === 'general_ledger' && (
              <GeneralLedgerView journals={activeJournals} accounts={activeAccounts} />
            )}
            
            {currentView === 'trial_balance' && (
              <TrialBalanceView journals={activeJournals} accounts={activeAccounts} />
            )}
            
            {currentView === 'reports' && (
              <ReportsView journals={activeJournals} accounts={activeAccounts} />
            )}
            
            {currentView === 'settings' && (
              <SettingsView 
                tenants={tenants} 
                institutions={institutions} 
                selectedTenantId={selectedTenantId} 
              />
            )}
            
            {currentView === 'profile' && (
              <ProfileView />
            )}
            
            {currentView === 'preferences' && (
              <PreferencesView />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
