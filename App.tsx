import React, { useState, useEffect } from 'react';
import { ActiveSection } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experiences from './components/Experiences';
import CVView from './components/CVView';
import Veille from './components/Veille';
import NetworkBackground from './components/NetworkBackground';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');

  // Smooth entry animation for each view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'experiences':
        return <Experiences />;
      case 'cv':
        return <CVView />;
      case 'veille':
        return <Veille />;
      case 'contact':
        return (
          <section id="contact" className="min-h-screen flex items-center justify-center bg-transparent relative px-6 py-24">
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <div className="mb-12">
                <span className="text-primary font-mono text-xs uppercase tracking-[0.3em] block mb-4">Open for connection</span>
                <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter uppercase italic mb-8">
                  Coordonnées<span className="text-primary animate-pulse">.</span>
                </h2>
                <p className="text-gray-500 font-mono text-sm max-w-xl mx-auto mb-12">
                  Je suis actuellement à la recherche d'une alternance pour ma poursuite d'études.
                </p>
              </div>
              
              <a href="mailto:keoxayjemuel@gmail.com" className="text-2xl md:text-5xl font-mono text-gray-300 hover:text-primary transition-all duration-300 break-all border-b-2 border-primary/20 hover:border-primary pb-4 inline-block">
                keoxayjemuel@gmail.com
              </a>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                <div className="p-6 border border-white/5 bg-white/5 rounded-xl backdrop-blur-sm">
                  <div className="text-primary font-mono text-[10px] uppercase mb-2">LinkedIn</div>
                  <a href="https://linkedin.com/in/jemuel-keoxay" target="_blank" rel="noreferrer" className="text-white hover:text-primary transition-colors text-sm font-mono">/jemuel-keoxay</a>
                </div>
                <div className="p-6 border border-white/5 bg-white/5 rounded-xl backdrop-blur-sm">
                  <div className="text-primary font-mono text-[10px] uppercase mb-2">GitHub</div>
                  <a href="#" className="text-white hover:text-primary transition-colors text-sm font-mono">/jkeoxay</a>
                </div>
                <div className="p-6 border border-white/5 bg-white/5 rounded-xl backdrop-blur-sm">
                  <div className="text-primary font-mono text-[10px] uppercase mb-2">Telephone</div>
                  <span className="text-white text-sm font-mono">07 82 60 75 24</span>
                </div>
              </div>
            </div>
          </section>
        );
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-bg font-sans selection:bg-primary selection:text-black transition-colors duration-700 relative">
      {/* Background Global */}
      <NetworkBackground />
      
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="relative z-10">
        {/* L'attribut 'key' force React à détruire et recréer le div lors du changement de section, déclenchant l'animation CSS */}
        <div key={activeSection} className="animate-tech-appear transition-all duration-500 ease-in-out">
          {renderSection()}
        </div>
      </main>

      <footer className="fixed bottom-4 left-0 w-full text-center text-gray-700 text-[10px] font-mono uppercase tracking-[0.2em] opacity-30 pointer-events-none z-40">
        SYSTEM_STATUS: {activeSection.toUpperCase()} | BUILD_ID: 2.3.1 | © {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;