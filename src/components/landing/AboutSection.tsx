import { CheckCircle, Droplet } from 'lucide-react';
import { Reveal } from '../../hooks/useInView';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-sky-100/80 via-white to-amber-50/60 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-300/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <Reveal direction="left">
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-2xl shadow-emerald-950/5 group border border-white/45">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                alt="A vertical hydroponic indoor farm row with crops under violet grow lights"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe1d2_iw8x9HfY9dxgdlPfNU750lgIlXg1w8QfWo-VrV1BZOM_GIm5GI0weeguJmi5yiA87bm-lBGLkc8PNuy1ibC8E6ObXr_WUaVw4QgikcGUMpKosVQFXGCHTsX4Py4WUqIKuHFMM_18shQ9IszpvnvK0XXNPkmaxDteoK4UqU2hbeWGTQQaDoLWpXxulE_UxHujNRdn9qdF0Yv6s_RqNdtBw5FBrkBkAsRONiEy29C43Nuv5n07BCjgekwKhE6vbwgmEYO_WGDa"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center shadow-lg">
                  <Droplet className="text-white" size={20} />
                </div>
                <div className="text-white">
                  <p className="font-bold text-sm">Sustainable Farm</p>
                  <p className="text-[10px] opacity-85">HydroLogic Eco-System</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={150} className="flex flex-col gap-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Visi Kami dalam Pertanian Modern
            </h2>
            
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              HydroLogic lahir dari keinginan untuk mendemokratisasi teknologi pertanian presisi. Kami percaya bahwa setiap orang, mulai dari hobiis di perkotaan hingga petani komersial, berhak mendapatkan akses ke alat monitoring yang akurat dan mudah digunakan.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Dengan menggabungkan IoT (Internet of Things) dan analisis data, kami membantu Anda mengurangi pemborosan nutrisi, menghemat air hingga 90% dibandingkan pertanian konvensional, dan memastikan hasil panen yang lebih konsisten.
            </p>

            <ul className="space-y-4 pt-4">
              <li className="flex items-center gap-3.5 text-sm font-semibold text-slate-700">
                <CheckCircle size={20} className="text-emerald-600 shrink-0" />
                <span>Instalasi Plug &amp; Play untuk ESP32</span>
              </li>
              <li className="flex items-center gap-3.5 text-sm font-semibold text-slate-700">
                <CheckCircle size={20} className="text-sky-600 shrink-0" />
                <span>Dashboard Kustomisasi Data</span>
              </li>
              <li className="flex items-center gap-3.5 text-sm font-semibold text-slate-700">
                <CheckCircle size={20} className="text-amber-600 shrink-0" />
                <span>Open API untuk Pengembangan</span>
              </li>
            </ul>
          </Reveal>

        </div>
      </div>
    </section>
  );
}