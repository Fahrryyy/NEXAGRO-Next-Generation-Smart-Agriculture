import { CheckCircle, AlertTriangle, Sprout, Lightbulb } from 'lucide-react';
import type { SensorData } from '../../types';
import type { SmartHydroAIProps } from './SmartHydroAI';
import { computeHealthScore, ASSUMED_TDS_DEPLETION_PER_HOUR, ASSUMED_WATER_DEPLETION_PER_HOUR } from './SmartHydroAI';

interface SmartRecommendationProps {
  sensors: SensorData;
  thresholds: NonNullable<SmartHydroAIProps['thresholds']>;
}

type ItemStatus = 'ok' | 'warning' | 'info';

function StatusIcon({ status }: { status: ItemStatus }) {
  if (status === 'ok') return <CheckCircle size={16} className="text-emerald-600 shrink-0" />;
  if (status === 'warning') return <AlertTriangle size={16} className="text-amber-600 shrink-0" />;
  return <Sprout size={16} className="text-emerald-600 shrink-0" />;
}

export default function SmartRecommendation({ sensors, thresholds }: SmartRecommendationProps) {
  const phOk = sensors.pH >= thresholds.phMin && sensors.pH <= thresholds.phMax;
  const tdsOk = sensors.tds >= thresholds.tdsMin && sensors.tds <= thresholds.tdsMax;

  const jamNutrisiHabis = Math.max(0, (sensors.tds - thresholds.tdsMin) / ASSUMED_TDS_DEPLETION_PER_HOUR);
  const jamAirHabis = Math.max(0, sensors.waterLevel / ASSUMED_WATER_DEPLETION_PER_HOUR);
  const healthScore = computeHealthScore(sensors, thresholds);

  const formatWaktu = (jam: number) => {
    if (jam < 1) return `${Math.round(jam * 60)} menit`;
    if (jam < 48) return `${Math.round(jam)} jam`;
    return `${Math.round(jam / 24)} hari`;
  };

  const items: { status: ItemStatus; text: string }[] = [
    {
      status: phOk ? 'ok' : 'warning',
      text: phOk ? `pH berada pada kondisi ideal (${sensors.pH}).` : `pH di luar rentang ideal (${sensors.pH}), perlu disesuaikan.`,
    },
    {
      status: !tdsOk ? 'warning' : jamNutrisiHabis < 48 ? 'warning' : 'ok',
      text: !tdsOk
        ? `Nutrisi TDS saat ini ${sensors.tds} PPM, di luar rentang optimal.`
        : jamNutrisiHabis < 48
        ? `Nutrisi diperkirakan habis dalam ${formatWaktu(jamNutrisiHabis)}.`
        : `Nutrisi masih cukup untuk ${formatWaktu(jamNutrisiHabis)} ke depan.`,
    },
    {
      status: jamAirHabis < 24 ? 'warning' : 'ok',
      text: jamAirHabis < 24
        ? `Air akan habis dalam ${formatWaktu(jamAirHabis)}.`
        : `Level air masih aman untuk ${formatWaktu(jamAirHabis)} ke depan.`,
    },
    {
      status: 'info',
      text:
        healthScore >= 75
          ? 'Pertumbuhan tanaman berjalan normal.'
          : 'Pertumbuhan tanaman perlu dipantau lebih ketat hari ini.',
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
        <span className="bg-amber-50 text-amber-600 p-1.5 rounded-lg border border-amber-100">
          <Lightbulb size={16} />
        </span>
        <h3 className="font-bold text-slate-800 text-base">Rekomendasi Hari Ini</h3>
      </div>

      <ul className="space-y-3.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
            <StatusIcon status={item.status} />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}