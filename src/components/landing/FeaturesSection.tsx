import { Droplet, Layers, Wind, Thermometer, Cpu, Send } from 'lucide-react';
import { Reveal } from '../../hooks/useInView';
import { colorMap, colorCycle } from '../../data/landingData';

const features = [
  { icon: Droplet, title: 'Tingkat pH Air', desc: 'Pantau keasaman larutan nutrisi secara real-time untuk mencegah kerusakan akar dan mengoptimalkan penyerapan.' },
  { icon: Layers, title: 'Nutrisi TDS/EC', desc: 'Pengukuran total zat terlarut dalam air (PPM) untuk memastikan kadar nutrisi sesuai dengan kebutuhan jenis tanaman.' },
  { icon: Wind, title: 'Level Ketinggian Air', desc: 'Notifikasi otomatis jika level air tandon di bawah batas aman, mencegah pompa terbakar dan tanaman kering.' },
  { icon: Thermometer, title: 'Suhu Lingkungan', desc: 'Monitoring suhu dan kelembaban udara (DHT22) untuk menjaga pertumbuhan optimal tanaman di area tropis.' },
  { icon: Cpu, title: 'Status ESP32', desc: 'Monitoring status konektivitas mikrokontroler secara langsung untuk memastikan pengiriman data tidak terputus.', live: true },
  { icon: Send, title: 'Telegram Alert', desc: 'Dapatkan peringatan instan melalui Telegram Bot jika terjadi anomali pada sensor atau kondisi kritis pada kebun.' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-sky-100/70 via-[#eef0ff] to-[#eef0ff] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(16,185,129,0.18) 1.5px, transparent 1.5px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="absolute top-1/3 -right-24 w-72 h-72 bg-sky-300/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Fitur Monitoring Presisi
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Sensor kelas industri yang terintegrasi secara seamless untuk memastikan ekosistem hidroponik Anda tetap dalam kondisi optimal.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((card, index) => {
            const Icon = card.icon;
            const colors = colorMap[colorCycle[index % colorCycle.length]];
            return (
              <Reveal key={card.title} delay={index * 90}>
                <div className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group hover:-translate-y-1 hover:shadow-lg ${colors.ring} ${colors.border.replace('border-', 'hover:border-')} transition-all duration-300 h-full`}>
                  <div className={`${colors.bg} ${colors.text} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border ${colors.border} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-display text-lg font-bold text-slate-800">{card.title}</h3>
                    {card.live && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-live" />}
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}