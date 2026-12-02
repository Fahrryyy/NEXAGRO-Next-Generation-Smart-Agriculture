import { useState } from 'react';
import { ShieldCheck, Bell, Send, Zap, Save, CheckCircle, AlertTriangle } from 'lucide-react';
import type { HistoricalDataPoint } from '../../types';
import type { SensorData } from '../../types';

interface SettingsState {
  phMin: number;
  phMax: number;
  tdsMin: number;
  tdsMax: number;
  waterLevelMin: number;
  telegramAlert: boolean;
  autoMode: boolean;
  deviceName: string;
}

interface SettingsTabProps {
  settings: SettingsState;
  setSettings: React.Dispatch<React.SetStateAction<SettingsState>>;
  sensors: SensorData;
  userEmail: string;
  onSave: () => void;
}

export default function SettingsTab({
  settings,
  setSettings,
  sensors,
  userEmail,
  onSave,
}: SettingsTabProps) {
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleSave = () => {
    onSave();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      <div className="xl:col-span-8 flex flex-col gap-8">
        {/* Threshold settings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-1 border-b border-slate-100 pb-4">
            <ShieldCheck size={18} className="text-emerald-600" />
            <h3 className="text-slate-800 font-bold text-base">Ambang Batas Optimal</h3>
          </div>
          <p className="text-slate-500 text-xs mt-3 mb-6">
            Atur rentang aman untuk tiap parameter. Nilai di luar rentang ini akan memicu status
            "Perlu Aksi" dan notifikasi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Rentang pH Air
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  step="0.1"
                  value={settings.phMin}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, phMin: parseFloat(e.target.value) }))
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                />
                <span className="text-slate-400 text-xs shrink-0">sampai</span>
                <input
                  type="number"
                  step="0.1"
                  value={settings.phMax}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, phMax: parseFloat(e.target.value) }))
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Rentang Nutrisi TDS (PPM)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  step="10"
                  value={settings.tdsMin}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, tdsMin: parseInt(e.target.value) }))
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                />
                <span className="text-slate-400 text-xs shrink-0">sampai</span>
                <input
                  type="number"
                  step="10"
                  value={settings.tdsMax}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, tdsMax: parseInt(e.target.value) }))
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Batas Minimum Level Air (%)
              </label>
              <input
                type="number"
                step="5"
                value={settings.waterLevelMin}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, waterLevelMin: parseInt(e.target.value) }))
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Nama Perangkat
              </label>
              <input
                type="text"
                value={settings.deviceName}
                onChange={(e) => setSettings((s) => ({ ...s, deviceName: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Notification & mode settings */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-1 border-b border-slate-100 pb-4">
            <Bell size={18} className="text-emerald-600" />
            <h3 className="text-slate-800 font-bold text-base">Notifikasi & Mode Operasi</h3>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="bg-sky-50 text-sky-700 p-2 rounded-xl border border-sky-100">
                <Send size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Peringatan via Telegram</p>
                <p className="text-xs text-slate-500">
                  Kirim notifikasi instan saat parameter keluar rentang aman
                </p>
              </div>
            </div>
            <button
              onClick={() => setSettings((s) => ({ ...s, telegramAlert: !s.telegramAlert }))}
              className={`w-12 h-7 rounded-full relative transition-all shrink-0 ${
                settings.telegramAlert ? 'bg-emerald-600' : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
                  settings.telegramAlert ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <span className="bg-emerald-50 text-emerald-700 p-2 rounded-xl border border-emerald-100">
                <Zap size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Mode Otomatis</p>
                <p className="text-xs text-slate-500">
                  Izinkan sistem menyalakan aktuator otomatis saat ambang batas terlampaui
                </p>
              </div>
            </div>
            <button
              onClick={() => setSettings((s) => ({ ...s, autoMode: !s.autoMode }))}
              className={`w-12 h-7 rounded-full relative transition-all shrink-0 ${
                settings.autoMode ? 'bg-emerald-600' : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
                  settings.autoMode ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-2xl transition-all active:scale-95 shadow-lg shadow-emerald-800/10 text-sm"
          >
            <Save size={16} />
            Simpan Pengaturan
          </button>
          {settingsSaved && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 animate-fade-in">
              <CheckCircle size={14} />
              Tersimpan
            </span>
          )}
        </div>
      </div>

      {/* Right column */}
      <div className="xl:col-span-4 flex flex-col gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <h4 className="text-slate-800 font-bold text-sm mb-4">Informasi Perangkat</h4>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">ID Perangkat</span>
              <span className="font-mono font-bold text-slate-800">{settings.deviceName}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Status Koneksi</span>
              <span
                className={`font-bold ${
                  sensors.espStatus === 'online' ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {sensors.espStatus === 'online' ? 'Online' : 'Offline'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Sinyal RSSI</span>
              <span className="font-mono font-bold text-slate-800">{sensors.rssi} dBm</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-500 font-medium">Akun Admin</span>
              <span className="font-mono font-bold text-slate-800 truncate max-w-[140px]">
                {userEmail}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} className="text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-800 leading-relaxed">
              Perubahan ambang batas ini hanya memengaruhi tampilan status "Optimal/Perlu Aksi" di
              dashboard. Nilai sensor sendiri berasal langsung dari data yang dikirim perangkat
              ESP32.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}