import { Reveal } from '../../hooks/useInView';
import { teamMembers, colorMap } from '../../data/landingData';

export default function TeamSection() {
  return (
    <section id="team" className="py-24 bg-gradient-to-b from-white via-emerald-50/40 to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Tim Kami
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Lima orang di balik pengembangan HydroLogic, terbagi ke dalam divisi software, firmware, hardware, dan media.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {teamMembers.map((member, index) => {
            const Icon = member.icon;
            const colors = colorMap[member.color];
            return (
              <Reveal key={member.name} delay={index * 100} direction="scale">
                <div className={`bg-[#f9f9ff] rounded-3xl p-6 border border-slate-100 flex flex-col items-center text-center gap-3 hover:-translate-y-1 hover:shadow-lg ${colors.ring} transition-all duration-300 group h-full`}>
                  <div className={`${colors.bg} ${colors.text} ${colors.border} w-16 h-16 rounded-2xl flex items-center justify-center border group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`}>
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-800">{member.name}</h3>
                    <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wider ${colors.text}`}>
                      {member.role}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed">{member.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}