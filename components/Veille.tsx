import React, { useState } from 'react';

const Veille: React.FC = () => {
  // État pour gérer l'affichage de la modale du schéma réseau
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="veille" className="py-24 bg-transparent border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            Veille Technologique
          </h2>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-gray-400 font-mono text-sm max-w-3xl">
              <span className="text-primary font-bold">SUJET :</span> La sécurisation de l'IoMT (Internet of Medical Things).
              <br/>
              <span className="text-xs text-gray-500 mt-2 block">
                Les centres hospitaliers connaissent une transformation numérique majeure avec l'intégration massive d'équipements médicaux connectés au réseau de l'hôpital (pompes à perfusion, IRM, moniteurs de signes vitaux, etc.).
              </span>
            </p>
            <div className="flex gap-2 shrink-0">
                <span className="px-3 py-1 border border-primary/30 text-primary text-[10px] font-mono rounded bg-primary/5">BTS_SIO</span>
                <span className="px-3 py-1 border border-white/10 text-gray-400 text-[10px] font-mono rounded">SISR</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ========================================== */}
          {/* COLONNE GAUCHE (4 cols) */}
          {/* ========================================== */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 1. Enjeux */}
            <div className="bg-[#0f0f0f] border border-white/10 p-6 rounded-xl relative overflow-hidden group hover:border-red-500/30 transition-colors duration-300">
               <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-bl-full -mr-10 -mt-10 transition-all duration-500 group-hover:bg-red-500/10 group-hover:scale-110"></div>
               <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                POURQUOI CE SUJET ?
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="transform transition-transform hover:translate-x-1 duration-200">
                  <h4 className="text-xs font-bold text-red-400 uppercase mb-1">Enjeu humain</h4>
                  <p className="text-[11px] text-gray-400 leading-relaxed">Une faille sur un équipement médical peut mettre la vie d'un patient en danger direct.</p>
                </div>
                <div className="transform transition-transform hover:translate-x-1 duration-200">
                  <h4 className="text-xs font-bold text-primary uppercase mb-1">Enjeu technique (SISR)</h4>
                  <p className="text-[11px] text-gray-400 leading-relaxed">Ces appareils tournent souvent sur des OS obsolètes (Windows XP/7), utilisent des protocoles propriétaires et ne peuvent pas recevoir de patchs sans perdre leur certification médicale.</p>
                </div>
                <div className="transform transition-transform hover:translate-x-1 duration-200">
                  <h4 className="text-xs font-bold text-orange-400 uppercase mb-1">Enjeu de sécurité</h4>
                  <p className="text-[11px] text-gray-400 leading-relaxed">Les hôpitaux sont des cibles prioritaires pour les ransomwares. Les objets connectés servent souvent de "porte d'entrée" (pivot) pour attaquer le reste du SI.</p>
                </div>
              </div>
            </div>

            {/* 2. Méthodologie */}
            <div className="bg-[#0f0f0f] border border-white/10 p-6 rounded-xl relative overflow-hidden group hover:border-primary/30 transition-colors duration-300">
               <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full -mr-10 -mt-10 transition-all duration-500 group-hover:bg-primary/10 group-hover:scale-110"></div>
               <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                MÉTHODOLOGIE
              </h3>
              <div className="space-y-4 relative z-10">
                <div className="flex gap-3 items-start group/item hover:bg-white/5 p-2 -ml-2 rounded transition-colors">
                   <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5 shrink-0 group-hover/item:border-primary/50 group-hover/item:text-primary transition-colors">PU</div>
                   <div>
                      <h4 className="text-xs font-bold text-gray-300 uppercase">Recherche active</h4>
                      <p className="text-[10px] text-gray-500 leading-tight mt-1">Agrégateur RSS (Feedly/Inoreader). Mots-clés : "IoMT security", "Healthcare ransomware".</p>
                   </div>
                </div>
                <div className="flex gap-3 items-start group/item hover:bg-white/5 p-2 -ml-2 rounded transition-colors">
                   <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5 shrink-0 group-hover/item:border-primary/50 group-hover/item:text-primary transition-colors">PS</div>
                   <div>
                      <h4 className="text-xs font-bold text-gray-300 uppercase">Alertes automatisées</h4>
                      <p className="text-[10px] text-gray-500 leading-tight mt-1">Google Alerts spécifiques. Newsletters (CERT-Santé, ANSSI).</p>
                   </div>
                </div>
                <div className="flex gap-3 items-start group/item hover:bg-white/5 p-2 -ml-2 rounded transition-colors">
                   <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5 shrink-0 group-hover/item:border-primary/50 group-hover/item:text-primary transition-colors">OR</div>
                   <div>
                      <h4 className="text-xs font-bold text-gray-300 uppercase">Centralisation</h4>
                      <p className="text-[10px] text-gray-500 leading-tight mt-1">Notion/Obsidian pour classer par thématiques (Vulnérabilités, Solutions, Réglementation).</p>
                   </div>
                </div>
              </div>
            </div>

            {/* 3. Sources */}
            <div className="bg-[#0f0f0f] border border-white/10 p-6 rounded-xl hover:border-blue-500/30 transition-colors duration-300">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                SOURCES EXACTES
              </h3>
              <ul className="space-y-3">
                <li className="text-xs text-gray-300 bg-white/5 p-3 rounded border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-white">Institutionnelles</span>
                    <span className="text-[9px] text-blue-400 bg-blue-400/10 px-1 rounded">RÉFÉRENCES</span>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    <a href="https://esante.gouv.fr/securite/cert-sante" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 underline decoration-white/20 hover:decoration-blue-400 transition-colors">CERT-Santé</a> (Cyberveille),{' '}
                    <a href="https://www.ssi.gouv.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 underline decoration-white/20 hover:decoration-blue-400 transition-colors">ANSSI</a> (Guides & alertes).
                  </p>
                </li>
                <li className="text-xs text-gray-300 bg-white/5 p-3 rounded border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-white">Presse & Blogs</span>
                    <span className="text-[9px] text-purple-400 bg-purple-400/10 px-1 rounded">ACTUALITÉS</span>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    <a href="https://www.dsih.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 underline decoration-white/20 hover:decoration-purple-400 transition-colors">DSIH</a> (SI Hospitaliers),{' '}
                    <a href="https://www.bleepingcomputer.com/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 underline decoration-white/20 hover:decoration-purple-400 transition-colors">BleepingComputer</a>,{' '}
                    <a href="https://thehackernews.com/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 underline decoration-white/20 hover:decoration-purple-400 transition-colors">The Hacker News</a>.
                  </p>
                </li>
                <li className="text-xs text-gray-300 bg-white/5 p-3 rounded border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-white">Éditeurs Sécurité</span>
                    <span className="text-[9px] text-emerald-400 bg-emerald-400/10 px-1 rounded">TECHNIQUE</span>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    <a href="https://www.cisco.com/c/fr_fr/solutions/industries/healthcare.html" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 underline decoration-white/20 hover:decoration-emerald-400 transition-colors">Cisco</a>,{' '}
                    <a href="https://www.fortinet.com/fr/solutions/industries/healthcare" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 underline decoration-white/20 hover:decoration-emerald-400 transition-colors">Fortinet</a>,{' '}
                    <a href="https://www.paloaltonetworks.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 underline decoration-white/20 hover:decoration-emerald-400 transition-colors">Palo Alto Networks</a> (NAC, Firewall NGFW).
                  </p>
                </li>
              </ul>
            </div>

          </div>

          {/* ========================================== */}
          {/* COLONNE DROITE (8 cols) */}
          {/* ========================================== */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 4. Synthèse & Marché */}
            <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6 md:p-8 shadow-lg shadow-black/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--color-primary),0.8)]"></span>
                ÉTAT DES LIEUX & SYNTHÈSE
              </h3>
              
              <div className="mb-8 p-4 bg-white/5 rounded-lg border-l-2 border-yellow-500">
                <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  Maturité de l'IoMT en France
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Il existe un fort contraste d'adoption : les <strong>CHU</strong> intègrent des solutions de sécurité avancées, tandis que les <strong>petites cliniques/EHPAD</strong> peinent à sécuriser des équipements vieillissants (systèmes "Legacy") par manque de budget et de personnel qualifié.
                </p>
              </div>

              <div className="space-y-8">
                {/* Axe 1 */}
                <div className="relative pl-6 border-l border-white/10 group hover:border-red-500/50 transition-colors">
                  <div className="absolute w-3 h-3 bg-red-500 rounded-full -left-[6.5px] top-1.5 border-2 border-[#0f0f0f] group-hover:scale-125 transition-transform"></div>
                  <h4 className="text-lg font-bold text-white mb-2">Axe 1 : Les menaces (Le constat)</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Découvertes régulières de failles sur des protocoles médicaux (DICOM, HL7) non chiffrés. Les hôpitaux subissent des attaques ciblées de ransomwares où l'IoMT sert de point d'entrée au réseau.
                  </p>
                </div>

                {/* Axe 2 INTERACTIF */}
                <div 
                  className="relative pl-6 border-l border-primary/50 bg-gradient-to-r from-primary/5 to-transparent p-4 -ml-4 rounded-r-lg group cursor-pointer hover:bg-primary/10 transition-colors"
                  onClick={() => setIsModalOpen(true)}
                  title="Cliquez pour voir le schéma réseau"
                >
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-5 border-2 border-[#0f0f0f] shadow-[0_0_10px_rgba(var(--color-primary),0.8)]"></div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-bold text-white mb-2 flex items-center flex-wrap gap-2">
                      Axe 2 : Solutions & Remédiations 
                      <span className="text-xs font-mono text-black font-bold bg-primary px-2 py-1 rounded align-middle animate-pulse">CŒUR MÉTIER SISR</span>
                    </h4>
                    <span className="text-xs text-primary font-mono border border-primary/50 px-2 py-1 rounded bg-black/50 group-hover:bg-primary group-hover:text-black transition-colors">
                      VOIR SCHÉMA
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-3">
                    Face à l'impossibilité de patcher certains équipements, la sécurité repose sur l'architecture réseau :
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                    <div className="bg-black/40 p-3 rounded border border-white/5 group-hover:border-primary/30 transition-colors">
                      <span className="block text-primary font-mono text-xs mb-1">01. SEGMENTATION</span>
                      <span className="text-xs text-gray-300">Isolement strict via <strong>VLANs dédiés</strong> et VRF pour séparer le médical de l'administratif.</span>
                    </div>
                    <div className="bg-black/40 p-3 rounded border border-white/5 group-hover:border-primary/30 transition-colors">
                      <span className="block text-primary font-mono text-xs mb-1">02. CONTRÔLE (NAC)</span>
                      <span className="text-xs text-gray-300">Authentification <strong>802.1X</strong> pour identifier et autoriser chaque appareil branché sur une prise.</span>
                    </div>
                    <div className="bg-black/40 p-3 rounded border border-white/5 group-hover:border-primary/30 transition-colors">
                      <span className="block text-primary font-mono text-xs mb-1">03. ZERO TRUST</span>
                      <span className="text-xs text-gray-300">Ne faire confiance à aucun appareil par défaut, avec filtrage par <strong>Firewall NGFW</strong> intra-réseau.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Frise Chronologique */}
            <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6 md:p-8">
               <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                ÉVOLUTION DE LA VEILLE & TENDANCES
              </h3>
              
              <div className="relative border-l-2 border-white/10 ml-3 space-y-6">
                
                {/* Passé */}
                <div className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-gray-600 rounded-full -left-[9px] top-1 border-4 border-[#0f0f0f]"></div>
                  <h5 className="text-sm font-bold text-gray-300">Le Constat Initial (2021-2023)</h5>
                  <p className="text-xs text-gray-500 mt-1">Vagues massives de ransomwares dans les hôpitaux. Prise de conscience de la vulnérabilité des systèmes "Legacy".</p>
                </div>

                {/* Présent */}
                <div className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-1 border-4 border-[#0f0f0f]"></div>
                  <h5 className="text-sm font-bold text-white">Réponse actuelle (Aujourd'hui)</h5>
                  <p className="text-xs text-gray-400 mt-1">Déploiement des solutions SISR (NAC, Segmentation) et adaptation à la <strong>directive NIS 2</strong> européenne forçant les hôpitaux à élever leur niveau de cybersécurité.</p>
                </div>

                {/* Futur */}
                <div className="relative pl-6 group">
                  <div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[9px] top-1 border-4 border-[#0f0f0f] shadow-[0_0_8px_rgba(168,85,247,0.8)] animate-bounce"></div>
                  <h5 className="text-sm font-bold text-purple-400">Le Futur de l'IoMT (Demain)</h5>
                  <ul className="text-xs text-gray-300 mt-2 space-y-2 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500">▶</span> 
                      <span><strong>L'Intelligence Artificielle (IA) réseau :</strong> Analyse comportementale pour détecter instantanément si un scanner médical génère un trafic réseau anormal.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500">▶</span> 
                      <span><strong>L'arrivée de la 5G Privée :</strong> Création de réseaux hospitaliers sans-fil ultra-sécurisés, remplaçant le Wi-Fi traditionnel trop vulnérable.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

            {/* 6. Conclusion */}
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-xl p-6 md:p-8 relative overflow-hidden group hover:border-primary/50 transition-colors duration-500">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                <svg className="w-32 h-32 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                IMPACT SUR MON FUTUR MÉTIER
              </h3>
              <div className="space-y-4 relative z-10">
                <p className="text-sm text-gray-300 leading-relaxed">
                  Cette veille m'a permis de comprendre que le rôle de l'administrateur systèmes et réseaux (SISR) n'est plus seulement de "faire fonctionner" le réseau, mais de le concevoir de manière sécurisée dès l'origine (<strong className="text-primary font-mono font-normal tracking-wide">"Security by Design"</strong>).
                </p>
                <div className="bg-black/30 border-l-2 border-primary p-4 rounded-r transform transition-transform group-hover:translate-x-2 duration-300">
                  <p className="text-sm text-gray-300 leading-relaxed italic">
                    " Face à des équipements qu'on ne peut pas mettre à jour, c'est l'architecture réseau elle-même qui devient le bouclier du patient. "
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* MODALE DU SCHÉMA RÉSEAU */}
      {/* ========================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <div 
            className="bg-[#1a1a1a] border border-primary/30 rounded-xl p-6 md:p-8 max-w-3xl w-full relative shadow-2xl shadow-primary/20"
            onClick={(e) => e.stopPropagation()} // Empêche la fermeture si on clique sur la modale elle-même
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <h3 className="text-2xl font-bold text-white mb-6 font-mono text-center border-b border-white/10 pb-4">
              Architecture : Micro-Segmentation
            </h3>
            
            {/* Simulation de schéma réseau simple */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 py-8">
              
              {/* Zone Administrative */}
              <div className="border border-red-500/30 bg-red-500/5 p-4 rounded-lg w-full text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a1a1a] px-2 text-xs text-red-400 font-bold">VLAN 10 : Utilisateurs</div>
                <div className="text-4xl mb-2">💻</div>
                <div className="text-xs text-gray-400">PC Accueil / Internet</div>
                <div className="text-[10px] text-red-400 mt-1">Vulnérable (Phishing, etc.)</div>
              </div>

              {/* Firewall / Routeur */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-16 h-1 bg-gray-500 mb-2"></div>
                <div className="border-2 border-primary bg-primary/10 p-3 rounded flex flex-col items-center">
                  <svg className="w-8 h-8 text-primary mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  <span className="text-[10px] font-bold text-primary">FIREWALL NGFW</span>
                  <span className="text-[9px] text-gray-400">Bloque le trafic non autorisé</span>
                </div>
                <div className="w-16 h-1 bg-gray-500 mt-2"></div>
              </div>

              {/* Zone Médicale Isolée */}
              <div className="border border-emerald-500/30 bg-emerald-500/5 p-4 rounded-lg w-full text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a1a1a] px-2 text-xs text-emerald-400 font-bold">VLAN 20 : Médical (IoMT)</div>
                <div className="text-4xl mb-2">🏥</div>
                <div className="text-xs text-gray-400">Scanner IRM (Win XP)</div>
                <div className="text-[10px] text-emerald-400 mt-1">Isolé (Pas d'accès internet)</div>
              </div>

            </div>

            <p className="text-sm text-gray-400 text-center mt-4">
              Si le <span className="text-red-400">VLAN 10</span> est infecté par un ransomware, le <span className="text-primary">Firewall</span> empêche la propagation vers l'IRM sur le <span className="text-emerald-400">VLAN 20</span>.
            </p>
          </div>
        </div>
      )}

    </section>
  );
};

export default Veille;