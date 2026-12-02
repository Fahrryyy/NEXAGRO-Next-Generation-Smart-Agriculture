import { Layers, Droplet, Scissors, Activity } from 'lucide-react';
import type { HistoricalDataPoint } from '../../types';
import type { SensorData } from '../../types';
import type { SmartHydroAIProps } from './SmartHydroAI';
import { computeHealthScore, getStatus, ASSUMED_TDS_DEPLETION_PER_HOUR, ASSUMED_WATER_DEPLETION_PER_HOUR } from './SmartHydroAI';

interface PredictionCardProps {
  sensors: SensorData;
  thresholds: NonNullable<SmartHydroAIProps['thresholds']>;
  // Placeholder sampai ada field tanggal tanam yang sesungguhnya di Settings
  daysSincePlanting?: number;
  harvestCycleDays?: number;
}

function ProgressRow({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  percent,
  barColor,
}: {
  icon: typeof Layers;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  percent: number;
  barColor: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`p-1.5 rounded-lg ${iconBg} ${iconColor}`}>
            <Icon size={14} />
          </span>
          <span className="text-xs font-semibold text-slate-600">{label}</span>
        </div>
        <span className="text-xs font-bold text-slate-800">{value}</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
          style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
        />
      </div>
    </div>
  );
}

export default function PredictionCard({
  sensors,
  thresholds,
  daysSincePlanting = 18,
  harvestCycleDays = 35,
}: PredictionCardProps) {
  const jamNutrisiHabis = Math.max(0, (sensors.tds - thresholds.tdsMin) / ASSUMED_TDS_DEPLETION_PER_HOUR);
  const jamAirHabis = Math.max(0, sensors.waterLevel / ASSUMED_WATER_DEPLETION_PER_HOUR);
  const healthScore = computeHealthScore(sensors, thresholds);
  const status = getStatus(healthScore);

  const formatWaktu = (jam: number) => {
    if (jam < 1) return `${Math.round(jam * 60)} menit`;
    if (jam < 48) return `${Math.round(jam)} jam`;
    return `${Math.round(jam / 24)} hari`;
  };

  const nutrisiPercent = Math.min(100, (jamNutrisiHabis / 48) * 100);
  const airPercent = Math.min(100, (jamAirHabis / 48) * 100);
  const panenPercent = Math.min(100, (daysSincePlanting / harvestCycleDays) * 100);
  const sisaHariPanen = Math.max(0, harvestCycleDays - daysSincePlanting);

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
        <span className="bg-sky-50 text-sky-600 p-1.5 rounded-lg border border-sky-100">
          <Activity size={16} />
        </span>
        <h3 className="font-bold text-slate-800 text-base">Prediksi</h3>
      </div>

      <div className="flex flex-col gap-5">
        <ProgressRow
          icon={Layers}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
          label="Nutrisi Habis"
          value={formatWaktu(jamNutrisiHabis)}
          percent={nutrisiPercent}
          barColor={nutrisiPercent < 25 ? 'bg-rose-500' : nutrisiPercent < 50 ? 'bg-amber-500' : 'bg-sky-500'}
        />
        <ProgressRow
          icon={Droplet}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          label="Air Habis"
          value={formatWaktu(jamAirHabis)}
          percent={airPercent}
          barColor={airPercent < 25 ? 'bg-rose-500' : airPercent < 50 ? 'bg-amber-500' : 'bg-blue-500'}
        />
        <ProgressRow
          icon={Scissors}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          label="Estimasi Panen"
          value={`${sisaHariPanen} hari lagi`}
          percent={panenPercent}
          barColor="bg-emerald-500"
        />
        <ProgressRow
          icon={Activity}
          iconBg="bg-slate-50"
          iconColor={status.color}
          label="Kesehatan Tanaman"
          value={`${healthScore}%`}
          percent={healthScore}
          barColor={healthScore >= 75 ? 'bg-emerald-500' : healthScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'}
        />
      </div>

      <p className="text-[10px] text-slate-400 mt-5 pt-4 border-t border-slate-100 leading-relaxed">
        * Estimasi panen berdasarkan asumsi siklus {harvestCycleDays} hari. Hubungkan tanggal tanam asli di Pengaturan untuk akurasi penuh.
      </p>
    </div>
  );
}