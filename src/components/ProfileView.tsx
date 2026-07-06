import React from 'react';
import { User, Mail, Shield, Smartphone, Key, Lock, Bell, CheckCircle2 } from 'lucide-react';

export const ProfileView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Profil Saya</h2>
        <p className="text-sm text-gray-500 mt-1">Kelola informasi personal dan pengaturan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden text-center p-8">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-indigo-100 to-blue-50 flex items-center justify-center text-indigo-700 font-bold text-3xl border border-indigo-200/50 shadow-inner mb-6 relative group">
              AD
              <button className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <span className="text-xs font-semibold">Ubah Foto</span>
              </button>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Admin User</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">Financial Controller</p>
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Akun Aktif
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 p-6 space-y-4">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100 pb-2">Keamanan Singkat</h4>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-gray-700">Autentikasi 2 Faktor Aktif</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Key className="w-4 h-4 text-gray-400" />
              <span className="text-gray-700">Ganti password 2 bulan lalu</span>
            </div>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100 bg-white">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-500" />
                Informasi Personal
              </h3>
            </div>
            <div className="p-8 space-y-6 bg-gray-50/30">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nama Depan</label>
                  <input 
                    type="text" 
                    defaultValue="Admin" 
                    className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nama Belakang</label>
                  <input 
                    type="text" 
                    defaultValue="User" 
                    className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" /> Email Address
                </label>
                <input 
                  type="email" 
                  defaultValue="admin@yayasan.org" 
                  className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 text-gray-500" 
                  readOnly
                />
                <p className="text-xs text-gray-400 mt-1.5">Email tidak dapat diubah karena merupakan identitas login.</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Smartphone className="w-3.5 h-3.5" /> Nomor Telepon
                </label>
                <input 
                  type="tel" 
                  defaultValue="+62 812-3456-7890" 
                  className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                />
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-100">
                <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all active:scale-95">
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </div>

          {/* Security & Password */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100 bg-white flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Lock className="w-5 h-5 text-gray-500" />
                Ganti Password
              </h3>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Password Saat Ini</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Password Baru</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Konfirmasi Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="block w-full rounded-xl border-gray-300 shadow-sm border p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white" 
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-100">
                <button className="px-6 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 shadow-sm transition-all active:scale-95">
                  Update Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
