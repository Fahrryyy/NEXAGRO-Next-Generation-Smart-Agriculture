import {
  FlaskConical,
  Sprout,
  Droplet,
  ClipboardCheck,
  Scissors,
  Code2,
  CircuitBoard,
  Wrench,
  Megaphone,
} from 'lucide-react';

export const pengelolaanSteps = [
  {
    icon: FlaskConical,
    title: 'Persiapan Larutan Nutrisi',
    desc: 'Campurkan AB Mix sesuai takaran dan ukur EC/TDS awal sebelum dialirkan ke sistem, memastikan konsentrasi nutrisi sesuai fase pertumbuhan tanaman.',
  },
  {
    icon: Sprout,
    title: 'Penyemaian & Pembibitan',
    desc: 'Kecambahkan benih pada media rockwool hingga muncul daun sejati, lalu pindahkan bibit ke lubang tanam pada sistem NFT/DFT.',
  },
  {
    icon: Droplet,
    title: 'Monitoring Harian',
    desc: 'Pantau pH, TDS, suhu, dan ketinggian air melalui dashboard setiap hari, serta lakukan penyesuaian nutrisi bila nilai keluar dari ambang batas.',
  },
  {
    icon: ClipboardCheck,
    title: 'Perawatan & Pengendalian Hama',
    desc: 'Bersihkan talang dari lumut, pangkas daun tua, dan cek akar secara berkala untuk mencegah penyakit serta hama pada tanaman.',
  },
  {
    icon: Scissors,
    title: 'Panen & Sanitasi Sistem',
    desc: 'Panen tanaman saat matang optimal, lalu bersihkan dan sterilkan seluruh sistem sebelum memulai siklus tanam berikutnya.',
  },
];

export const teamMembers = [
  {
    name: 'Arghata',
    role: 'Software Developer',
    desc: 'Mengembangkan dashboard, API, dan integrasi database cloud.',
    icon: Code2,
    color: 'emerald',
  },
  {
    name: 'Fahri',
    role: 'Firmware Engineer',
    desc: 'Menulis dan mengelola program ESP32 serta komunikasi sensor.',
    icon: CircuitBoard,
    color: 'sky',
  },
  {
    name: 'Evant',
    role: 'Hardware Engineer',
    desc: 'Merancang dan merakit rangkaian elektronik serta sensor lapangan.',
    icon: Wrench,
    color: 'amber',
  },
  {
    name: 'Rafiif',
    role: 'Hardware Engineer',
    desc: 'Merakit rangka sistem, instalasi pipa, dan pengujian perangkat keras.',
    icon: Wrench,
    color: 'amber',
  },
  {
    name: 'Haidar',
    role: 'Media & Publikasi',
    desc: 'Mengelola dokumentasi, konten, dan publikasi proyek.',
    icon: Megaphone,
    color: 'rose',
  },
];

export const colorMap: Record<string, { bg: string; text: string; border: string; ring: string }> = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', ring: 'hover:shadow-emerald-500/20' },
  sky: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-100', ring: 'hover:shadow-sky-500/20' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', ring: 'hover:shadow-amber-500/20' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', ring: 'hover:shadow-rose-500/20' },
  violet: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-100', ring: 'hover:shadow-violet-500/20' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-100', ring: 'hover:shadow-teal-500/20' },
};

export const colorMapDark: Record<string, { bg: string; text: string; border: string; ring: string }> = {
  emerald: { bg: 'bg-emerald-400/10', text: 'text-emerald-300', border: 'border-emerald-400/20', ring: 'hover:shadow-emerald-400/10' },
  sky: { bg: 'bg-sky-400/10', text: 'text-sky-300', border: 'border-sky-400/20', ring: 'hover:shadow-sky-400/10' },
  amber: { bg: 'bg-amber-400/10', text: 'text-amber-300', border: 'border-amber-400/20', ring: 'hover:shadow-amber-400/10' },
  rose: { bg: 'bg-rose-400/10', text: 'text-rose-300', border: 'border-rose-400/20', ring: 'hover:shadow-rose-400/10' },
  violet: { bg: 'bg-violet-400/10', text: 'text-violet-300', border: 'border-violet-400/20', ring: 'hover:shadow-violet-400/10' },
  teal: { bg: 'bg-teal-400/10', text: 'text-teal-300', border: 'border-teal-400/20', ring: 'hover:shadow-teal-400/10' },
};

export const colorCycle = ['emerald', 'sky', 'amber', 'rose', 'violet', 'teal'];