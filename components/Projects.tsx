import React, { useState, useEffect } from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Support & Gestion des Accès",
    category: "PRATIQUE",
    description: "J'ai assuré le maintien opérationnel quotidien du système d'information. Acteur principal sur la résolution d'incidents.",
    details: [
      "Gestion et suivi des tickets d'incidents via Holia",
      "Prise en main à distance et dépannage utilisateurs (UltraVNC)",
      "Administration N1 : Création de comptes et gestion des droits (Active Directory)",
      "Préparation de postes et gestion de parc (AssetPlus/Masterisation)"
    ],
    tags: ["Active Directory", "Holia", "UltraVNC", "AssetPlus"],
    imageUrl: "" 
  },
  {
    id: 2,
    title: "Étude d'Infra Critique (Hôpital)",
    category: "ANALYSE",
    description: "Dans le cadre de mon stage, j'ai eu l'opportunité d'étudier l'architecture réseau d'un Hôpital pour comprendre comment la continuité de service est assurée.",
    details: [
      "Explication du schéma réseau (Modèle étoile, Salle blanche)",
      "Découverte des outils de supervision (Zabbix/Grafana) : J'ai appris à interpréter les alertes",
      "Compréhension de l'hyperconvergence (Nutanix) vs Serveurs classiques",
      "Observation Sécurité : Palo Alto, PingCastle, Sophos et Bastion"
    ],
    tags: ["Nutanix", "Zabbix", "Palo Alto", "Sophos", "Bastion"],
    imageUrl: "" 
  }
];

