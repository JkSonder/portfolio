import React, { useState, useEffect } from 'react';

// --- DEFINITION DES COMPETENCES (DATA) ---
const SKILL_DATA = {
  sys: [
    { name: "Windows Server & AD", icon: "win" },
    { name: "Services (DNS / DHCP)", icon: "dns" },
    { name: "Linux (Debian/Ubuntu)", icon: "linux" },
    { name: "Virtu (Proxmox, VMware, VirtualBox)", icon: "vm" },
    { name: "M365 / Google WS / Office", icon: "cloud" },
    { name: "PowerShell", icon: "shell" },
    { name: "GLPI", icon: "glpi" }
  ],
  net: [
    { name: "Cisco Switching & Routing", icon: "cisco" },
    { name: "LAN / WAN / VLAN", icon: "net" },
    { name: "Archi (Packet Tracer)", icon: "design" },
    { name: "Firewalling (Palo Alto)", icon: "firewall" },
    { name: "Wi-Fi & Radius", icon: "wifi" }
  ],
  sec: [
    { name: "PingCastle (Audit AD)", icon: "audit" },
    { name: "Wireshark (Analyse)", icon: "shark" },
    { name: "Hardening Système", icon: "shield" },
    { name: "Sensibilisation Phishing", icon: "fish" },
    { name: "Gestion de Crise", icon: "alert" }
  ],
  dev: [
    { name: "Python (Scripting)", icon: "py" },
    { name: "HTML / CSS / JS", icon: "web" },
    { name: "Git / GitHub", icon: "git" },
    { name: "SQL / MySQL", icon: "db" }
  ]
};

// --- WIDGETS INTERACTIFS ---

