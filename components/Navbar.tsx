import React, { useState, useEffect } from 'react';
import { ActiveSection } from '../types';

interface NavbarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-auto max-w-[95vw]">
      <div className="bg-surface/90 backdrop-blur-xl border border-white/10 rounded-full px-4 md:px-8 py-4 flex items-center space-x-4 md:space-x-8 shadow-2xl shadow-black/80">
        <div className="flex items-center space-x-2 md:space-x-6 overflow-x-auto no-scrollbar max-w-[60vw] md:max-w-none">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveSection(link.id)}
              className={`text-[10px] md:text-xs font-mono transition-all tracking-tighter py-1 px-2 rounded hover:bg-white/5 whitespace-nowrap ${
                activeSection === link.id ? 'text-primary' : 'text-gray-500'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
        <div className="w-[1px] h-4 bg-white/10 hidden md:block"></div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveSection('contact')}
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
            title={isFullscreen ? "Quitter plein écran" : "Plein écran"}
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9L4 14m0 0l5 5m-5-5h16M15 15l5-5m0 0l-5-5m5 5H4" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;