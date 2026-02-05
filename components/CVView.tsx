import React from 'react';

// Logos SVG Base64 (Identiques à ceux utilisés dans Experiences.tsx pour la cohérence)
const LOGO_CH4V = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzBFMUI0MCIvPjxwYXRoIGQ9Ik00MCAwIEE3MCA3MCAwIDAgMSAxMDAgNjAgTCAxMDAgMCBaIiBmaWxsPSJ3aGl0ZSIvPjxjaXJjbGUgY3g9IjI1IiBjeT0iNTAiIHI9IjYiIGZpbGw9IiNGREQ3MDAiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjgwIiByPSI2IiBmaWxsPSIjRkZENzAwIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSI4NSIgcj0iNiIgZmlsbD0iI0ZERDcwMCIvPjxjaXJjbGUgY3g9IjE1IiBjeT0iMjUiIHI9IjYiIGZpbGw9IiNGREQ3MDAiLz48L3N2Zz4=";
const LOGO_SINATEK = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgODAiPgogIDxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iODAiIGZpbGw9IiMyQTJBMkEiLz4KICA8cGF0aCBkPSJNMjAgMjAgTDUwIDIwIEw0MCA0MCBMNTAgNjAgTDIwIDYwIEwzMCA0MCBaIiBmaWxsPSIjRjk3MzE2Ii8+CiAgPHRleHQgeD0iNjAiIHk9IjU1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgbGV0dGVyLXNwYWNpbmc9IjIiPlNJTkFURUs8L3RleHQ+Cjwvc3ZnPg==";
const LOGO_ARROWS = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImMiPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjUwIi8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2MpIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZDRDM0RCIvPjxwYXRoIGQ9Ik0wIDBMMTAwIDBMMTAwIDU1UTUwIDY1IDAgMzVaIiBmaWxsPSIjN0REM0ZDIi8+PHBhdGggZD0iTTU1IDQ1UTEwMCA0NSAxMDAgMTAwTDUwIDEwMFE1NSA3NSA1NSA0NSIgZmlsbD0iIzg2RUZBQyIvPjxwYXRoIGQ9Ik0yNSA1NVE1MCA0NSA3NSA1NVE2NSA4NSAzNSA3NVExNSA2NSAyNSA1NSIgZmlsbD0iI0Y4NzE3MSIvPjwvZz48dGV4dCB4PSI1MCIgeT0iNTgiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iOTAwIiBmb250LXNpemU9IjE5IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQgNTAgNTApIj5BUlJPV1M8L3RleHQ+PHBhdGggZD0iTTg1IDY1TDIwIDc1TDI4IDY5TTIwIDc1TDI2IDgxIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==";