// 1. SYSTEME : Service Desk Interactif (Holia Style)
const ServiceDesk = () => {
  const [activeTicket, setActiveTicket] = useState<number>(402);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [ticketStates, setTicketStates] = useState({
     402: 'OPEN', // Printer
     405: 'OPEN', // AD
     901: 'OPEN'  // Phishing
  });

  const resolveTicket = (id: number) => {
    if (ticketStates[id as keyof typeof ticketStates] === 'RESOLVED') return;

    // Démarre l'animation de traitement
    setProcessingId(id);

    // Simule un délai de traitement
    setTimeout(() => {
       setTicketStates(prev => ({ ...prev, [id]: 'RESOLVED' }));
       setProcessingId(null);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#111] rounded border border-white/5 overflow-hidden font-sans">
      {/* Header Faux Logiciel */}
      <div className="bg-[#004e8c] px-3 py-1 border-b border-white/10 flex justify-between items-center text-white">
        <span className="text-[10px] font-bold tracking-wide">Holia Service Desk - V4.5</span>
        <div className="flex gap-1">
           <div className="w-2 h-2 rounded-full bg-white/20"></div>
           <div className="w-2 h-2 rounded-full bg-red-400"></div>
        </div>
      </div>

      <div className="flex flex-grow overflow-hidden">
        {/* Sidebar Tickets */}
        <div className="w-1/3 bg-[#e5e7eb] border-r border-gray-300 flex flex-col">
           <div className="p-1 bg-gray-200 border-b border-gray-300 text-[9px] font-bold text-gray-600 uppercase">
              File d'attente (3)
           </div>
           
           <button 
              onClick={() => setActiveTicket(901)}
              className={`p-2 text-left border-b border-gray-300 transition-colors ${activeTicket === 901 ? 'bg-red-50 border-l-4 border-l-red-600' : 'hover:bg-gray-50'}`}
           >
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] font-bold text-gray-800">#901</span>
                 <span className="text-[8px] px-1 bg-red-100 text-red-600 rounded font-bold">URGENT</span>
              </div>
              <div className="text-[9px] text-gray-700 font-bold truncate">Suspicion Phishing</div>
              <div className="text-[8px] text-gray-500">Direction Financière</div>
           </button>

           <button 
              onClick={() => setActiveTicket(405)}
              className={`p-2 text-left border-b border-gray-300 transition-colors ${activeTicket === 405 ? 'bg-blue-100 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'}`}
           >
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] font-bold text-gray-800">#405</span>
                 <span className="text-[8px] px-1 bg-yellow-100 text-yellow-700 rounded">MOYEN</span>
              </div>
              <div className="text-[9px] text-gray-700 font-bold truncate">Compte bloqué</div>
              <div className="text-[8px] text-gray-500">Comptabilité</div>
           </button>

           <button 
              onClick={() => setActiveTicket(402)}
              className={`p-2 text-left border-b border-gray-300 transition-colors ${activeTicket === 402 ? 'bg-blue-100 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'}`}
           >
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] font-bold text-gray-800">#402</span>
                 <span className="text-[8px] px-1 bg-gray-200 text-gray-600 rounded">BAS</span>
              </div>
              <div className="text-[9px] text-gray-700 font-bold truncate">Imprimante HS</div>
              <div className="text-[8px] text-gray-500">Accueil</div>
           </button>
        </div>

        {/* Zone Principale */}
        <div className="w-2/3 bg-gray-50 p-3 flex flex-col relative">
           
           {/* TICKET 901: PHISHING */}
           {activeTicket === 901 && (
             <div className="animate-tech-appear flex flex-col h-full relative">
                <div className="text-[10px] font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1 flex justify-between">
                   <span>SUJET: URGENT VIREMENT</span>
                   {ticketStates[901] === 'RESOLVED' && <span className="text-green-600">✓ TRAITÉ</span>}
                </div>
                
                {/* Contenu du mail ou Animation de suppression */}
                {processingId === 901 ? (
                   <div className="absolute inset-0 bg-red-900/10 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-2 overflow-hidden">
                        <div className="bg-red-600 h-2.5 rounded-full animate-load-bar"></div>
                      </div>
                      <div className="font-mono text-[9px] text-red-600 font-bold animate-pulse">
                         ENCRYPTING & MOVING TO QUARANTINE...
                      </div>
                   </div>
                ) : ticketStates[901] === 'RESOLVED' ? (
                   <div className="flex-grow flex flex-col items-center justify-center border border-dashed border-gray-300 rounded bg-gray-50">
                      <div className="text-4xl mb-2">🛡️</div>
                      <div className="text-[9px] font-bold text-gray-500">MENACE NEUTRALISÉE</div>
                      <div className="text-[8px] text-gray-400">Message déplacé vers coffre-fort virus</div>
                   </div>
                ) : (
                  <>
                    <div className="bg-white border border-gray-300 p-2 rounded shadow-sm mb-2">
                       <div className="border-b border-gray-100 pb-1 mb-1 text-[9px] text-gray-800">
                          <span className="font-bold text-gray-600">De:</span> directeur.finance@gmaiil.com <span className="text-red-500 font-bold">&lt; ALERT: EXTERNAL</span><br/>
                          <span className="font-bold text-gray-600">À:</span> comptable@entreprise.com
                       </div>
                       <div className="text-[9px] text-gray-800 italic p-1 bg-yellow-50">
                          "Merci de procéder au virement urgent de 4500€ sur ce RIB joint avant 12h..."
                       </div>
                    </div>

                    <div className="bg-black text-green-400 font-mono text-[8px] p-2 rounded mb-2 overflow-x-auto">
                       &gt; analyzing_headers...<br/>
                       DKIM: FAIL (domain gmaiil.com mismatch)<br/>
                       SPF: SOFTFAIL<br/>
                       IP: 192.168.X.X (Blacklisted)<br/>
                       <span className="text-red-500 font-bold">VERDICT: MALICIOUS</span>
                    </div>
                  </>
                )}

                <button 
                   onClick={() => resolveTicket(901)}
                   disabled={ticketStates[901] === 'RESOLVED' || processingId === 901}
                   className={`mt-auto w-full py-2 rounded text-[9px] font-bold transition-all shadow-sm flex items-center justify-center gap-2 ${
                      ticketStates[901] === 'RESOLVED'
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                      : 'bg-red-600 text-white hover:bg-red-700'
                   }`}
                >
                   {ticketStates[901] === 'RESOLVED' ? 'MAIL MIS EN QUARANTAINE' : processingId === 901 ? 'TRAITEMENT EN COURS...' : '⚠ SUPPRIMER & QUARANTAINE'}
                </button>
             </div>
           )}

           {/* TICKET 402: IMPRIMANTE */}
           {activeTicket === 402 && (
             <div className="animate-tech-appear flex flex-col h-full">
                <div className="text-[10px] font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1 flex justify-between">
                   <span>SUJET: IMPRIMANTE HORS LIGNE</span>
                   {ticketStates[402] === 'RESOLVED' && <span className="text-green-600">✓ RÉSOLU</span>}
                </div>
                
                <div className="bg-black rounded p-2 mb-2 relative overflow-hidden group flex-grow">
                   {processingId === 402 && (
                      <div className="absolute inset-0 bg-black/80 z-20 flex items-center justify-center">
                         <div className="text-blue-500 font-mono text-[9px] animate-pulse">RESTARTING SERVICE...</div>
                      </div>
                   )}
                   <div className="absolute top-0 left-0 bg-blue-600 text-white text-[8px] px-1 rounded-br">UltraVNC Viewer</div>
                   <div className="mt-4 text-[9px] font-mono text-gray-300 text-center h-full flex flex-col justify-center items-center">
                      {ticketStates[402] !== 'RESOLVED' ? (
                         <>
                            <div className="text-4xl mb-2">🖨️</div>
                            <span className="text-red-500 bg-red-900/20 px-2 py-1 rounded">SERVICE SPOOLER: STOPPED</span>
                         </>
                      ) : (
                         <>
                           <div className="text-4xl mb-2">📄</div>
                           <span className="text-green-500">PRINTING TEST PAGE... OK</span>
                         </>
                      )}
                   </div>
                </div>

                <button 
                   onClick={() => resolveTicket(402)}
                   disabled={ticketStates[402] === 'RESOLVED' || processingId === 402}
                   className={`w-full py-2 rounded text-[9px] font-bold transition-all shadow-sm ${
                      ticketStates[402] !== 'RESOLVED' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-green-600 text-white cursor-default'
                   }`}
                >
                   {ticketStates[402] !== 'RESOLVED' ? '▶ REDÉMARRER SPOULEUR' : '✓ TICKET CLOS'}
                </button>
             </div>
           )}

           {/* TICKET 405: AD LOCKOUT */}
           {activeTicket === 405 && (
             <div className="animate-tech-appear flex flex-col h-full">
                <div className="text-[10px] font-bold text-gray-800 mb-2 border-b border-gray-200 pb-1 flex justify-between">
                   <span>SUJET: COMPTE VERROUILLÉ (J.DOE)</span>
                   {ticketStates[405] === 'RESOLVED' && <span className="text-green-600">✓ RÉSOLU</span>}
                </div>

                <div className="bg-white border border-gray-300 p-2 rounded mb-2 h-24 overflow-y-auto relative">
                   {processingId === 405 && (
                      <div className="absolute inset-0 bg-white/80 z-20 flex items-center justify-center">
                         <div className="text-blue-600 font-mono text-[9px] animate-pulse">UPDATING OBJECT...</div>
                      </div>
                   )}
                   <div className="text-[9px] text-gray-600 font-mono mb-1">Active Directory Users & Computers</div>
                   <div className="flex items-center gap-2 text-[10px] p-2 bg-blue-50 rounded border border-blue-100">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">👤</div>
                      <div className="flex-grow">
                         <div className="font-bold text-gray-800">Jean DOE</div>
                         <div className="text-[8px] text-gray-500">Comptabilité</div>
                         <div className={`text-[8px] font-bold mt-1 ${ticketStates[405] !== 'RESOLVED' ? 'text-red-600' : 'text-green-600'}`}>
                            {ticketStates[405] !== 'RESOLVED' ? '⚠ ACCOUNT LOCKED' : '✓ ACTIVE'}
                         </div>
                      </div>
                   </div>
                </div>

                <button 
                   onClick={() => resolveTicket(405)}
                   disabled={ticketStates[405] === 'RESOLVED' || processingId === 405}
                   className={`mt-auto w-full py-2 rounded text-[9px] font-bold transition-all shadow-sm ${
                      ticketStates[405] !== 'RESOLVED' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-green-600 text-white cursor-default'
                   }`}
                >
                   {ticketStates[405] !== 'RESOLVED' ? '🔓 DÉVERROUILLER COMPTE' : '✓ COMPTE RÉACTIVÉ'}
                </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

// 2. RESEAU : Topology & Ping Animation (Conservé tel quel)
const NetworkMap = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#050505]">
       <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
       <div className="relative z-10 w-full max-w-[200px] flex flex-col gap-8">
          <div className="mx-auto w-10 h-10 border border-purple-500 rounded-full flex items-center justify-center bg-black shadow-[0_0_15px_rgba(168,85,247,0.4)] relative">
             <span className="text-[8px] text-purple-300">RTR</span>
             <div className="absolute top-10 left-1/2 w-0.5 h-8 bg-gradient-to-b from-purple-500 to-transparent overflow-hidden">
                <div className="w-full h-2 bg-white animate-[scan_1.5s_linear_infinite]"></div>
             </div>
          </div>
          <div className="mx-auto w-12 h-8 border border-blue-500 rounded flex items-center justify-center bg-black shadow-[0_0_15px_rgba(59,130,246,0.4)] relative">
             <span className="text-[8px] text-blue-300">SW-CORE</span>
             <div className="absolute left-12 top-1/2 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent overflow-hidden">
                <div className="h-full w-2 bg-white animate-[scan_1s_linear_infinite]"></div>
             </div>
          </div>
          <div className="flex justify-between w-full">
             <div className="w-8 h-8 border border-green-500 rounded flex items-center justify-center bg-black/50 text-[6px] text-green-300">SRV1</div>
             <div className="w-8 h-8 border border-green-500 rounded flex items-center justify-center bg-black/50 text-[6px] text-green-300">SRV2</div>
             <div className="w-8 h-8 border border-green-500 rounded flex items-center justify-center bg-black/50 text-[6px] text-green-300">SRV3</div>
          </div>
       </div>
    </div>
  );
};

// 3. SECURITE : Threat Radar (Conservé tel quel)
const SecurityRadar = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] relative overflow-hidden">
       <div className="w-32 h-32 rounded-full border border-red-900/50 relative flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border border-red-900/30"></div>
          <div className="w-16 h-16 rounded-full border border-red-900/20"></div>
          <div className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-gradient-to-r from-transparent to-red-500/20 origin-bottom-left animate-radar rounded-tr-full"></div>
          <div className="absolute top-6 right-8 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
          <div className="absolute bottom-10 left-6 w-1 h-1 bg-yellow-500 rounded-full animate-pulse animation-delay-500"></div>
       </div>
       <div className="mt-4 text-center">
          <div className="text-[10px] text-red-500 font-mono animate-pulse">THREAT_LEVEL: ELEVATED</div>
          <div className="text-[8px] text-gray-500 font-mono">Scanning ports 1-65535...</div>
       </div>
    </div>
  );
};