// COMPOSANT VISUEL PROJET 1 : AD & TICKETING SIMULATION
const ActiveDirectorySim: React.FC = () => {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#1e1e1e] border border-gray-700 rounded-lg overflow-hidden flex flex-col font-sans relative shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
      {/* Fake Windows Header */}
      <div className="bg-[#2d2d2d] h-8 flex items-center justify-between px-3 border-b border-gray-600">
        <span className="text-xs text-white">Active Directory Users and Computers</span>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-gray-500"></div>
          <div className="w-2 h-2 rounded-full bg-gray-500"></div>
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
        </div>
      </div>

      <div className="flex flex-grow p-4 gap-4">
        {/* Sidebar Tree */}
        <div className="w-1/3 border-r border-gray-700 pr-2 space-y-2 hidden sm:block">
           <div className="flex items-center gap-1 text-[10px] text-gray-400">
             <span className="text-gray-500">▼</span> 📁 hospital.local
           </div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-gray-400">
             <span className="text-gray-500">▼</span> 📁 Computers
           </div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-blue-400 bg-blue-900/20 py-1 rounded px-1">
             <span className="text-gray-500">▶</span> 📁 Users
           </div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-gray-400">
             <span className="text-gray-500">▶</span> 📁 Groups
           </div>
        </div>

        {/* Main Content: User Creation Form Simulation */}
        <div className="flex-grow relative">
           {/* Animated Cursor Overlay */}
           <div className="absolute top-8 left-1/2 w-4 h-4 bg-white/50 rounded-full blur-sm animate-pulse pointer-events-none" 
                style={{ 
                  transform: step === 0 ? 'translate(-50px, 0)' : step === 1 ? 'translate(50px, 40px)' : 'translate(0, 80px)',
                  transition: 'transform 1s ease-in-out'
                }}>
           </div>

           <div className="bg-[#252526] p-3 rounded border border-gray-600 mb-3">
             <div className="text-[10px] text-gray-400 mb-1">NEW USER WIZARD</div>
             <div className="grid grid-cols-2 gap-2 mb-2">
               <div className="bg-[#1e1e1e] border border-gray-600 p-1 text-[10px] text-white">
                 {step >= 0 ? "Jean" : ""}
               </div>
               <div className="bg-[#1e1e1e] border border-gray-600 p-1 text-[10px] text-white">
                 {step >= 0 ? "Dupont" : ""}
               </div>
             </div>
             <div className="bg-[#1e1e1e] border border-gray-600 p-1 text-[10px] text-white mb-2 flex justify-between items-center">
               <span>j.dupont@hospital.local</span>
               {step >= 1 && <span className="text-green-500">✓ AVAILABLE</span>}
             </div>
             
             <div className="space-y-1">
                <div className="flex items-center gap-2">
                   <div className={`w-3 h-3 border border-gray-500 rounded flex items-center justify-center ${step >= 2 ? 'bg-blue-600 border-blue-600' : ''}`}>
                      {step >= 2 && <span className="text-[8px] text-white">✓</span>}
                   </div>
                   <span className="text-[9px] text-gray-300">User must change password at next logon</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className={`w-3 h-3 border border-gray-500 rounded flex items-center justify-center`}></div>
                   <span className="text-[9px] text-gray-300">Password never expires</span>
                </div>
             </div>
           </div>

           {/* Success Message */}
           <div className={`bg-green-900/20 border border-green-500/30 p-2 rounded flex items-center gap-2 transition-opacity duration-500 ${step === 3 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-[10px] text-black font-bold">✓</div>
              <span className="text-[10px] text-green-400">Object created successfully on DC01</span>
           </div>
        </div>
      </div>

      {/* Ticket Status Badge */}
      <div className="absolute bottom-4 right-4 bg-yellow-500/10 border border-yellow-500/50 px-2 py-1 rounded text-[10px] text-yellow-500 font-mono animate-pulse">
        PENDING TICKETS: 3
      </div>
    </div>
  );
};

// COMPOSANT VISUEL PROJET 2 : MONITORING / INFRA
const MonitoringSim: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#050505] border border-gray-800 rounded-lg overflow-hidden flex flex-col font-mono relative shadow-[inset_0_0_30px_rgba(0,50,20,0.2)]">
      {/* Header Monitoring */}
      <div className="bg-[#0a0a0a] h-8 flex items-center justify-between px-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
           <span className="text-xs text-primary font-bold">NUTANIX PRISM :: DASHBOARD</span>
        </div>
        <span className="text-[10px] text-gray-500">UPTIME: 99.99%</span>
      </div>

      <div className="grid grid-cols-2 grid-rows-2 h-full p-2 gap-2">
         {/* CPU Graph */}
         <div className="bg-[#0f0f0f] border border-white/5 p-2 rounded relative overflow-hidden">
            <span className="text-[9px] text-gray-400 block mb-1">CLUSTER CPU LOAD</span>
            <div className="flex items-end h-16 gap-1 mt-2">
               {[40, 60, 45, 70, 55, 80, 65, 50, 45, 60, 75, 50].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-500/30 border-t border-blue-500 relative group" style={{ height: `${h}%` }}>
                     <div className="absolute top-0 left-0 w-full h-[1px] bg-blue-400 shadow-[0_0_5px_#3b82f6]"></div>
                  </div>
               ))}
            </div>
         </div>

         {/* Firewall Log */}
         <div className="bg-[#0f0f0f] border border-white/5 p-2 rounded overflow-hidden relative">
            <span className="text-[9px] text-gray-400 block mb-1 border-b border-white/5 pb-1">PALO ALTO :: TRAFFIC LOG</span>
            <div className="space-y-1 mt-1 opacity-70">
<<<<<<< HEAD
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/443 192.168.1.10 -&gt; WAN</div>
               <div className="text-[8px] text-red-500 truncate">DENY udp/53 10.0.0.5 -&gt; EXT_DNS</div>
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/80 192.168.1.12 -&gt; WAN</div>
               <div className="text-[8px] text-yellow-500 truncate animate-pulse">WARN tcp/22 45.32.11.2 -&gt; DMZ</div>
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/443 192.168.1.15 -&gt; WAN</div>
=======
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/443 192.168.1.10 -> WAN</div>
               <div className="text-[8px] text-red-500 truncate">DENY udp/53 10.0.0.5 -> EXT_DNS</div>
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/80 192.168.1.12 -> WAN</div>
               <div className="text-[8px] text-yellow-500 truncate animate-pulse">WARN tcp/22 45.32.11.2 -> DMZ</div>
               <div className="text-[8px] text-green-500 truncate">ALLOW tcp/443 192.168.1.15 -> WAN</div>
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
            </div>
            {/* Scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-4 w-full animate-scan pointer-events-none"></div>
         </div>

         {/* Health Status */}
         <div className="col-span-2 bg-[#0f0f0f] border border-white/5 p-2 rounded flex items-center justify-around">
            <div className="text-center">
               <div className="text-[9px] text-gray-500 mb-1">SOPHOS STATUS</div>
               <div className="w-12 h-12 rounded-full border-4 border-green-500/30 border-t-green-500 flex items-center justify-center rotate-45">
                  <span className="text-[10px] text-white -rotate-45 font-bold">SECURE</span>
               </div>
            </div>
            
            <div className="h-full w-[1px] bg-white/5"></div>

            <div className="flex-grow pl-4">
               <div className="text-[9px] text-gray-500 mb-2">INFRA NODES</div>
               <div className="flex gap-2">
                  <div className="h-2 flex-1 bg-green-500 rounded-sm shadow-[0_0_5px_#22c55e]"></div>
                  <div className="h-2 flex-1 bg-green-500 rounded-sm shadow-[0_0_5px_#22c55e]"></div>
                  <div className="h-2 flex-1 bg-green-500 rounded-sm shadow-[0_0_5px_#22c55e]"></div>
                  <div className="h-2 flex-1 bg-gray-700 rounded-sm"></div>
               </div>
               <div className="text-[9px] text-gray-400 mt-1 flex justify-between">
                  <span>NX-1065-G5</span>
                  <span className="text-green-400">BASTION: ONLINE</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-transparent border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            <span className="text-primary">02.</span> Missions & Ops
          </h2>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
            Dossiers techniques & Rapports d'intervention
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="group relative bg-[#080808] border border-white/10 rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-500 flex flex-col">
              
              {/* Header Card (Classification style) */}
              <div className="px-6 py-3 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-2">
                   <span className="text-xs font-mono text-primary font-bold">CASE_ID: 0{project.id}</span>
                   <span className={`text-[9px] px-2 py-0.5 rounded font-mono border ${project.category === 'PRATIQUE' ? 'border-blue-500/30 text-blue-400 bg-blue-500/5' : 'border-red-500/30 text-red-400 bg-red-500/5'}`}>
                      {project.category}
                   </span>
                </div>
                <div className="w-2 h-2 bg-gray-600 rounded-full group-hover:bg-primary group-hover:animate-pulse transition-colors"></div>
              </div>

              {/* Contenu Principal */}
              <div className="p-6 flex flex-col md:flex-row gap-6 h-full">
                
                {/* Visual Interface Component */}
                <div className="w-full md:w-1/2 h-48 md:h-auto min-h-[12rem] order-2 md:order-1 relative">
                   {project.id === 1 ? <ActiveDirectorySim /> : <MonitoringSim />}
                   
                   {/* Overlay de 'scan' au survol */}
                   <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 mix-blend-overlay"></div>
                </div>

                {/* Description Textuelle */}
                <div className="w-full md:w-1/2 order-1 md:order-2 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="h-0.5 w-10 bg-gray-700 mb-4 group-hover:w-20 group-hover:bg-primary transition-all duration-500"></div>
                    <p className="text-gray-400 text-sm font-mono leading-relaxed mb-4 text-justify">
                      {project.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {project.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                           <span className="text-primary mt-0.5">›</span> 
                           {detail}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono text-gray-500 border border-white/10 px-2 py-1 rounded bg-black/40">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;