import { useState, RefObject } from 'react';
import {
  Droplet,
  Layers,
  Thermometer,
  Wind,
  Cpu,
  Zap,
  Database,
} from 'lucide-react';
import ThreeScene from '../shared/ThreeScene';                 // ← sebelumnya './ThreeScene'
import SmartRecommendation from './SmartRecommendation';
import PredictionCard from './PredictionCard';
import type { SensorData, ActuatorState, SystemLog } from '../../types';

interface Thresholds {
  phMin: number;
  phMax: number;
  tdsMin: number;
  tdsMax: number;
  waterLevelMin: number;
}

interface LiveMonitorProps {
  sensors: SensorData;
  setSensors: React.Dispatch<React.SetStateAction<SensorData>>;
  settings: Thresholds;
  logs: SystemLog[];
  addLog: (message: string, type: 'info' | 'success' | 'warning' | 'error') => void;
  logsEndRef: RefObject<HTMLDivElement | null>;
  onRefresh: () => void;
}

export default function LiveMonitor({
  sensors,
  setSensors,
  settings,
  logs,
  addLog,
  logsEndRef,
}: LiveMonitorProps) {
  const [actuators, setActuators] = useState<ActuatorState>({
    pump: false,
    phUp: false,
    phDown: false,
    nutrient: false,
    lights: true,
  });

  const handleToggleActuator = (key: keyof ActuatorState) => {
    const nextState = !actuators[key];
    setActuators((prev) => ({ ...prev, [key]: nextState }));

    const names: Record<keyof ActuatorState, string> = {
      pump: 'Pompa Sirkulasi Utama',
      phUp: 'Dispenser Larutan pH Up',
      phDown: 'Dispenser Larutan pH Down',
      nutrient: 'Dispenser Nutrisi A&B',
      lights: 'Lampu LED Grow Lights',
    };

    addLog(
      `${names[key]} berhasil ${nextState ? 'dinyalakan (ON)' : 'dimatikan (OFF)'} secara manual.`,
      nextState ? 'success' : 'info'
    );
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      <div className="xl:col-span-8 flex flex-col gap-8">
        {/* Smart Recommendation & Prediction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SmartRecommendation sensors={sensors} thresholds={settings} />
          <PredictionCard sensors={sensors} thresholds={settings} />
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* pH */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-xl border border-emerald-100">
                <Droplet size={20} />
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  sensors.pH >= settings.phMin && sensors.pH <= settings.phMax
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800 animate-pulse'
                }`}
              >
                {sensors.pH >= settings.phMin && sensors.pH <= settings.phMax
                  ? 'OPTIMAL'
                  : 'PERLU AKSI'}
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Tingkat pH Air
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.pH}
              </span>
              <span className="text-slate-400 text-sm font-medium">pH</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>
                Saran: {settings.phMin} - {settings.phMax}
              </span>
            </div>
          </div>

          {/* TDS */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-sky-50 text-sky-700 p-2.5 rounded-xl border border-sky-100">
                <Layers size={20} />
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  sensors.tds >= settings.tdsMin && sensors.tds <= settings.tdsMax
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800 animate-pulse'
                }`}
              >
                {sensors.tds >= settings.tdsMin && sensors.tds <= settings.tdsMax
                  ? 'OPTIMAL'
                  : 'PERLU AKSI'}
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Nutrisi TDS/EC
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.tds}
              </span>
              <span className="text-slate-400 text-xs font-medium">PPM</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>
                Saran: {settings.tdsMin} - {settings.tdsMax}
              </span>
              <span className="text-slate-400 font-medium">EC ~1.6 mS</span>
            </div>
          </div>

          {/* Water Level */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl border border-blue-100">
                <Layers size={20} />
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  sensors.waterLevel >= 70
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800 animate-pulse'
                }`}
              >
                {sensors.waterLevel >= 70 ? 'CUKUP' : 'RENDAH'}
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Ketinggian Air
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.waterLevel}
              </span>
              <span className="text-slate-400 text-xs font-medium">%</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    sensors.waterLevel >= 70 ? 'bg-blue-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${sensors.waterLevel}%` }}
                />
              </div>
            </div>
          </div>

          {/* Temperature */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-orange-50 text-orange-700 p-2.5 rounded-xl border border-orange-100">
                <Thermometer size={20} />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                STABIL
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Suhu Air & Lingkungan
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.temp}
              </span>
              <span className="text-slate-400 text-sm font-medium">°C</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Saran: 22°C - 28°C</span>
              <span className="text-slate-400 font-medium">Udara tropis</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-50 text-indigo-700 p-2.5 rounded-xl border border-indigo-100">
                <Wind size={20} />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                OPTIMAL
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Kelembaban Udara
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.humidity}
              </span>
              <span className="text-slate-400 text-xs font-medium">%</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>DHT22 Sensor</span>
              <span className="text-slate-400">Batas aman: 60-80%</span>
            </div>
          </div>

          {/* RSSI */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-slate-50 text-slate-700 p-2.5 rounded-xl border border-slate-100">
                <Cpu size={20} />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                {sensors.espStatus === 'online' ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>
            <h3 className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              Sinyal Gateway (RSSI)
            </h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {sensors.rssi}
              </span>
              <span className="text-slate-400 text-xs font-medium">dBm</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Wifi: Home-Net-IoT</span>
              <span className="text-emerald-600 font-medium font-mono text-[10px]">98% Kuat</span>
            </div>
          </div>
        </div>

        {/* Simulation Box */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Zap size={18} className="text-emerald-600" />
            <h3 className="text-slate-800 font-bold text-base">
              Kotak Simulasi Lapangan (Uji Coba Sensor)
            </h3>
          </div>
          <p className="text-slate-500 text-xs mb-6">
            Gunakan kontrol di bawah untuk mensimulasikan kegagalan sensor atau perubahan parameter
            air tandon.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Simulasikan Pergeseran pH Air: {sensors.pH}
              </label>
              <input
                type="range"
                min="3.5"
                max="9.5"
                step="0.1"
                value={sensors.pH}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setSensors((prev) => ({ ...prev, pH: val }));
                  if (val < settings.phMin)
                    addLog(`Simulasi: pH air turun ke tingkat asam berbahaya (${val}).`, 'warning');
                  if (val > settings.phMax)
                    addLog(`Simulasi: pH air naik ke tingkat basa berbahaya (${val}).`, 'warning');
                }}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>3.5 (Asam)</span>
                <span className="text-emerald-600 font-semibold">6.0 (Optimal)</span>
                <span>9.5 (Basa)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Simulasikan Konsentrasi Nutrisi (TDS): {sensors.tds} PPM
              </label>
              <input
                type="range"
                min="400"
                max="1800"
                step="10"
                value={sensors.tds}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setSensors((prev) => ({ ...prev, tds: val }));
                  if (val < settings.tdsMin)
                    addLog(
                      `Simulasi: TDS nutrisi turun di bawah ambang (${val} PPM).`,
                      'warning'
                    );
                  if (val > settings.tdsMax)
                    addLog(
                      `Simulasi: TDS nutrisi berlebih (${val} PPM).`,
                      'warning'
                    );
                }}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>400 (Kurang)</span>
                <span className="text-emerald-600 font-semibold">1000 (Target)</span>
                <span>1800 (Berlebih)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actuators */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Cpu size={18} className="text-emerald-600" />
              <h3 className="text-slate-800 font-bold text-base">
                Relay Kontrol Aktuator (ESP32 GPIO)
              </h3>
            </div>
            <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-100">
              Mode: Otomatis / Manual Override
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {(
              [
                { key: 'pump' as const, label: 'POMPA AIR', sub: 'Sirkulasi Utama', icon: Droplet },
                { key: 'nutrient' as const, label: 'DISPENSER NUTRISI', sub: 'Dosis Mineral A&B', icon: Layers },
                { key: 'phUp' as const, label: 'PH UP', sub: 'Dosis Kalium Karbonat', icon: Droplet },
                { key: 'phDown' as const, label: 'PH DOWN', sub: 'Dosis Asam Fosfat', icon: Droplet },
                { key: 'lights' as const, label: 'GROW LIGHTS', sub: 'LED Spektrum Penuh', icon: Wind },
              ]
            ).map(({ key, label, sub, icon: Icon }) => (
              <button
                key={key}
                onClick={() => handleToggleActuator(key)}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group hover:shadow-sm flex flex-col justify-between h-32 ${
                  actuators[key]
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50/50 border-slate-100 text-slate-800'
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <span
                    className={`p-2 rounded-xl border ${
                      actuators[key]
                        ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="flex items-center gap-1">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        actuators[key] ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'
                      }`}
                    />
                    <span className="text-[9px] font-bold font-mono tracking-wide">
                      {actuators[key] ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                    {label}
                  </p>
                  <p className="text-xs font-bold mt-0.5 truncate">{sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="xl:col-span-4 flex flex-col gap-8">
        {/* 3D Scene */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 rounded-3xl p-6 text-white border border-slate-800 shadow-xl overflow-hidden flex flex-col relative h-[440px]">
          <div className="z-10 flex justify-between items-start w-full mb-2">
            <div>
              <h3 className="font-bold text-base tracking-tight flex items-center gap-2">
                Visualisasi 3D NFT Rack
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded font-mono">
                  LIVE
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Gerakkan kursor untuk memutar kamera</p>
            </div>
          </div>
          <div className="flex-1 min-h-0 relative rounded-2xl overflow-hidden bg-slate-950/40 border border-slate-800/60 mt-2">
            <ThreeScene />
          </div>
        </div>

        {/* Live Event Log */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col h-[320px] shadow-xl">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-slate-200">
              <Database size={16} className="text-emerald-500 animate-pulse" />
              <h3 className="font-bold text-sm tracking-tight">System Events & Logs</h3>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex-1 overflow-y-auto font-mono text-[11px] space-y-2.5 pr-2 custom-scrollbar">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2 text-slate-300 leading-relaxed">
                <span className="text-slate-500 select-none">[{log.timestamp}]</span>
                <span
                  className={`font-semibold shrink-0 ${
                    log.type === 'success'
                      ? 'text-emerald-400'
                      : log.type === 'warning'
                        ? 'text-amber-400'
                        : log.type === 'error'
                          ? 'text-rose-400'
                          : 'text-sky-400'
                  }`}
                >
                  {log.type.toUpperCase()}:
                </span>
                <span className="text-slate-300 break-words">{log.message}</span>
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
}