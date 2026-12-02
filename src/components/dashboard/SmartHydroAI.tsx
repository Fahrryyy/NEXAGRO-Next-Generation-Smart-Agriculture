import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Droplet, Layers, Clock, ListChecks } from 'lucide-react';
import type { SensorData } from '../../types';

export interface SmartHydroAIProps {
  sensors: SensorData;
  thresholds?: {
    phMin: number;
    phMax: number;
    tdsMin: number;
    tdsMax: number;
    waterLevelMin: number;
  };
}

export type StatusLevel = 'Sangat Baik' | 'Baik' | 'Perlu Perhatian' | 'Bahaya';

// Asumsi laju konsumsi rata-rata (bisa disesuaikan kalau sudah ada data historis nyata)
export const ASSUMED_TDS_DEPLETION_PER_HOUR = 14; // PPM/jam
export const ASSUMED_WATER_DEPLETION_PER_HOUR = 1.1; // %/jam

export function computeHealthScore(sensors: SensorData, t: NonNullable<SmartHydroAIProps['thresholds']>) {
  // Skor per parameter: 100 kalau tepat di tengah rentang optimal, menurun makin jauh dari rentang
  const scoreFromRange = (value: number, min: number, max: number) => {
    if (value >= min && value <= max) return 100;
    const span = max - min || 1;
    const distance = value < min ? min - value : value - max;
    return Math.max(0, 100 - (distance / span) * 140);
  };

  const phScore = scoreFromRange(sensors.pH, t.phMin, t.phMax);
  const tdsScore = scoreFromRange(sensors.tds, t.tdsMin, t.tdsMax);
  const waterScore = sensors.waterLevel >= t.waterLevelMin ? 100 : Math.max(0, (sensors.waterLevel / t.waterLevelMin) * 100);
  const tempScore = scoreFromRange(sensors.temp, 22, 28);

  // Bobot: pH & nutrisi paling krusial untuk kesehatan tanaman
  const weighted = phScore * 0.35 + tdsScore * 0.3 + waterScore * 0.2 + tempScore * 0.15;
  return Math.round(Math.max(0, Math.min(100, weighted)));
}

export function getStatus(score: number): { label: StatusLevel; color: string; ring: string } {
  if (score >= 90) return { label: 'Sangat Baik', color: 'text-emerald-600', ring: '#10b981' };
  if (score >= 75) return { label: 'Baik', color: 'text-sky-600', ring: '#0284c7' };
  if (score >= 50) return { label: 'Perlu Perhatian', color: 'text-amber-600', ring: '#d97706' };
  return { label: 'Bahaya', color: 'text-rose-600', ring: '#e11d48' };
}

export default function SmartHydroAI({
  sensors,
  thresholds = { phMin: 5.5, phMax: 6.5, tdsMin: 800, tdsMax: 1200, waterLevelMin: 60 },
}: SmartHydroAIProps) {
  const score = useMemo(() => computeHealthScore(sensors, thresholds), [sensors, thresholds]);
  const status = getStatus(score);

  // Animasi angka naik dari 0 ke score
  const [displayScore, setDisplayScore] = useState(0);
  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 900;
    const from = displayScore;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplayScore(Math.round(from + (score - from) * progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score]);

  // Prediksi habis nutrisi & air (heuristik sederhana berbasis laju asumsi)
  const jamNutrisiHabis = Math.max(0, (sensors.tds - thresholds.tdsMin) / ASSUMED_TDS_DEPLETION_PER_HOUR);
  const jamAirHabis = Math.max(0, sensors.waterLevel / ASSUMED_WATER_DEPLETION_PER_HOUR);

  const formatJam = (jam: number) => {
    if (jam < 1) return `${Math.round(jam * 60)} menit`;
    if (jam < 48) return `${Math.round(jam)} jam`;
    return `${Math.round(jam / 24)} hari`;
  };

  // Ringkasan & rekomendasi dinamis berdasar kondisi sensor saat ini
  const recommendations: string[] = [];
  const phOk = sensors.pH >= thresholds.phMin && sensors.pH <= thresholds.phMax;
  const tdsOk = sensors.tds >= thresholds.tdsMin && sensors.tds <= thresholds.tdsMax;

  recommendations.push(phOk ? 'pH masih dalam rentang ideal.' : `pH di luar rentang ideal (saat ini ${sensors.pH}), segera sesuaikan dengan pH Up/Down.`);
  recommendations.push(tdsOk ? 'Nutrisi TDS masih dalam kondisi cukup.' : `Nutrisi TDS ${sensors.tds < thresholds.tdsMin ? 'terlalu rendah' : 'terlalu tinggi'}, perlu penyesuaian.`);
  if (jamAirHabis < 24) {
    recommendations.push(`Air diperkirakan habis dalam ${formatJam(jamAirHabis)}, siapkan pengisian ulang.`);
  }
  if (jamNutrisiHabis < 48) {
    const mlEstimate = Math.round((thresholds.tdsMax - sensors.tds) / 4) || 150;
    recommendations.push(`Tambahkan sekitar ${mlEstimate} ml AB Mix dalam ${formatJam(jamNutrisiHabis)} ke depan.`);
  }

  const ringkasan =
    score >= 90
      ? 'Tanaman dalam kondisi sangat baik, seluruh parameter berada di zona optimal.'
      : score >= 75
      ? 'Tanaman dalam kondisi baik, beberapa parameter mendekati batas optimal.'
      : score >= 50
      ? 'Tanaman perlu perhatian, ada parameter yang keluar dari rentang aman.'
      : 'Kondisi kritis! Beberapa parameter jauh dari rentang aman, tindakan segera diperlukan.';

  // Circular progress geometry
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-gradient-to-br from-white via-white to-emerald-50/40 rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 mb-8 relative overflow-hidden"
    >
      <div className="absolute -top-16 -right-16 w-56 h-56 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-2 mb-6 relative z-10">
        <span className="bg-emerald-800 text-white p-1.5 rounded-lg">
          <Sparkles size={16} />
        </span>
        <h3 className="font-display font-bold text-slate-900 text-base md:text-lg">Smart Hydro AI</h3>
        <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider ml-1">
          Live Analysis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
        {/* Kiri: Circular Health Score */}
        <div className="md:col-span-3 flex flex-col items-center justify-center gap-3">
          <div className="relative w-36 h-36">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="10" />
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke={status.ring}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 0.3s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900 font-sans">{displayScore}</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Health Score</span>
            </div>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full bg-slate-50 border border-slate-100 ${status.color}`}>
            {status.label}
          </span>
        </div>

        {/* Tengah: Ringkasan */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Ringkasan Kondisi</p>
            <p className="text-sm text-slate-700 leading-relaxed">{ringkasan}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-1">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Layers size={12} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Nutrisi Habis</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{formatJam(jamNutrisiHabis)}</p>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Droplet size={12} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Air Habis</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{formatJam(jamAirHabis)}</p>
            </div>
          </div>
        </div>

        {/* Kanan: Rekomendasi */}
        <div className="md:col-span-4 bg-slate-50/70 border border-slate-100 rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-slate-500 mb-3">
            <ListChecks size={14} />
            <span className="text-[11px] font-bold uppercase tracking-wider">Rekomendasi Tindakan</span>
          </div>
          <ul className="space-y-2">
            {recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                <Clock size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}