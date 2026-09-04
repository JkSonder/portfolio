import React, { useState, useEffect } from 'react';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const date = new Date();
    setCurrentDate(date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }));
  }, []);

  const handleEmailClick = (e: React.MouseEvent) => {
    // Empêche l'ouverture immédiate du client mail pour laisser le temps de voir le feedback "copié"
    const email = 'keoxayjemuel@gmail.com';
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center bg-transparent relative px-4 py-16 md:py-24 overflow-hidden">
      {/* Glow d'arrière-plan - Réduit sur mobile pour éviter les lags de scroll */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-primary/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Header Section - Adapté pour les petits écrans */}
        <div className="mb-10 md:mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4 md:mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-primary font-mono text-[9px] md:text-[10px] uppercase tracking-widest font-bold">Liaison Sécurisée Etablie</span>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-bold text-white tracking-tighter uppercase italic mb-6 leading-none">
            CONTACT<span className="text-primary inline-block animate-pulse">.</span>
          </h2>
          <p className="text-gray-300 font-mono text-xs md:text-base max-w-3xl leading-relaxed border-l-2 border-primary pl-4 md:pl-6 text-left mx-auto lg:mx-0">
            "Étudiant en systèmes et réseaux, j'interviens sur la maintenance et la sécurisation des infrastructures informatiques. Mon expérience au sein du <span className="text-white font-bold">CH4V</span> m'a permis de maîtriser les enjeux de continuité de service en environnement critique."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-stretch">
          
          {/* Terminal SSH - Optimisé pour le tactile et le wrap de texte */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="bg-[#050505] border border-white/10 rounded-xl overflow-hidden shadow-2xl h-full flex flex-col transition-all duration-500 hover:border-primary/20">
              <div className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
                </div>
                <span className="text-[9px] md:text-[10px] font-mono text-gray-500 uppercase tracking-widest">Console d'administration</span>
              </div>
              <div className="p-5 md:p-8 font-mono text-[10px] sm:text-xs md:text-sm leading-relaxed flex-grow bg-black/40 overflow-x-hidden">
                <div className="text-primary mb-4 animate-pulse italic">Connexion au profil de Jemuel Keoxay...</div>
                <div className="text-white space-y-3">
                  <p className="break-all sm:break-normal">
                    <span className="text-gray-500">Dernier accès :</span> {currentDate || '...'} depuis passerelle_standard
                  </p>
                  <p><span className="text-primary">root@jemuel:~$</span> status --availability</p>
                  <div className="pl-3 py-2 text-gray-400 border-l border-white/10 my-2 text-[9px] sm:text-xs">
                    <p className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      RECHERCHE_ALTERNANCE_2026 : <span className="text-green-400 font-bold">ACTIF</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1"></span>
                      <span>LOCALISATION : Torcy (77) / Mobilité IDF</span>
                    </p>
                  </div>
                  <p><span className="text-primary">root@jemuel:~$</span> cat motivation.txt</p>
                  <p className="text-gray-300 italic py-2 leading-loose text-justify sm:text-left">
                    "En 2ème année de BTS SIO SISR, je me spécialise dans l'administration système. Mon rôle est de gérer le parc informatique et les serveurs pour offrir un environnement de travail stable. J'allie rigueur opérationnelle et curiosité technique pour garantir la performance et la sécurité des systèmes d'information."
                  </p>
                  <p className="pt-2 flex items-center gap-2">
                    <span className="text-primary">root@jemuel:~$</span> 
                    <span className="w-2 h-4 bg-primary inline-block animate-pulse"></span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Coordonnées et Actions - Mise en avant sur mobile */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-6 order-1 lg:order-2">
            
            {/* Carte Email - Meilleure lisibilité sur petits écrans */}
            <button 
              onClick={handleEmailClick}
              className="w-full text-left group bg-surface/40 backdrop-blur-xl border border-white/5 rounded-2xl p-6 md:p-8 hover:bg-primary/5 hover:border-primary/40 transition-all duration-500 relative overflow-hidden"
            >
              <div className="text-[9px] md:text-[10px] font-mono text-primary uppercase mb-3 font-bold tracking-widest flex justify-between items-center">
                <span>Endpoint Courriel</span>
                {copied && <span className="text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded">COPIÉ</span>}
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex w-12 h-12 rounded-full bg-primary/10 items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-white font-mono text-base sm:text-lg md:text-xl font-bold tracking-tight break-all">
                    keoxayjemuel@gmail.com
                  </span>
                  <span className="text-gray-500 text-[9px] uppercase mt-1">Cliquez pour copier l'adresse</span>
                </div>
              </div>
            </button>

            {/* Téléphone & Réseaux - Grille flexible */}
            <div className="grid grid-cols-1 gap-4">
               <a href="tel:+33782607524" className="bg-surface/40 backdrop-blur-xl border border-white/5 rounded-2xl p-5 flex items-center justify-between hover:border-blue-400/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    </div>
                    <span className="text-white font-mono font-bold text-sm sm:text-base">07 82 60 75 24</span>
                  </div>
               </a>

               <div className="flex gap-3 sm:gap-4">
                  <a 
                    href="https://www.linkedin.com/in/jemuel-keoxay-695b51217/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 bg-surface/40 backdrop-blur-xl border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 hover:bg-blue-600/10 transition-all group"
                  >
                    <svg className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    <span className="text-[9px] font-mono text-gray-500 uppercase font-bold tracking-widest">LinkedIn</span>
                  </a>

                  <a 
                    href="https://github.com/JkSonder" 
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-surface/40 backdrop-blur-xl border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-all group"
                  >
                    <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                    <span className="text-[9px] font-mono text-gray-500 uppercase font-bold tracking-widest">GitHub</span>
                  </a>
               </div>
            </div>

            {/* Badge de statut final - Plus compact sur mobile */}
            <div className="mt-2 py-3 px-6 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-[9px] font-mono text-primary uppercase tracking-widest font-bold">Système en attente</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;