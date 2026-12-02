import { ArrowRight } from 'lucide-react';
import ThreeScene from '../shared/ThreeScene';

type HeroSectionProps = {
  setShowLoginModal: (show: boolean) => void;
  handleScrollTo: (id: string) => void;
};

export default function HeroSection({ setShowLoginModal, handleScrollTo }: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden pt-6 pb-24 md:pt-12 md:pb-32">
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-emerald-100 via-emerald-50 to-white pointer-events-none" />
      <div className="absolute top-10 -left-20 w-72 h-72 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Text */}
        <div className="md:col-span-7 flex flex-col gap-6 animate-fade-in">
          <div className="inline-flex items-center gap-2.5 bg-emerald-100/60 border border-emerald-200/50 px-4 py-1.5 rounded-full w-fit">
            <span className="text-base">🌱</span>
            <span className="text-emerald-800 font-bold font-sans text-xs tracking-wider uppercase">
              SMART HYDROPOINT IOT
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5.5xl font-extrabold leading-tight text-slate-900 tracking-tight">
            Sistem Monitoring <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-600">
              Hidroponik Cerdas
            </span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed">
            Optimalkan pertumbuhan kebun hidroponik Anda dengan data real-time. Pantau pH, nutrisi, dan kondisi lingkungan dari mana saja melalui integrasi cloud yang canggih. Semua terpantau otomatis, sehingga Anda bisa fokus merawat tanaman tanpa khawatir kehilangan momen penting.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-emerald-800 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2.5 transition-all hover:shadow-xl hover:shadow-emerald-800/15 hover:-translate-y-0.5 cursor-pointer"
            >
              Eksplor Dashboard
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleScrollTo('features')}
              className="glass-card bg-white/50 text-slate-700 px-8 py-4 rounded-2xl font-bold border border-slate-200/60 hover:bg-white/80 transition-all cursor-pointer"
            >
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>

        {/* Right 3D */}
        <div className="md:col-span-5 relative h-[380px] md:h-[500px] flex items-center justify-center animate-fade-in delay-200">
          <div className="absolute inset-0 bg-emerald-500/5 rounded-full blur-3xl scale-90" />
          <div className="w-full h-full bg-white/20 backdrop-blur-md rounded-[3rem] border border-white/40 p-4 shadow-xl shadow-emerald-950/5 relative overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 pt-2 z-10">
              <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-bold">
                ESP32 3D RACK MODEL
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <div className="flex-1 min-h-0 relative">
              <ThreeScene />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}