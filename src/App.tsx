import { useState, FormEvent } from 'react';
import Dashboard from './components/Dashboard';
import AIChatWidget from './components/shared/AIChatWidget';
import Navbar from './components/landing/Navbar';
import HeroSection from './components/landing/HeroSection';
import FeaturesSection from './components/landing/FeaturesSection';
import PengelolaanSection from './components/landing/PengelolaanSection';
import AboutSection from './components/landing/AboutSection';
import TeamSection from './components/landing/TeamSection';
import CTASection from './components/landing/CTASection';
import Footer from './components/landing/Footer';
import LoginModal from './components/landing/LoginModal';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'dashboard'>('landing');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (email === 'admin' && password === 'admin123') {
      setError(null);
      setShowLoginModal(false);
      setActiveView('dashboard');
    } else {
      setError('Email atau password salah.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#141b2b] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      
      <Navbar
        activeView={activeView}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        setActiveView={setActiveView}
        setShowLoginModal={setShowLoginModal}
        handleScrollTo={handleScrollTo}
      />

      <div className="pt-20">
        {activeView === 'landing' ? (
          <div>
            <HeroSection setShowLoginModal={setShowLoginModal} handleScrollTo={handleScrollTo} />
            <FeaturesSection />
            <PengelolaanSection />
            <AboutSection />
            <TeamSection />
            <CTASection setShowLoginModal={setShowLoginModal} handleScrollTo={handleScrollTo} />
            <Footer />
          </div>
        ) : (
          <Dashboard userEmail={email} onLogout={() => setActiveView('landing')} />
        )}
      </div>

      {showLoginModal && (
        <LoginModal
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          error={error}
          setShowLoginModal={setShowLoginModal}
          handleLoginSubmit={handleLoginSubmit}
        />
      )}

      <AIChatWidget />
    </div>
  );
}