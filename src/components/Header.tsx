import React, { useState, useRef, useEffect } from 'react';
import { Institution, Tenant } from '../types';
import { Building, Building2, Bell, LogOut, User, Settings } from 'lucide-react';
import { CustomSelect } from './CustomSelect';

import { ViewState } from '../types';

interface HeaderProps {
  tenants: Tenant[];
  institutions: Institution[];
  selectedTenantId: string;
  selectedInstitutionId: string;
  onTenantChange: (id: string) => void;
  onInstitutionChange: (id: string) => void;
  onViewChange: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = ({
  tenants,
  institutions,
  selectedTenantId,
  selectedInstitutionId,
  onTenantChange,
  onInstitutionChange,
  onViewChange
}) => {
  const filteredInstitutions = institutions.filter(i => i.tenantId === selectedTenantId);
  const tenantOptions = tenants.map(t => ({ id: t.id, label: t.name }));
  const institutionOptions = filteredInstitutions.map(i => ({ id: i.id, label: i.name }));
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/80 h-20 flex items-center justify-between px-10 sticky top-0 z-10 shadow-sm transition-all">
      <div className="flex items-center gap-8">
        <div className="relative group min-w-[200px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
            <Building2 className="w-3 h-3" /> Yayasan
          </label>
          <CustomSelect 
            value={selectedTenantId}
            onChange={onTenantChange}
            options={tenantOptions}
            buttonClassName="flex items-center justify-between gap-3 bg-transparent text-gray-900 text-sm font-bold w-full hover:text-indigo-600 transition-colors focus:outline-none"
          />
        </div>
        
        <div className="h-8 w-px bg-gray-200"></div>

        <div className="relative group min-w-[200px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
            <Building className="w-3 h-3" /> Unit Institusi
          </label>
          <CustomSelect 
            value={selectedInstitutionId}
            onChange={onInstitutionChange}
            options={institutionOptions.length > 0 ? institutionOptions : [{ id: '', label: 'No entities available' }]}
            buttonClassName="flex items-center justify-between gap-3 bg-transparent text-gray-900 text-sm font-bold w-full hover:text-indigo-600 transition-colors focus:outline-none"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>
        <div className="flex items-center gap-3 border-l border-gray-200 pl-6 relative" ref={profileRef}>
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors">Admin User</p>
              <p className="text-[11px] text-gray-500 font-medium">Financial Controller</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-100 to-blue-50 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-200/50 shadow-sm group-hover:shadow-md transition-all group-hover:scale-105">
              AD
            </div>
          </div>
          
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl shadow-gray-200/50 overflow-hidden transform origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-3 border-b border-gray-100 md:hidden">
                <p className="text-sm font-bold text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">Financial Controller</p>
              </div>
              <div className="p-1.5 space-y-0.5">
                <button 
                  onClick={() => {
                    onViewChange('profile');
                    setIsProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
                >
                  <User className="w-4 h-4 text-gray-400" />
                  Profil Saya
                </button>
                <button 
                  onClick={() => {
                    onViewChange('preferences');
                    setIsProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
                >
                  <Settings className="w-4 h-4 text-gray-400" />
                  Preferensi
                </button>
              </div>
              <div className="p-1.5 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors">
                  <LogOut className="w-4 h-4" />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
