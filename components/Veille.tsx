import React from 'react';

const Veille: React.FC = () => {
  return (
    <section id="veille" className="py-24 bg-transparent border-t border-white/5 relative overflow-hidden">
       <div className="absolute left-0 top-1/4 opacity-[0.02] text-[200px] font-bold select-none pointer-events-none tracking-tighter rotate-90">
        WATCH
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            Veille Techno
          </h2>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">Suivi des évolutions techniques & juridiques</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Colonne Gauche: Méthodologie & Sujets */}
          <div className="space-y-8">
            {/* Outils */}
            <div className="bg-surface/80 backdrop-blur-md border border-white/10 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                OUTILS & SOURCES
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center justify-between text-sm text-gray-400 bg-white/5 p-3 rounded hover:text-white transition-colors">
                  <span>Feedly (Agrégateur)</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </li>
                <li className="flex items-center justify-between text-sm text-gray-400 bg-white/5 p-3 rounded hover:text-white transition-colors">
                  <span>ANSSI (CertFR)</span>
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                </li>
                <li className="flex items-center justify-between text-sm text-gray-400 bg-white/5 p-3 rounded hover:text-white transition-colors">
                  <span>Google Alerts</span>
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                </li>
                <li className="flex items-center justify-between text-sm text-gray-400 bg-white/5 p-3 rounded hover:text-white transition-colors">
                  <span>LinkedIn / Twitter IT</span>
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                </li>
              </ul>
            </div>

            {/* Sujets Principaux */}
            <div className="bg-[#0A0A0A]/80 backdrop-blur-md border border-white/10 p-6 rounded-xl">
               <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                THÈMES MAJEURS
              </h3>
              <div className="space-y-4">
                <div className="group cursor-default">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-300 group-hover:text-primary transition-colors">Cybersécurité & Zero Trust</span>
                    <span className="text-[10px] font-mono text-gray-600">PRIORITÉ HAUTE</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[85%]"></div>
                  </div>
                </div>
                
                <div className="group cursor-default">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-300 group-hover:text-blue-500 transition-colors">IA en SysAdmin</span>
                    <span className="text-[10px] font-mono text-gray-600">EXPLORATION</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[60%]"></div>
                  </div>
                </div>

                 <div className="group cursor-default">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-300 group-hover:text-purple-500 transition-colors">Cloud Hybride</span>
                    <span className="text-[10px] font-mono text-gray-600">SUIVI</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[40%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne Droite: Flux d'actualités */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              FLUX D'ACTUALITÉ
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Article 1 */}
              <div className="bg-surface/80 backdrop-blur-md border border-white/5 p-5 rounded-lg hover:border-white/20 hover:bg-white/5 transition-all group flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-mono text-primary border border-primary/20 px-2 py-0.5 rounded bg-primary/5">CYBER</span>
                  <span className="text-[10px] font-mono text-gray-500">22 FÉV 2025</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-primary transition-colors">
                  L'ANSSI publie ses recommandations sur l'IA générative
                </h4>
                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  Analyse des risques liés à l'intégration des LLM dans les infrastructures d'entreprise et bonnes pratiques de cloisonnement.
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">Source: ANSSI</span>
                  <button className="text-xs text-white hover:text-primary font-mono flex items-center gap-1">
                    LIRE <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </div>
              </div>

               {/* Article 2 */}
              <div className="bg-surface/80 backdrop-blur-md border border-white/5 p-5 rounded-lg hover:border-white/20 hover:bg-white/5 transition-all group flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-mono text-blue-400 border border-blue-400/20 px-2 py-0.5 rounded bg-blue-400/5">OS</span>
                  <span className="text-[10px] font-mono text-gray-500">15 FÉV 2025</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-blue-400 transition-colors">
                  Windows Server 2025 : Fin de NTLM ?
                </h4>
                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  Microsoft pousse vers Kerberos et l'authentification moderne. Impact majeur à prévoir sur les parcs hérités.
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">Source: TechCommunity</span>
                  <button className="text-xs text-white hover:text-blue-400 font-mono flex items-center gap-1">
                    LIRE <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </div>
              </div>

               {/* Article 3 */}
               <div className="bg-surface/80 backdrop-blur-md border border-white/5 p-5 rounded-lg hover:border-white/20 hover:bg-white/5 transition-all group flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-mono text-purple-400 border border-purple-400/20 px-2 py-0.5 rounded bg-purple-400/5">RÉSEAU</span>
                  <span className="text-[10px] font-mono text-gray-500">10 FÉV 2025</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-purple-400 transition-colors">
                  Wi-Fi 7 : Ce qui change pour les admins réseau
                </h4>
                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  Débit, latence et gestion des fréquences. Préparer son infrastructure pour la nouvelle norme IEEE 802.11be.
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">Source: Cisco Blog</span>
                  <button className="text-xs text-white hover:text-purple-400 font-mono flex items-center gap-1">
                    LIRE <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </div>
              </div>

               {/* Article 4 */}
               <div className="bg-surface/80 backdrop-blur-md border border-white/5 p-5 rounded-lg hover:border-white/20 hover:bg-white/5 transition-all group flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-mono text-yellow-400 border border-yellow-400/20 px-2 py-0.5 rounded bg-yellow-400/5">CLOUD</span>
                  <span className="text-[10px] font-mono text-gray-500">02 FÉV 2025</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-yellow-400 transition-colors">
                  Azure Arc : Gérer le multi-cloud simplement
                </h4>
                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  Centralisation de la gestion des serveurs on-premise et cloud via une interface unique.
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">Source: Microsoft Learn</span>
                  <button className="text-xs text-white hover:text-yellow-400 font-mono flex items-center gap-1">
                    LIRE <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Veille;