// 4. DEV : Editeur de Code Interactif (Amélioré)
const InteractiveCodeEditor = () => {
   const [activeFile, setActiveFile] = useState<'scan.py' | 'index.html' | 'firewall.sh'>('scan.py');

   const files = {
      'scan.py': {
         lang: 'python',
         content: [
            { n: 1, html: <><span className="text-purple-400">import</span> <span className="text-white">socket</span></> },
            { n: 2, html: <><span className="text-purple-400">import</span> <span className="text-white">sys</span></> },
            { n: 3, html: <></> },
            { n: 4, html: <><span className="text-gray-500"># Simple Port Scanner</span></> },
            { n: 5, html: <><span className="text-blue-400">def</span> <span className="text-yellow-300">scan</span>(<span className="text-orange-400">ip</span>):</> },
            { n: 6, html: <>&nbsp;&nbsp;<span className="text-purple-400">for</span> <span className="text-white">port</span> <span className="text-purple-400">in</span> <span className="text-blue-300">range</span>(<span className="text-orange-400">1</span>, <span className="text-orange-400">1024</span>):</> },
            { n: 7, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-white">sock</span> = <span className="text-white">socket.socket()</span></> },
            { n: 8, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> <span className="text-white">sock.connect_ex((ip, port))</span> == <span className="text-orange-400">0</span>:</> },
            { n: 9, html: <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-white">print(</span><span className="text-green-400">f"Port {`{port}`} OPEN"</span><span className="text-white">)</span></> },
            { n: 10, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-white">sock.close()</span></> },
         ]
      },
      'index.html': {
         lang: 'html',
         content: [
            { n: 1, html: <><span className="text-gray-500">&lt;!DOCTYPE html&gt;</span></> },
            { n: 2, html: <><span className="text-blue-400">&lt;html</span> <span className="text-orange-400">lang</span>=<span className="text-green-400">"fr"</span><span className="text-blue-400">&gt;</span></> },
            { n: 3, html: <>&nbsp;&nbsp;<span className="text-blue-400">&lt;head&gt;</span></> },
            { n: 4, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">&lt;title&gt;</span><span className="text-white">Mon Portfolio</span><span className="text-blue-400">&lt;/title&gt;</span></> },
            { n: 5, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">&lt;link</span> <span className="text-orange-400">rel</span>=<span className="text-green-400">"stylesheet"</span> <span className="text-orange-400">href</span>=<span className="text-green-400">"style.css"</span><span className="text-blue-400">/&gt;</span></> },
            { n: 6, html: <>&nbsp;&nbsp;<span className="text-blue-400">&lt;/head&gt;</span></> },
            { n: 7, html: <>&nbsp;&nbsp;<span className="text-blue-400">&lt;body&gt;</span></> },
            { n: 8, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">&lt;h1&gt;</span><span className="text-white">Bienvenue</span><span className="text-blue-400">&lt;/h1&gt;</span></> },
            { n: 9, html: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">&lt;p&gt;</span><span className="text-white">Site en construction...</span><span className="text-blue-400">&lt;/p&gt;</span></> },
            { n: 10, html: <>&nbsp;&nbsp;<span className="text-blue-400">&lt;/body&gt;</span></> },
            { n: 11, html: <><span className="text-blue-400">&lt;/html&gt;</span></> },
         ]
      },
      'firewall.sh': {
         lang: 'bash',
         content: [
            { n: 1, html: <><span className="text-gray-500">#!/bin/bash</span></> },
            { n: 2, html: <><span className="text-gray-500"># Configuration IPTables Simple</span></> },
            { n: 3, html: <><span className="text-white">iptables -F</span></> },
            { n: 4, html: <><span className="text-white">iptables -P INPUT DROP</span></> },
            { n: 5, html: <><span className="text-white">iptables -P FORWARD DROP</span></> },
            { n: 6, html: <></> },
            { n: 7, html: <><span className="text-gray-500"># Allow SSH</span></> },
            { n: 8, html: <><span className="text-white">iptables -A INPUT -p tcp --dport 22 -j ACCEPT</span></> },
            { n: 9, html: <><span className="text-gray-500"># Allow HTTP/HTTPS</span></> },
            { n: 10, html: <><span className="text-white">iptables -A INPUT -p tcp --dport 80 -j ACCEPT</span></> },
            { n: 11, html: <><span className="text-white">iptables -A INPUT -p tcp --dport 443 -j ACCEPT</span></> },
         ]
      }
   };

   return (
      <div className="w-full h-full bg-[#1e1e1e] flex flex-col font-mono text-[10px] rounded border border-white/5 overflow-hidden shadow-2xl">
         {/* Tabs */}
         <div className="flex bg-[#252526] overflow-x-auto no-scrollbar border-b border-black">
            {Object.keys(files).map((fileName) => (
               <button 
                  key={fileName}
                  onClick={() => setActiveFile(fileName as any)}
                  className={`px-4 py-2 flex items-center gap-2 border-r border-[#1e1e1e] min-w-fit transition-colors ${
                     activeFile === fileName 
                     ? 'bg-[#1e1e1e] text-white border-t-2 border-t-blue-500' 
                     : 'text-gray-500 hover:bg-[#2a2d2e] hover:text-gray-300'
                  }`}
               >
                  <span className={`${
                     fileName.endsWith('py') ? 'text-yellow-400' : 
                     fileName.endsWith('html') ? 'text-orange-500' : 'text-green-400'
                  }`}>
                     {fileName.endsWith('py') ? '🐍' : fileName.endsWith('html') ? '🌐' : '⚙️'}
                  </span>
                  {fileName}
               </button>
            ))}
         </div>

         {/* Editor Body */}
         <div className="flex-grow p-2 overflow-y-auto font-mono leading-relaxed bg-[#1e1e1e] text-gray-300">
            {files[activeFile].content.map((line, idx) => (
               <div key={idx} className="flex hover:bg-white/5">
                  <span className="text-gray-600 w-6 text-right mr-3 select-none opacity-50">{line.n}</span>
                  <div className="whitespace-pre">{line.html}</div>
               </div>
            ))}
            <div className="flex mt-1">
               <span className="text-gray-600 w-6 text-right mr-3 select-none opacity-50">~</span>
               <span className="w-1.5 h-3 bg-white animate-pulse block"></span>
            </div>
         </div>
         
         {/* Footer */}
         <div className="bg-[#007acc] text-white px-2 py-0.5 text-[8px] flex justify-between items-center select-none">
            <div className="flex gap-3">
               <span>master*</span>
               <span>0 errors</span>
            </div>
            <div className="flex gap-3">
               <span>Ln {files[activeFile].content.length + 1}, Col 1</span>
               <span>UTF-8</span>
               <span>{files[activeFile].lang.toUpperCase()}</span>
            </div>
         </div>
      </div>
   )
}


// --- COMPOSANT PRINCIPAL : SKILLS EXPLORER ---

type CategoryId = 'readme' | 'sys' | 'net' | 'sec' | 'dev';

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('readme');

  // Composant helper pour la liste des compétences
  const SkillListView = ({ items, color }: { items: typeof SKILL_DATA['sys'], color: string }) => (
    <div className="grid grid-cols-2 gap-2 content-start overflow-y-auto pr-1">
      {items.map((skill, idx) => (
        <div key={idx} className="flex items-center gap-2 bg-white/5 border border-white/5 p-2 rounded hover:border-white/20 hover:bg-white/10 transition-all group">
          <div className={`w-6 h-6 rounded flex items-center justify-center bg-black/40 text-[10px] group-hover:text-${color}-400`}>
             {/* Icônes dynamiques */}
             {skill.icon === 'win' ? '🪟' : 
              skill.icon === 'linux' ? '🐧' : 
              skill.icon === 'ad' ? '🔑' : 
              skill.icon === 'dns' ? '🌐' :
              skill.icon === 'vm' ? '📦' :
              skill.icon === 'cloud' ? '☁️' :
              skill.icon === 'shell' ? '💻' :
              skill.icon === 'glpi' ? '🎫' :
              skill.icon === 'cisco' ? '📡' : 
              skill.icon === 'net' ? '🔌' :
              skill.icon === 'design' ? '📐' :
              skill.icon === 'shield' ? '🛡️' : '</>'}
          </div>
          <span className="text-[10px] text-gray-300 font-mono">{skill.name}</span>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeCategory) {
      case 'sys':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full animate-tech-appear">
             {/* Left: Interactive/Visual */}
             <div className="border border-white/10 rounded-lg overflow-hidden flex flex-col bg-[#0c0c0c]">
                <div className="bg-white/5 px-2 py-1 text-[10px] text-gray-400 font-mono border-b border-white/10">remote_desktop_connection.exe</div>
                <div className="flex-grow relative">
                   <ServiceDesk />
                </div>
             </div>
             {/* Right: Skills List */}
             <div className="flex flex-col">
                <div className="mb-2 text-[10px] font-mono text-yellow-500 uppercase tracking-wider">Compétences Système</div>
                <SkillListView items={SKILL_DATA.sys} color="yellow" />
             </div>
          </div>
        );
      case 'net':
        return (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full animate-tech-appear">
              {/* Left: Interactive */}
              <div className="border border-white/10 rounded-lg overflow-hidden flex flex-col bg-[#0c0c0c]">
                 <div className="bg-white/5 px-2 py-1 text-[10px] text-gray-400 font-mono border-b border-white/10">packet_tracer_viewer.exe</div>
                 <div className="flex-grow">
                    <NetworkMap />
                 </div>
              </div>
              {/* Right: Skills List */}
              <div className="flex flex-col">
                <div className="mb-2 text-[10px] font-mono text-purple-500 uppercase tracking-wider">Compétences Réseau</div>
                <SkillListView items={SKILL_DATA.net} color="purple" />
              </div>
           </div>
        );
      case 'sec':
         return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full animate-tech-appear">
               {/* Left: Interactive */}
               <div className="border border-white/10 rounded-lg overflow-hidden flex flex-col bg-[#0c0c0c]">
                  <div className="bg-white/5 px-2 py-1 text-[10px] text-gray-400 font-mono border-b border-white/10 flex justify-between items-center">
                     <span>IDS_MONITOR</span>
                     <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                  </div>
                  <div className="flex-grow">
                     <SecurityRadar />
                  </div>
               </div>
               {/* Right: Skills List */}
               <div className="flex flex-col">
                <div className="mb-2 text-[10px] font-mono text-red-500 uppercase tracking-wider">Outils Sécurité</div>
                <SkillListView items={SKILL_DATA.sec} color="red" />
              </div>
            </div>
         );
      case 'dev':
         return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full animate-tech-appear">
               {/* Left: Interactive */}
               <div className="border border-white/10 rounded-lg overflow-hidden flex flex-col bg-[#0c0c0c]">
                  <div className="bg-white/5 px-2 py-1 text-[10px] text-gray-400 font-mono border-b border-white/10">vscode_remote</div>
                  <div className="flex-grow">
                     <InteractiveCodeEditor />
                  </div>
               </div>
               {/* Right: Skills List */}
               <div className="flex flex-col">
                <div className="mb-2 text-[10px] font-mono text-green-500 uppercase tracking-wider">Dev & Automation</div>
                <SkillListView items={SKILL_DATA.dev} color="green" />
              </div>
            </div>
         );
      default: // README
        return (
          <div className="h-full p-6 md:p-8 overflow-y-auto animate-tech-appear">
             <h3 className="text-2xl font-bold text-white mb-2">README.md</h3>
             <div className="h-[1px] w-full bg-white/10 mb-6"></div>
             
             <div className="space-y-6 text-gray-300 text-sm font-sans leading-relaxed">
                <p>
                   Bienvenue dans l'interface <span className="text-primary font-mono">SISR_EXPLORER v2.0</span>.
                   <br/>
                   Ce module interactif permet de naviguer dans mes domaines d'expertise technique.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-white/5 p-4 rounded border border-white/5">
                      <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                         <span className="text-yellow-500">📂</span> Systèmes
                      </h4>
                      <p className="text-xs text-gray-400">Administration Windows Server, Active Directory, Virtualisation (Proxmox, VMware, VirtualBox), GLPI et Linux.</p>
                   </div>
                   <div className="bg-white/5 p-4 rounded border border-white/5">
                      <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                         <span className="text-purple-500">📂</span> Réseaux
                      </h4>
                      <p className="text-xs text-gray-400">Architecture LAN/WAN, VLANs, Routage (Cisco), Firewalling et supervision.</p>
                   </div>
                   <div className="bg-white/5 p-4 rounded border border-white/5">
                      <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                         <span className="text-red-500">📂</span> Cybersécurité
                      </h4>
                      <p className="text-xs text-gray-400">Hardening, Analyse de vulnérabilités (PingCastle), Veille et bonnes pratiques.</p>
                   </div>
                   <div className="bg-white/5 p-4 rounded border border-white/5">
                      <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                         <span className="text-green-500">📂</span> Développement
                      </h4>
                      <p className="text-xs text-gray-400">Scripting d'automatisation (Python/Bash), Web et gestion de version (Git).</p>
                   </div>
                </div>

                <div className="bg-blue-900/10 border-l-2 border-blue-500 p-4 rounded-r mt-4">
                   <p className="text-xs text-blue-200 italic">
                      "Cliquez sur les dossiers dans la barre latérale pour voir les détails et les simulations associées."
                   </p>
                </div>
             </div>
          </div>
        );
    }
  };

  return (
    <section id="skills" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            <span className="text-primary">01.</span> Compétences
          </h2>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
            Explorateur Technique
          </p>
        </div>

        {/* IDE CONTAINER */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px] md:h-[500px]">
           
           {/* SIDEBAR (FILE EXPLORER) */}
           <div className="w-full md:w-64 bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-white/5 flex flex-col">
              <div className="p-3 text-[10px] text-gray-500 font-mono uppercase tracking-wider border-b border-white/5 bg-[#111]">
                 EXPLORER
              </div>
              
              <div className="p-2 space-y-1 overflow-y-auto flex-grow">
                 {/* Root Folder */}
                 <div className="pl-2">
                    <div className="text-gray-400 text-xs font-mono mb-1 flex items-center gap-1">
                       <span className="text-gray-600">▼</span> 
                       <span className="font-bold">PORTFOLIO-SISR</span>
                    </div>
                    
                    {/* Categories */}
                    <div className="pl-3 space-y-0.5">
                       
                       <button 
                          onClick={() => setActiveCategory('readme')}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded text-xs font-mono transition-colors ${activeCategory === 'readme' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                       >
                          <span className="text-blue-400">ℹ</span> README.md
                       </button>

                       <button 
                          onClick={() => setActiveCategory('sys')}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded text-xs font-mono transition-colors ${activeCategory === 'sys' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                       >
                          <span className="text-yellow-500">📂</span> 01_SYSTEMS
                       </button>

                       <button 
                          onClick={() => setActiveCategory('net')}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded text-xs font-mono transition-colors ${activeCategory === 'net' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                       >
                          <span className="text-purple-500">📂</span> 02_NETWORK
                       </button>

                       <button 
                          onClick={() => setActiveCategory('sec')}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded text-xs font-mono transition-colors ${activeCategory === 'sec' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                       >
                          <span className="text-red-500">📂</span> 03_SECURITY
                       </button>

                       <button 
                          onClick={() => setActiveCategory('dev')}
                          className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded text-xs font-mono transition-colors ${activeCategory === 'dev' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                       >
                          <span className="text-green-500">📂</span> 04_DEV
                       </button>

                    </div>
                 </div>
              </div>
              
              {/* Footer Sidebar */}
              <div className="p-3 border-t border-white/5 bg-[#111]">
                 <div className="text-[9px] text-gray-600 font-mono">
                    GIT: master*<br/>
                    Build: Passing
                 </div>
              </div>
           </div>

           {/* MAIN CONTENT AREA */}
           <div className="flex-grow bg-[#0f0f0f] flex flex-col min-w-0">
              {/* Tab Bar */}
              <div className="h-9 bg-[#0a0a0a] flex items-center border-b border-white/5 overflow-x-auto no-scrollbar">
                 <div className="px-4 py-2 bg-[#0f0f0f] border-r border-white/5 text-xs text-gray-300 font-mono flex items-center gap-2 min-w-fit">
                    <span className={`w-2 h-2 rounded-full ${
                       activeCategory === 'sys' ? 'bg-yellow-500' : 
                       activeCategory === 'net' ? 'bg-purple-500' :
                       activeCategory === 'sec' ? 'bg-red-500' :
                       activeCategory === 'dev' ? 'bg-green-500' : 'bg-blue-400'
                    }`}></span>
                    {activeCategory === 'readme' ? 'README.md' : 
                     activeCategory === 'sys' ? 'holia_service_desk.exe' :
                     activeCategory === 'net' ? 'topology_view.xml' :
                     activeCategory === 'sec' ? 'ids_monitor.exe' : 'vscode_remote'}
                 </div>
              </div>

              {/* Breadcrumbs */}
              <div className="px-4 py-1 bg-[#0f0f0f] border-b border-white/5 text-[10px] text-gray-500 font-mono flex items-center gap-1">
                 home <span className="text-gray-700">/</span> jemuel <span className="text-gray-700">/</span> portfolio <span className="text-gray-700">/</span> {activeCategory}
              </div>

              {/* Dynamic Content */}
              <div className="flex-grow p-4 overflow-hidden relative">
                 {renderContent()}
              </div>
           </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;