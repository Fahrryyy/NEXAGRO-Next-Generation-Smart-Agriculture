import { useState } from 'react';
import {
  Activity,
  Layers,
  History,
  Settings,
  LayoutGrid,
  Bell,
  RotateCcw,
  LogOut,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { useSensorData } from '../hooks/useSensorData';
import { useSystemLogs } from '../hooks/useSystemLogs';
import LiveMonitor from './dashboard/LiveMonitor';
import HistoryTab from './dashboard/HistoryTab';
import SettingsTab from './dashboard/SettingsTab';
import SmartHydroAI from './dashboard/SmartHydroAI';
import ChartsTab from './dashboard/ChartsTab';
import PredictionCard from './dashboard/PredictionCard';
import SmartRecommendation from './dashboard/SmartRecommendation';

type TabKey = 'live' | 'charts' | 'history' | 'settings';

interface DashboardProps {
  userEmail: string;
  onLogout: () => void;
}

export default function Dashboard({ userEmail, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('live');
  const { sensors, setSensors, history, fetchSensorData } = useSensorData();
  const { logs, addLog, logsEndRef } = useSystemLogs();

  const [settings, setSettings] = useState({
    phMin: 5.5,
    phMax: 6.5,
    tdsMin: 800,
    tdsMax: 1200,
    waterLevelMin: 60,
    telegramAlert: true,
    autoMode: true,
    deviceName: 'HL-ESP32-9A4',
  });

  const hasWarning =
    sensors.pH < settings.phMin ||
    sensors.pH > settings.phMax ||
    sensors.tds < settings.tdsMin ||
    sensors.tds > settings.tdsMax ||
    sensors.waterLevel < settings.waterLevelMin;

  const navItems: {
    key: TabKey;
    label: string;
    sublabel: string;
    icon: typeof Activity;
  }[] = [
    { key: 'live', label: 'Live Monitor', sublabel: 'Sensor & kontrol aktuator', icon: Activity },
    { key: 'charts', label: 'Grafik Analitik', sublabel: 'Tren histori sensor', icon: Layers },
    { key: 'history', label: 'History', sublabel: 'Riwayat data & aktivitas', icon: History },
    { key: 'settings', label: 'Pengaturan', sublabel: 'Ambang batas & notifikasi', icon: Settings },
  ];

  const resetSimulator = () => {
    fetchSensorData();
    addLog('Meminta pembacaan data sensor terbaru dari perangkat...', 'info');
  };

  return (
    <div className="w-full min-h-[calc(100vh-5rem)] flex bg-[#f8faf9]">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:left-0 lg:top-20 lg:h-[calc(100vh-5rem)] lg:w-64 bg-white border-r border-slate-200 z-30">
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <p className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-100 shadow-sm'
                    : 'text-slate-600 border border-transparent hover:bg-slate-50'
                }`}
              >
                <span
                  className={`shrink-0 p-1.5 rounded-lg ${
                    isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <Icon size={16} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold truncate">{item.label}</span>
                  <span className="block text-[10.5px] text-slate-400 truncate">
                    {item.sublabel}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-slate-100 space-y-2">
          <button
            onClick={resetSimulator}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 active:scale-95 transition-all"
          >
            <RotateCcw size={14} />
            Refresh Data
          </button>
          <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-100">
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[11px] font-bold shrink-0">
              {userEmail.charAt(0).toUpperCase()}
            </span>
            <span className="text-[11px] font-medium text-slate-600 truncate">{userEmail}</span>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl active:scale-95 transition-all"
          >
            <LogOut size={14} />
            Keluar
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-8 animate-fade-in">
          {/* Mobile header */}
          <div className="lg:hidden flex flex-col gap-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="flex h-2 w-2 relative">
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        sensors.espStatus === 'online' ? 'bg-emerald-400' : 'bg-rose-400'
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        sensors.espStatus === 'online' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider">
                    Telemetri Live
                  </span>
                </div>
                <h1 className="text-xl font-bold font-sans text-slate-900 tracking-tight">
                  Dashboard Hidroponik
                </h1>
              </div>
              <button
                onClick={resetSimulator}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl active:scale-95 transition-all shadow-sm shrink-0"
              >
                <RotateCcw size={14} />
                Refresh
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                      isActive
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    <Icon size={14} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop title */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <div>
              <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <LayoutGrid size={12} />
                {navItems.find((n) => n.key === activeTab)?.label}
              </p>
              <h1 className="text-2xl font-bold font-sans text-slate-900 tracking-tight">
                {activeTab === 'live' && 'Live Monitor & Kontrol'}
                {activeTab === 'charts' && 'Grafik Analitik Sensor'}
                {activeTab === 'history' && 'History Data & Aktivitas'}
                {activeTab === 'settings' && 'Pengaturan Sistem'}
              </h1>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-xl text-xs font-medium border border-slate-200 shadow-sm">
              <Bell size={14} className="text-emerald-600" />
              {logs.length} event tercatat
            </div>
          </div>

          <SmartHydroAI
            sensors={sensors}
            thresholds={{
              phMin: settings.phMin,
              phMax: settings.phMax,
              tdsMin: settings.tdsMin,
              tdsMax: settings.tdsMax,
              waterLevelMin: settings.waterLevelMin,
            }}
          />

          {/* Banner */}
          <div className="mb-8">
            {hasWarning ? (
              <div className="bg-amber-50 border border-amber-200 text-amber-950 p-4 rounded-2xl flex items-start gap-3">
                <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-sm">
                    Beberapa parameter diluar rentang optimal!
                  </h4>
                  <p className="text-xs text-amber-800 mt-1">
                    pH: <strong>{sensors.pH}</strong> | TDS: <strong>{sensors.tds} PPM</strong>
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-950 p-4 rounded-2xl flex items-start gap-3">
                <CheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-sm">Seluruh sensor dalam kondisi optimal</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Sistem sirkulasi berjalan lancar.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Tabs */}
          {activeTab === 'live' && (
            <LiveMonitor
              sensors={sensors}
              setSensors={setSensors}
              settings={settings}
              logs={logs}
              addLog={addLog}
              logsEndRef={logsEndRef}
              onRefresh={fetchSensorData}
            />
          )}
          {activeTab === 'charts' && <ChartsTab history={history} />}
          {activeTab === 'history' && <HistoryTab history={history} logs={logs} />}
          {activeTab === 'settings' && (
            <SettingsTab
              settings={settings}
              setSettings={setSettings}
              sensors={sensors}
              userEmail={userEmail}
              onSave={() =>
                addLog('Pengaturan ambang batas & notifikasi berhasil disimpan.', 'success')
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}