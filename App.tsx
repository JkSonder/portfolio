import React, { useState } from 'react';
import { ActiveSection } from './types';

// Import des composants
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experiences from './components/Experiences';
import CVView from './components/CVView';
import Veille from './components/Veille';
import Contact from './components/Contact';
import Legal from './components/Legal';
import NetworkBackground from './components/NetworkBackground';

function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');

  return (
    <div className="bg-black min-h-screen text-white selection:bg-primary/30 flex flex-col">
      <NetworkBackground />

      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="relative z-10 flex-grow pt-16 md:pt-0">
        {activeSection === 'home' && <Hero />}
        {activeSection === 'skills' && <Skills />}
        {activeSection === 'projects' && <Projects />}
        {activeSection === 'experiences' && <Experiences />}
        {activeSection === 'cv' && <CVView />}
        {activeSection === 'veille' && <Veille />}
        {activeSection === 'contact' && <Contact />}
        {activeSection === 'legal' && <Legal />}
      </main>

      {/* FOOTER FLOTTANT OPTIMISÉ POUR LA VISIBILITÉ */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2.5 flex items-center gap-4 whitespace-nowrap shadow-[0_0_20px_rgba(0,0,0,0.8)] border-b-primary/20">
          <div className="text-[10px] font-mono text-gray-500 tracking-widest flex items-center gap-4 uppercase">
            <span>SYSTEM_STATUS: <span className="text-primary animate-pulse">{activeSection}</span></span>
            <span className="opacity-20">|</span>
            <span>BUILD_ID: 2.3.1</span>
            <span className="opacity-20">|</span>
            <span>© 2026</span>
            <span className="opacity-20">|</span>
            
            {/* Bouton Mentions Légales plus visible */}
            <button 
              onClick={() => setActiveSection('legal')}
              className={`transition-all duration-300 px-2 py-1 rounded hover:bg-primary/10 group relative ${
                activeSection === 'legal' 
                ? 'text-primary shadow-[0_0_10px_rgba(0,255,148,0.2)]' 
                : 'text-gray-400 hover:text-primary'
              }`}
            >
              <span className="relative z-10">[ MENTIONS_LÉGALES ]</span>
              {/* Petit point indicateur si on est sur la page */}
              {activeSection === 'legal' && (
                <span className="absolute -top-1 right-0 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_#00ff94]"></span>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;