import { Droplet, Menu } from 'lucide-react';

type NavbarProps = {
  activeView: 'landing' | 'dashboard';
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setActiveView: (view: 'landing' | 'dashboard') => void;
  setShowLoginModal: (show: boolean) => void;
  handleScrollTo: (id: string) => void;
};

export default function Navbar({
  activeView,
  mobileMenuOpen,
  setMobileMenuOpen,
  setActiveView,
  setShowLoginModal,
  handleScrollTo,
}: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f9f9ff]/70 backdrop-blur-xl border-b border-white/20 h-20 flex items-center transition-all">
      <div className="flex justify-between items-center px-4 md:px-10 w-full max-w-7xl mx-auto">
        
        {/* Logo */}
        <div 
          onClick={() => setActiveView('landing')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span className="p-2 bg-emerald-50 rounded-xl border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
            <Droplet className="text-emerald-600 animate-pulse" size={24} />
          </span>
          <span className="font-display text-2xl font-extrabold text-emerald-800 tracking-tight">
            Hydroponic
          </span>
        </div>

        {/* Desktop Nav */}
        {activeView === 'landing' ? (
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button onClick={() => handleScrollTo('features')} className="hover:text-emerald-600 transition-colors cursor-pointer">
              Fitur Sensor
            </button>
            <button onClick={() => handleScrollTo('pengelolaan')} className="hover:text-emerald-600 transition-colors cursor-pointer">
              Pengelolaan
            </button>
            <button onClick={() => handleScrollTo('about')} className="hover:text-emerald-600 transition-colors cursor-pointer">
              Tentang Kami
            </button>
            <button onClick={() => handleScrollTo('team')} className="hover:text-emerald-600 transition-colors cursor-pointer">
              Tim Kami
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full font-mono uppercase tracking-wider">
              Sistem Aktif
            </span>
          </div>
        )}

        {/* Desktop Login Button */}
        <div className="hidden md:flex items-center gap-4">
          {activeView === 'landing' && (
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-emerald-800 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold transition-all hover:shadow-lg hover:shadow-emerald-800/15 active:scale-95 text-sm cursor-pointer"
            >
              Login Admin
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-slate-100 py-6 px-4 flex flex-col gap-4 shadow-lg md:hidden animate-fade-in z-50">
          {activeView === 'landing' && (
            <>
              <button onClick={() => handleScrollTo('features')} className="text-left py-2 font-semibold text-slate-700 hover:text-emerald-600">
                Fitur Sensor
              </button>
              <button onClick={() => handleScrollTo('pengelolaan')} className="text-left py-2 font-semibold text-slate-700 hover:text-emerald-600">
                Pengelolaan
              </button>
              <button onClick={() => handleScrollTo('about')} className="text-left py-2 font-semibold text-slate-700 hover:text-emerald-600">
                Tentang Kami
              </button>
              <button onClick={() => handleScrollTo('team')} className="text-left py-2 font-semibold text-slate-700 hover:text-emerald-600">
                Tim Kami
              </button>
              <hr className="border-slate-100 my-1" />
              <button
                onClick={() => { setMobileMenuOpen(false); setShowLoginModal(true); }}
                className="bg-emerald-800 text-white text-center py-3 rounded-xl font-bold"
              >
                Login Admin
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}