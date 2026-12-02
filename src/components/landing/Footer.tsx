import { Droplet, Share2, Globe, Users } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white via-emerald-100/70 to-emerald-200/50 py-16 border-t border-emerald-100 relative overflow-hidden">
      <div className="absolute -bottom-32 right-0 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 -left-24 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 relative z-10">
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-50 rounded-lg">
              <Droplet className="text-emerald-600" size={20} />
            </span>
            <span className="font-display text-xl font-extrabold text-emerald-800">HydroLogic</span>
          </div>
          <p className="text-slate-400 max-w-xs text-xs leading-relaxed">
            © 2024 HydroLogic IoT. Nurturing Life with Precision. Mendukung keberlanjutan pangan melalui teknologi.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-16">
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-slate-800 text-sm">Product</span>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Documentation</a>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Pricing</a>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Support</a>
          </div>
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-slate-800 text-sm">Company</span>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">About Us</a>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Contact</a>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Blog</a>
          </div>
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-slate-800 text-sm">Legal</span>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-400 hover:text-emerald-600 text-xs transition-colors" href="#">Terms of Service</a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-200 text-slate-500 hover:text-emerald-700 transition-all" href="#">
            <Share2 size={16} />
          </a>
          <a className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-200 text-slate-500 hover:text-emerald-700 transition-all" href="#">
            <Globe size={16} />
          </a>
          <a className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-200 text-slate-500 hover:text-emerald-700 transition-all" href="#">
            <Users size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}