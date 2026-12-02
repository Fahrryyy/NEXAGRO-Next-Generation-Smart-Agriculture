import { Reveal } from '../../hooks/useInView';

type CTASectionProps = {
  setShowLoginModal: (show: boolean) => void;
  handleScrollTo: (id: string) => void;
};

export default function CTASection({ setShowLoginModal, handleScrollTo }: CTASectionProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal direction="scale" className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-emerald-950/15">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-white mb-6 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Mulai Monitor Kebun Hidroponik Anda Hari Ini
            </h2>
            <p className="text-emerald-100/80 mb-10 text-sm md:text-lg leading-relaxed max-w-xl mx-auto">
              Bergabunglah dengan ribuan smart-farmers lainnya dan tingkatkan produktivitas kebun Anda dengan presisi data.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full sm:w-auto bg-white text-emerald-900 px-10 py-4 rounded-2xl font-bold text-base hover:bg-slate-50 transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                Coba Demo Gratis
              </button>
              <button
                onClick={() => handleScrollTo('about')}
                className="w-full sm:w-auto border border-white/30 text-white px-10 py-4 rounded-2xl font-bold text-base hover:bg-white/10 transition-all cursor-pointer"
              >
                Hubungi Tim Penjualan
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}