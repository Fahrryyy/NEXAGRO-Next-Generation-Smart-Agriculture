import { Database } from 'lucide-react';
import type { HistoricalDataPoint, SystemLog } from '../../types';

interface HistoryTabProps {
  history: HistoricalDataPoint[];
  logs: SystemLog[];
}

export default function HistoryTab({ history, logs }: HistoryTabProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h3 className="text-slate-800 font-bold text-base">Riwayat Pembacaan Sensor</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Data direkam otomatis setiap jam dari tandon utama
            </p>
          </div>
          <span className="text-[10px] font-mono bg-slate-50 text-slate-600 px-2.5 py-1 rounded-full border border-slate-200">
            {history.length} entri
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/70 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-3">Waktu</th>
                <th className="px-6 py-3">pH</th>
                <th className="px-6 py-3">TDS (PPM)</th>
                <th className="px-6 py-3">Suhu (°C)</th>
                <th className="px-6 py-3">Level Air (%)</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {[...history].reverse().map((row, i) => {
                const rowWarn =
                  row.pH < 5.5 ||
                  row.pH > 6.5 ||
                  row.tds < 800 ||
                  row.tds > 1200 ||
                  row.waterLevel < 60;
                return (
                  <tr
                    key={`${row.time}-${i}`}
                    className="border-t border-slate-100 hover:bg-slate-50/60 transition-colors"
                  >
                    <td className="px-6 py-3 font-mono text-xs text-slate-500">{row.time}</td>
                    <td className="px-6 py-3 font-semibold text-slate-800">{row.pH}</td>
                    <td className="px-6 py-3 text-slate-600">{row.tds}</td>
                    <td className="px-6 py-3 text-slate-600">{row.temp}</td>
                    <td className="px-6 py-3 text-slate-600">{row.waterLevel}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          rowWarn
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {rowWarn ? 'Perlu Aksi' : 'Optimal'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Database size={16} className="text-emerald-600" />
            <h3 className="text-slate-800 font-bold text-base">Riwayat Aktivitas Sistem</h3>
          </div>
          <span className="text-[10px] font-mono bg-slate-50 text-slate-600 px-2.5 py-1 rounded-full border border-slate-200">
            {logs.length} event
          </span>
        </div>
        <div className="max-h-96 overflow-y-auto custom-scrollbar divide-y divide-slate-100">
          {[...logs].reverse().map((log) => (
            <div key={log.id} className="flex items-start gap-3 px-6 py-3 text-sm">
              <span className="font-mono text-[11px] text-slate-400 shrink-0 mt-0.5">
                [{log.timestamp}]
              </span>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider shrink-0 mt-0.5 px-1.5 py-0.5 rounded ${
                  log.type === 'success'
                    ? 'bg-emerald-50 text-emerald-700'
                    : log.type === 'warning'
                      ? 'bg-amber-50 text-amber-700'
                      : log.type === 'error'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-sky-50 text-sky-700'
                }`}
              >
                {log.type}
              </span>
              <span className="text-slate-600 leading-relaxed">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}