const CVView: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-40 px-6 print:pt-0 print:pb-0">
      <div className="max-w-5xl mx-auto">
        
        {/* En-tête avec Titre */}
        <div className="mb-8 print:mb-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase italic print:text-black">
            Curriculum <span className="text-primary print:text-black">Vitae</span>
          </h2>
          <p className="text-gray-500 font-mono mt-2 uppercase tracking-widest text-sm print:text-gray-600">Jemuel Keoxay — SysAdmin Portfolio</p>
        </div>

        {/* SECTION "PRENDRE" : Call to Action pour télécharger le CV */}
        <div className="bg-surface border border-primary/30 p-6 md:p-8 rounded-xl mb-12 relative overflow-hidden group print:hidden hover:border-primary/60 transition-colors duration-500">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-all duration-500"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
                <svg className="w-5 h-5 text-primary animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Version PDF Standardisée
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                Vous souhaitez intégrer mon profil à votre processus de recrutement ou le conserver pour plus tard ? 
                <span className="text-gray-300 block mt-1">
                  Téléchargez la version synthétique optimisée pour l'impression et les ATS.
                </span>
              </p>
            </div>
            
            <button 
              onClick={() => window.print()}
              className="bg-primary text-black font-bold font-mono text-sm px-8 py-4 rounded hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,148,0.2)] hover:shadow-[0_0_30px_rgba(0,255,148,0.4)] whitespace-nowrap flex items-center gap-3"
            >
              [ TÉLÉCHARGER_LE_CV ]
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </button>
          </div>
        </div>

        {/* SECTION "VOIR" : Affichage visuel du CV */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 print:gap-8">
          {/* Left Column: Profile & Info */}
          <div className="space-y-12">
            <section>
              <h3 className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4 print:text-black print:font-bold">Profil</h3>
              <p className="text-gray-400 text-sm leading-relaxed print:text-black text-justify">
                Étudiant en 2ème année de BTS SIO option SISR, je suis passionné par l'infrastructure réseau et la sécurité des systèmes. 
                Je recherche activement une alternance pour poursuivre mon cursus en Bac+3.
              </p>
            </section>

            <section>
              <h3 className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4 print:text-black print:font-bold">Contact</h3>
              <ul className="text-gray-400 text-sm space-y-3 font-mono print:text-black">
                <li className="flex items-center gap-3">
                  <span className="text-white print:text-black font-semibold">Email:</span> keoxayjemuel@gmail.com
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-white print:text-black font-semibold">Tel:</span> 07 82 60 75 24
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-white print:text-black font-semibold">Loc:</span> 77200 Torcy, France
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4 print:text-black print:font-bold">Centres d'intérêt</h3>
              <div className="flex flex-wrap gap-2">
                {['Running', 'Musculation', 'Batterie', 'Jeux de stratégie', 'Admin - DISCORD/TWITCH'].map(tag => (
                  <span key={tag} className="text-[10px] border border-white/5 bg-white/5 px-2 py-1 text-gray-300 rounded uppercase print:border-black/20 print:bg-transparent print:text-black">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Main Column: Education & Experience */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h3 className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-6 flex items-center gap-4 print:text-black print:font-bold">
                Expériences <div className="flex-grow h-[1px] bg-white/5 print:bg-black/20"></div>
              </h3>
              <div className="space-y-8">
                
                <div className="relative pl-8 border-l border-white/10 print:border-black/20">
                  <div className="absolute -left-[14px] top-0 w-7 h-7 bg-[#0E1B40] rounded-full overflow-hidden border-2 border-surface flex items-center justify-center print:border-gray-300">
                    <img src={LOGO_CH4V} alt="CH4V" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold uppercase print:text-black">Technicien Support & Réseaux</h4>
                    <span className="text-[10px] font-mono text-gray-600">JAN - FÉV 2026</span>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2 uppercase print:text-black print:font-semibold">HÔPITAL CH4V - STAGE</p>
                  <p className="text-gray-400 text-sm leading-relaxed print:text-black">
                    Support multi-sites (4 hôpitaux). Gestion tickets N1/N2 (Holia), prise en main distante (UltraVNC), administration Active Directory et maintien opérationnel en environnement critique.
                  </p>
                </div>

                <div className="relative pl-8 border-l border-white/10 print:border-black/20">
                  <div className="absolute -left-[14px] top-0 w-7 h-7 bg-white rounded-full overflow-hidden border-2 border-surface flex items-center justify-center print:border-gray-300">
                    <img src="https://upload.wikimedia.org/wikipedia/sco/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png" alt="KFC" className="w-full h-full object-contain p-0.5" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold uppercase print:text-black">Equipier Polyvalent</h4>
                    <span className="text-[10px] font-mono text-gray-600">DEC 2024 - JUIN 2025</span>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2 uppercase print:text-black print:font-semibold">KFC - CDD</p>
                  <p className="text-gray-400 text-sm leading-relaxed print:text-black">
                    Travail sous pression, gestion des priorités et service client.
                  </p>
                </div>

                <div className="relative pl-8 border-l border-white/10 print:border-black/20">
                  <div className="absolute -left-[14px] top-0 w-7 h-7 bg-[#2A2A2A] rounded-full overflow-hidden border-2 border-surface flex items-center justify-center print:border-gray-300">
                    <img src={LOGO_SINATEK} alt="Sinatek" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold uppercase print:text-black">Technicien Helpdesk</h4>
                    <span className="text-[10px] font-mono text-gray-600">MAI - JUIN 2024</span>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2 uppercase print:text-black print:font-semibold">SINATEK - STAGE</p>
                  <p className="text-gray-400 text-sm leading-relaxed print:text-black">
                    Diagnostic et dépannage matériel/logiciel. Réparation de composants. Installation et configuration d'OS.
                  </p>
                </div>

                <div className="relative pl-8 border-l border-white/10 print:border-black/20">
                   <div className="absolute -left-[14px] top-0 w-7 h-7 bg-white rounded-full overflow-hidden border-2 border-surface flex items-center justify-center print:border-gray-300">
                    <img src="https://www.google.com/s2/favicons?domain=adservio.fr&sz=128" alt="Adservio" className="w-full h-full object-contain p-1" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold uppercase print:text-black">Support Administratif</h4>
                    <span className="text-[10px] font-mono text-gray-600">MAI 2024</span>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2 uppercase print:text-black print:font-semibold">ADSERVIO - MISSION</p>
                  <p className="text-gray-400 text-sm leading-relaxed print:text-black">
                    Gestion des comptes Google Admin et Microsoft 365. Résolution d'incidents techniques de niveau 1.
                  </p>
                </div>

                <div className="relative pl-8 border-l border-white/10 print:border-black/20">
                  <div className="absolute -left-[14px] top-0 w-7 h-7 bg-transparent rounded-full overflow-hidden border-2 border-surface flex items-center justify-center print:border-gray-300">
                    <img src={LOGO_ARROWS} alt="Arrows" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold uppercase print:text-black">Créateur de Contenu</h4>
                    <span className="text-[10px] font-mono text-gray-600">DEPUIS 2021</span>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2 uppercase print:text-black print:font-semibold">ARROWS - BÉNÉVOLAT</p>
                  <p className="text-gray-400 text-sm leading-relaxed print:text-black">
                    Gestion de chaîne YouTube et animation de communauté.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-6 flex items-center gap-4 print:text-black print:font-bold">
                Formations <div className="flex-grow h-[1px] bg-white/5 print:bg-black/20"></div>
              </h3>
              <div className="space-y-8">
                <div className="relative pl-6 border-l border-white/10 print:border-black/20">
                   <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-primary rounded-full print:bg-black"></div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-white font-bold uppercase print:text-black">BTS SIO Option SISR</h4>
                    <span className="text-[10px] font-mono text-gray-600">2023 - PRÉSENT</span>
                  </div>
                  <p className="text-gray-500 text-xs italic mb-2">Lycée Léonard de Vinci, Melun</p>
                  <p className="text-gray-400 text-sm print:text-black">Spécialisation Réseaux, Programmation, et Économie/Droit.</p>
                </div>

                <div className="relative pl-6 border-l border-white/10 print:border-black/20">
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-white/20 rounded-full print:bg-gray-400"></div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-white font-bold uppercase print:text-black">Bac Technologique STMG</h4>
                    <span className="text-[10px] font-mono text-gray-600">2022 - 2023</span>
                  </div>
                  <p className="text-gray-500 text-xs italic mb-2">Lycée René Descartes, Champs-sur-Marne</p>
                  <p className="text-gray-400 text-sm print:text-black">Option Système d'Information de Gestion (SIG).</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVView;