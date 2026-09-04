import React, { useState, useEffect } from 'react';
import { ActiveSection } from '../types';

interface NavbarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Pour le mobile

  const navLinks: { name: string; id: ActiveSection }[] = [
    { name: '// ACCUEIL', id: 'home' },
    { name: '// SKILLS', id: 'skills' },
    { name: '// PROJETS', id: 'projects' },
    { name: '// EXPÉRIENCES', id: 'experiences' },
    { name: '// MON_CV', id: 'cv' },
    { name: '// VEILLE', id: 'veille' },
  ];

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Erreur activation plein écran: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Ferme le menu mobile et change la section
  const handleNavClick = (id: ActiveSection) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    // Optionnel : Scroll vers le haut si tu es en mode "Une seule section à la fois"
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-4 md:top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[95vw] md:w-auto">
      <div className="bg-surface/90 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-full px-4 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-2xl shadow-black/80">
        
        {/* Liens Desktop - Cachés sur mobile */}
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-[10px] md:text-xs font-mono transition-all tracking-tighter py-1 px-2 rounded hover:bg-white/5 whitespace-nowrap ${
                activeSection === link.id ? 'text-primary' : 'text-gray-500'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Bouton Menu Burger - Uniquement sur Mobile */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-gray-400 hover:text-primary transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        <div className="w-[1px] h-4 bg-white/10 hidden lg:block mx-4"></div>

        {/* Actions Droite */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleNavClick('contact')}
            className={`font-bold text-[10px] md:text-xs px-4 py-2 md:px-5 rounded-full transition-all whitespace-nowrap ${
              activeSection === 'contact' 
                ? 'bg-white text-black' 
                : 'bg-primary text-black hover:bg-white'
            }`}
          >
            CONTACT
          </button>
          
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors hidden sm:flex items-center justify-center"
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9L4 14m0 0l5 5m-5-5h16M15 15l5-5m0 0l-5-5m5 5H4" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Mobile - S'affiche quand on clique sur le burger */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-2 bg-surface/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col gap-2 animate-in slide-in-from-top-2 duration-300">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-left text-xs font-mono py-3 px-4 rounded-xl transition-all ${
                activeSection === link.id ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-white/5'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;