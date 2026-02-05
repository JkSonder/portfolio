import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden border-b border-white/5">
      {/* Le background animé est géré globalement dans App.tsx */}
      
      <div className="max-w-7xl mx-auto w-full relative z-10 pt-20">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          <span className="text-primary font-mono text-xs md:text-sm tracking-widest">SYSTEM STATUS: OPERATIONAL | TORCY, FR</span>
        </div>

        <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter mb-4 leading-none">
          JEMUEL<br />
          <span className="text-primary">KEOXAY</span><span className="text-gray-600 animate-typewriter">_</span>
        </h1>
        
        <div className="max-w-3xl mt-8">
          <div className="bg-surface/80 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-lg font-mono text-xs md:text-base text-gray-300 shadow-2xl relative">
            <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
              <span className="ml-auto text-[10px] text-gray-600 uppercase tracking-widest">v2.1.0-stable</span>
            </div>
            <p className="leading-relaxed">
              <span className="text-primary">root@jemuel:~$</span> profile --fetch<br/>
              <span className="text-gray-400 block mt-2">
<<<<<<< HEAD
                &gt; ÉTUDIANT 2ÈME ANNÉE BTS SIO SISR<br/>
                &gt; PARCOURS : SOLUTIONS D'INFRASTRUCTURE, SYSTÈMES ET RÉSEAUX<br/>
                &gt; OBJECTIF : RECHERCHE D'ALTERNANCE POUR POURSUIVRE EN BAC+3<br/>
                &gt; SOFT SKILLS : PERSÉVÉRANT | ESPRIT D'ÉQUIPE | ADAPTABILITÉ<br/>
=======
                > ÉTUDIANT 2ÈME ANNÉE BTS SIO SISR<br/>
                > PARCOURS : SOLUTIONS D'INFRASTRUCTURE, SYSTÈMES ET RÉSEAUX<br/>
                > OBJECTIF : RECHERCHE D'ALTERNANCE POUR POURSUIVRE EN BAC+3<br/>
                > SOFT SKILLS : PERSÉVÉRANT | ESPRIT D'ÉQUIPE | ADAPTABILITÉ<br/>
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
              </span>
              <span className="text-primary mt-4 block">root@jemuel:~$</span> <span className="animate-typewriter border-l-2 border-primary ml-1 h-5 inline-block align-middle"></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;