import React, { useState } from 'react';
import { Settings, Globe, Moon, Bell, MonitorSmartphone, Type, CreditCard, Clock } from 'lucide-react';
import { CustomSelect } from './CustomSelect';

export const PreferencesView: React.FC = () => {
  const [language, setLanguage] = useState('id');
  const [theme, setTheme] = useState('system');
  const [currencyFormat, setCurrencyFormat] = useState('idr');
  const [timezone, setTimezone] = useState('asia_jakarta');
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [inAppNotifications, setInAppNotifications] = useState(true);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Preferensi Akun</h2>
        <p className="text-sm text-gray-500 mt-1">Sesuaikan tampilan, bahasa, dan pengalaman personal Anda di dalam aplikasi.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Appearance & Theme */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Moon className="w-5 h-5 text-indigo-500" />
              Tampilan & Tema
            </h3>
          </div>
          <div className="p-8 space-y-6 bg-gray-50/30">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Tema Antarmuka</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'light', label: 'Terang', icon: MonitorSmartphone },
                  { id: 'dark', label: 'Gelap', icon: Moon },
                  { id: 'system', label: 'Sistem', icon: Settings },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                      theme === t.id
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <t.icon className={`w-5 h-5 ${theme === t.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                    <span className="font-semibold text-sm">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Region & Language */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-500" />
              Regional & Bahasa
            </h3>
          </div>
          <div className="p-8 space-y-8 bg-gray-50/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Type className="w-4 h-4" /> Bahasa Aplikasi
                </label>
                <CustomSelect
                  value={language}
                  onChange={setLanguage}
                  options={[
                    { id: 'id', label: 'Bahasa Indonesia' },
                    { id: 'en', label: 'English (US)' },
                  ]}
                  buttonClassName="w-full flex items-center justify-between gap-3 bg-white border border-gray-300 hover:border-indigo-400 text-gray-900 text-sm font-semibold py-3 px-4 rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Zona Waktu
                </label>
                <CustomSelect
                  value={timezone}
                  onChange={setTimezone}
                  options={[
                    { id: 'asia_jakarta', label: '(GMT+07:00) Jakarta' },
                    { id: 'asia_makassar', label: '(GMT+08:00) Makassar' },
                    { id: 'asia_jayapura', label: '(GMT+09:00) Jayapura' },
                  ]}
                  buttonClassName="w-full flex items-center justify-between gap-3 bg-white border border-gray-300 hover:border-indigo-400 text-gray-900 text-sm font-semibold py-3 px-4 rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> Format Mata Uang
                </label>
                <CustomSelect
                  value={currencyFormat}
                  onChange={setCurrencyFormat}
                  options={[
                    { id: 'idr', label: 'Rupiah (Rp)' },
                    { id: 'usd', label: 'US Dollar ($)' },
                  ]}
                  buttonClassName="w-full flex items-center justify-between gap-3 bg-white border border-gray-300 hover:border-indigo-400 text-gray-900 text-sm font-semibold py-3 px-4 rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-500" />
              Notifikasi
            </h3>
          </div>
          <div className="p-8 space-y-6 bg-gray-50/30">
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Notifikasi Dalam Aplikasi</h4>
                  <p className="text-xs text-gray-500 mt-1">Terima pemberitahuan langsung di dalam aplikasi (bel notifikasi).</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={inAppNotifications} onChange={(e) => setInAppNotifications(e.target.checked)} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Notifikasi Email</h4>
                  <p className="text-xs text-gray-500 mt-1">Kirim ringkasan aktivitas dan peringatan keamanan ke email Anda.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={emailNotifications} onChange={(e) => setEmailNotifications(e.target.checked)} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-gray-100">
              <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all active:scale-95">
                Simpan Preferensi
              </button>
            </div>
          </div>
        </div>

        {/* Accessibility */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <MonitorSmartphone className="w-5 h-5 text-indigo-500" />
              Aksesibilitas
            </h3>
          </div>
          <div className="p-8 space-y-6 bg-gray-50/30">
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Kurangi Animasi</h4>
                  <p className="text-xs text-gray-500 mt-1">Nonaktifkan animasi transisi dan efek visual untuk kinerja lebih cepat.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Mode Kontras Tinggi</h4>
                  <p className="text-xs text-gray-500 mt-1">Meningkatkan kontras warna teks dan latar belakang untuk keterbacaan.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
