import { Reveal } from '../../hooks/useInView';
import { pengelolaanSteps, colorMapDark, colorCycle } from '../../data/landingData';

export default function PengelolaanSection() {
  return (
    <section id="pengelolaan" className="py-24 bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-emerald-300 font-bold text-xs tracking-wider uppercase bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
            Panduan Budidaya
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mt-4 mb-4">
            Cara Pengelolaan Hidroponik
          </h2>
          <p className="text-emerald-100/70 text-sm md:text-base leading-relaxed">
            Lima tahapan perawatan kebun yang kami terapkan agar tanaman tumbuh sehat dan hasil panen tetap konsisten.
          </p>
        </Reveal>

        <div className="flex flex-col gap-6">
          {pengelolaanSteps.map((step, index) => {
            const Icon = step.icon;
            const colors = colorMapDark[colorCycle[index % colorCycle.length]];
            const isEven = index % 2 === 0;
            return (
              <Reveal key={step.title} delay={index * 100} direction={isEven ? 'left' : 'right'}>
                <div className={`bg-white/[0.04] backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-white/10 flex flex-col md:flex-row items-start md:items-center gap-6 hover:bg-white/[0.07] ${colors.ring} hover:-translate-y-0.5 transition-all duration-300 group`}>
                  <div className="flex items-center gap-5 md:gap-6 w-full md:w-auto">
                    <span className={`font-display text-3xl font-extrabold shrink-0 w-12 ${colors.text} opacity-40`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className={`${colors.bg} ${colors.text} w-14 h-14 rounded-2xl flex items-center justify-center border ${colors.border} shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <Icon size={26} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-1.5">{step.title}</h3>
                    <p className="text-emerald-100/60 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}