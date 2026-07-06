import React, { useState } from 'react';
import { Tenant, Institution } from '../types';
import { Building2, Building, ShieldCheck, Save, Users, Bell, Key, Plus, Trash2, Edit2 } from 'lucide-react';

interface SettingsViewProps {
  tenants: Tenant[];
  institutions: Institution[];
  selectedTenantId: string;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ tenants, institutions, selectedTenantId }) => {
  const [activeTab, setActiveTab] = useState<'organization' | 'team' | 'security'>('organization');
  
  const currentTenant = tenants.find(t => t.id === selectedTenantId);
  const tenantInstitutions = institutions.filter(i => i.tenantId === selectedTenantId);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Pengaturan Sistem</h2>
        <p className="text-sm text-gray-500 mt-1">Kelola data yayasan, unit institusi, dan preferensi sistem.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {[
            { id: 'organization', label: 'Data Yayasan & Unit', icon: Building2 },
            { id: 'team', label: 'Pengelola & Akses', icon: Users },
            { id: 'security', label: 'Keamanan Sistem', icon: Key },
            { id: 'notifications', label: 'Notifikasi', icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'}`} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === 'organization' && (
            <>
              {/* Foundation Details */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-100 bg-white">
                  <h3 className="text-lg font-bold text-gray-900">Profil Yayasan</h3>
                  <p className="text-sm text-gray-500 mt-1">Perbarui informasi utama untuk yayasan terpilih.</p>
                </div>
                <div className="p-8 space-y-6 bg-gray-50/30">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nama Yayasan</label>
                      <input 
                        type="text" 
                        defaultValue={currentTenant?.name} 
                        className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nomor Registrasi / Akta</label>
                      <input 
                        type="text" 
                        defaultValue="YYSN-2023-4481" 
                        className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Alamat Lengkap</label>
                    <textarea 
                      rows={3} 
                      defaultValue="Jl. Pendidikan No. 45, Jakarta Selatan, 12190" 
                      className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                    />
                  </div>
                  <div className="flex justify-end pt-4 border-t border-gray-100">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all active:scale-95">
                      <Save className="w-4 h-4" /> Simpan Perubahan
                    </button>
                  </div>
                </div>
              </div>

              {/* Entity Units */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
                <div className="px-8 py-6 border-b border-gray-100 bg-white flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Unit / Institusi Yayasan</h3>
                    <p className="text-sm text-gray-500 mt-1">Kelola sekolah, panti, atau unit operasional di bawah yayasan ini.</p>
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                    <Plus className="w-4 h-4" /> Tambah Unit
                  </button>
                </div>
                <div className="divide-y divide-gray-100">
                  {tenantInstitutions.map(inst => (
                    <div key={inst.id} className="p-6 hover:bg-gray-50/80 transition-colors flex justify-between items-center group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
                          <Building className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-gray-900">{inst.name}</h4>
                          <p className="text-xs text-gray-500 mt-0.5 font-mono">ID: {inst.id.toUpperCase()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab !== 'organization' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 p-12 text-center">
              <ShieldCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Modul Sedang Dikembangkan</h3>
              <p className="text-gray-500">Konfigurasi untuk modul ini sedang dalam tahap pengembangan sistem pusat.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
