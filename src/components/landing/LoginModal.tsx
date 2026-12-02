import { FormEvent } from 'react';
import { User, Lock, X, AlertTriangle, LayoutDashboard } from 'lucide-react';

type LoginModalProps = {
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  error: string | null;
  setShowLoginModal: (show: boolean) => void;
  handleLoginSubmit: (e: FormEvent) => void;
};

export default function LoginModal({
  email,
  setEmail,
  password,
  setPassword,
  error,
  setShowLoginModal,
  handleLoginSubmit,
}: LoginModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        onClick={() => setShowLoginModal(false)} 
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm transition-all"
      />

      <div className="bg-white/80 backdrop-blur-2xl rounded-3xl p-8 border border-white max-w-md w-full relative z-10 shadow-2xl animate-fade-in flex flex-col gap-6">
        
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">
              Login Admin Portal
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Gunakan kredensial pengujian di bawah untuk masuk ke dashboard.
            </p>
          </div>
          <button 
            onClick={() => setShowLoginModal(false)} 
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3 rounded-xl flex items-center gap-2">
            <AlertTriangle size={15} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 font-mono">
              ALAMAT EMAIL
            </label>
            <div className="relative">
              <User size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
  type="text"          // ← ubah dari "email" jadi "text"
  required
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="admin"
  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-slate-800 font-medium"
/>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 font-mono">
              KATA SANDI (PASSWORD)
            </label>
            <div className="relative">
              <Lock size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-slate-800 font-medium"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-800/10 cursor-pointer text-sm"
            >
              <LayoutDashboard size={16} />
              Masuk ke Dashboard
            </button>
          </div>
        </form>

        <div className="border-t border-slate-100 pt-4 text-center">
          <p className="text-[10px] text-slate-400 font-medium">
            Tip: Akun uji coba default Anda telah prefilled secara otomatis. Cukup klik tombol Masuk untuk mulai bersenang-senang!
          </p>
        </div>
      </div>
    </div>
  );
}