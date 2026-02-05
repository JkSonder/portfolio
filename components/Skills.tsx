import React, { useState, useEffect } from 'react';

// --- MODULE 1 : SYSTÈMES (Terminal) ---
const SystemTerminal = () => {
  const [lines, setLines] = useState<string[]>([
    "root@sisr:~# system_check --all",
  ]);

  useEffect(() => {
    const sequence = [
      { text: "> Kernel: Linux 5.10 (Debian) [OK]", delay: 800 },
      { text: "> OS: Windows 10 / Server 2019 [OK]", delay: 1600 },
      { text: "> Client: Mac OS Integration [DETECTED]", delay: 2400 },
      { text: "> Service: DNS (Bind9) [RUNNING]", delay: 3200 },
      { text: "> Service: DHCP (ISC) [ACTIVE]", delay: 4000 },
      { text: "root@sisr:~# _", delay: 5000 },
    ];

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    sequence.forEach(({ text, delay }) => {
      const timeout = setTimeout(() => {
        setLines(prev => {
          const newLines = [...prev, text];
          return newLines.slice(-6);
        });
      }, delay);
      timeouts.push(timeout);
    });

    const resetTimeout = setTimeout(() => {
      setLines(["root@sisr:~# system_check --all"]);
    }, 8000);
    timeouts.push(resetTimeout);

    return () => timeouts.forEach(clearTimeout);
  }, [lines.length === 1]);

  return (
    <div className="bg-[#0c0c0c] border border-white/10 rounded-xl overflow-hidden h-full min-h-[220px] flex flex-col group hover:border-green-500/30 transition-colors shadow-lg">
      <div className="bg-[#1a1a1a] px-3 py-2 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
           <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
        </div>
        <span className="text-[10px] font-mono text-gray-500">root@sysadmin</span>
      </div>
      <div className="p-4 font-mono text-xs text-gray-300 flex-grow relative">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
         {lines.map((line, i) => (
           <div key={i} className={`${line.includes('root') ? 'text-primary' : 'text-gray-400'} mb-1`}>
             {line}
           </div>
         ))}
      </div>
      
      {/* Footer Skills */}
      <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-green-300 border border-green-500/30 px-1.5 py-0.5 rounded bg-green-500/10 font-mono">Linux (Debian)</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">Windows 10/Server</span>
         <span className="text-[9px] text-gray-300 border border-gray-500/30 px-1.5 py-0.5 rounded bg-gray-500/10 font-mono">MacOS</span>
         <span className="text-[9px] text-yellow-300 border border-yellow-500/30 px-1.5 py-0.5 rounded bg-yellow-500/10 font-mono">DNS/DHCP</span>
      </div>
    </div>
  );
};

// --- MODULE 2 : SERVICE DESK & ADMIN ---
const ServiceDesk = () => {
  const [activeView, setActiveView] = useState<'VNC' | 'AD' | 'PHISHING'>('VNC');
  
  // States for Interactions
  const [printerStatus, setPrinterStatus] = useState<'DISCONNECTED' | 'CONNECTING' | 'CONNECTED'>('DISCONNECTED');
  const [adStatus, setAdStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS'>('IDLE');
  const [phishingStatus, setPhishingStatus] = useState<'IDLE' | 'SCANNING' | 'SECURED'>('IDLE');

  // Logic Printer
  const handleConnectPrinter = () => {
    if (printerStatus === 'CONNECTED') return;
    setPrinterStatus('CONNECTING');
    setTimeout(() => {
      setPrinterStatus('CONNECTED');
    }, 2000);
  };

  // Logic AD
  const handleAdApply = () => {
    if (adStatus === 'SUCCESS') return;
    setAdStatus('LOADING');
    setTimeout(() => {
      setAdStatus('SUCCESS');
    }, 2000);
  };

  // Logic Phishing
  const handlePhishingAction = () => {
    if (phishingStatus === 'SECURED') return;
    setPhishingStatus('SCANNING');
    setTimeout(() => {
      setPhishingStatus('SECURED');
    }, 2500);
  };

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden h-full min-h-[280px] flex flex-col group hover:border-blue-400/30 transition-colors shadow-lg relative">
       {/* Header style "App SaaS" */}
       <div className="bg-[#1a1a1a] px-3 py-2 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
           <div className="w-4 h-4 bg-blue-600 rounded flex items-center justify-center text-[8px] font-bold text-white">H</div>
           <span className="text-[10px] font-mono text-gray-300">HOLIA :: Service Desk</span>
        </div>
        <span className="text-[9px] font-mono text-green-400 bg-green-900/20 px-1.5 py-0.5 rounded">ONLINE</span>
      </div>

      <div className="p-4 flex gap-4 h-full">
         {/* Sidebar Tickets (Clickable) */}
         <div className="w-1/3 border-r border-white/5 pr-2 space-y-2">
            <div className="text-[9px] text-gray-500 font-mono mb-2 uppercase">Tickets Récents</div>
            
            {/* TICKET 1 : IMPRIMANTE */}
            <button 
              onClick={() => setActiveView('VNC')}
              className={`w-full text-left p-2 rounded border transition-all ${activeView === 'VNC' ? 'bg-blue-900/20 border-blue-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
            >
               <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[9px] text-white font-bold mb-1">#402 - Imprimante</div>
                    <div className="text-[8px] text-gray-500">Problème connexion</div>
                  </div>
                  {printerStatus === 'CONNECTED' && (
                    <span className="text-[7px] font-mono bg-green-500/20 text-green-400 border border-green-500/50 px-1.5 py-0.5 rounded animate-tech-appear">TRAITÉ</span>
                  )}
               </div>
            </button>

            {/* TICKET 2 : AD */}
            <button 
              onClick={() => setActiveView('AD')}
              className={`w-full text-left p-2 rounded border transition-all ${activeView === 'AD' ? 'bg-blue-900/20 border-blue-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
            >
               <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[9px] text-white font-bold mb-1">#405 - Nouvel arrivant</div>
                    <div className="text-[8px] text-gray-500">Création compte AD</div>
                  </div>
                  {adStatus === 'SUCCESS' && (
                    <span className="text-[7px] font-mono bg-green-500/20 text-green-400 border border-green-500/50 px-1.5 py-0.5 rounded animate-tech-appear">TRAITÉ</span>
                  )}
               </div>
            </button>

            {/* TICKET 3 : PHISHING */}
            <button 
              onClick={() => setActiveView('PHISHING')}
              className={`w-full text-left p-2 rounded border transition-all ${activeView === 'PHISHING' ? 'bg-red-900/20 border-red-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
            >
               <div className="flex justify-between items-start">
                 <div>
                    <div className="text-[9px] text-white font-bold mb-1 flex items-center gap-1">
                      {phishingStatus !== 'SECURED' && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                      #901 - Suspicion
                    </div>
                    <div className="text-[8px] text-gray-500">Email Phishing ?</div>
                 </div>
                 {phishingStatus === 'SECURED' && (
                    <span className="text-[7px] font-mono bg-green-500/20 text-green-400 border border-green-500/50 px-1.5 py-0.5 rounded animate-tech-appear">TRAITÉ</span>
                  )}
               </div>
            </button>
         </div>

         {/* Main View (Dynamic) */}
         <div className="flex-grow relative bg-black/50 rounded border border-white/5 p-2 overflow-hidden">
            
            {/* VNC VIEW (Interactive) */}
            {activeView === 'VNC' && (
              <div className="absolute inset-0 flex flex-col">
                {/* VNC Header Bar */}
                <div className="bg-blue-600 h-5 w-full flex items-center justify-between px-2">
                   <span className="text-[8px] text-white font-bold">UltraVNC Viewer - PC-COMPTA-04</span>
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-sm"></div>
                   </div>
                </div>

                {/* Remote Desktop Content */}
                <div className="flex-grow bg-[#008080] relative p-4 flex items-center justify-center">
                   
                   {/* Windows "Devices" Window */}
                   <div className="bg-white text-black w-48 rounded shadow-xl overflow-hidden animate-tech-appear">
                      <div className="bg-white border-b border-gray-300 p-2 flex justify-between items-center">
                         <span className="text-[9px] font-bold">Périphériques</span>
                         <span className="text-gray-400 text-[8px]">✖</span>
                      </div>
                      <div className="p-3">
                         <div className="flex items-center gap-2 mb-3">
                            <div className={`w-8 h-8 rounded border flex items-center justify-center ${printerStatus === 'CONNECTED' ? 'bg-green-100 border-green-500' : 'bg-gray-100 border-gray-300'}`}>
                               <svg className={`w-5 h-5 ${printerStatus === 'CONNECTED' ? 'text-green-600' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                            </div>
                            <div>
                               <div className="text-[9px] font-bold">HP LaserJet Pro</div>
                               <div className={`text-[7px] ${printerStatus === 'CONNECTED' ? 'text-green-600 font-bold' : 'text-gray-500'}`}>
                                 {printerStatus === 'DISCONNECTED' && 'Non connectée'}
                                 {printerStatus === 'CONNECTING' && 'Connexion...'}
                                 {printerStatus === 'CONNECTED' && 'Prête'}
                               </div>
                            </div>
                         </div>

                         {printerStatus === 'DISCONNECTED' && (
                           <button 
                              onClick={handleConnectPrinter}
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[9px] py-1 rounded shadow transition-colors"
                           >
                              Connecter
                           </button>
                         )}

                         {printerStatus === 'CONNECTING' && (
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-600 animate-load-bar"></div>
                           </div>
                         )}

                         {printerStatus === 'CONNECTED' && (
                           <div className="w-full bg-green-100 border border-green-200 text-green-700 text-[8px] py-1 rounded text-center font-bold">
                              Configuration OK
                           </div>
                         )}
                      </div>
                   </div>

                </div>
              </div>
            )}

            {/* AD VIEW (Functional) */}
            {activeView === 'AD' && (
               <div className="absolute inset-0 p-2">
                  <div className="bg-gray-200 w-full h-full rounded text-black font-sans p-2 shadow-inner flex flex-col justify-between">
                     <div>
                        <div className="border-b border-gray-400 pb-1 mb-2 text-[10px] font-bold flex justify-between">
                           <span>Active Directory Users</span>
                           <span>✖</span>
                        </div>
                        <div className="space-y-1">
                           <div className="flex gap-1 text-[8px] bg-white border border-gray-300 p-1 items-center"><span className="font-bold w-10">Login:</span> j.doe</div>
                           <div className="flex gap-1 text-[8px] bg-white border border-gray-300 p-1 items-center"><span className="font-bold w-10">Group:</span> G_Compta</div>
                           <div className="flex gap-1 text-[8px] bg-white border border-gray-300 p-1 items-center"><span className="font-bold w-10">Script:</span> logon.bat</div>
                        </div>
                     </div>
                     
                     <div className="mt-2 text-center">
                        {adStatus === 'IDLE' && (
                           <button 
                              onClick={handleAdApply}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-[8px] shadow transition-colors w-full"
                           >
                              Appliquer
                           </button>
                        )}
                        
                        {adStatus === 'LOADING' && (
                           <div className="flex items-center justify-center gap-1 bg-gray-300 px-3 py-1 rounded text-[8px] w-full border border-gray-400">
                              <div className="w-2 h-2 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                              <span>Création...</span>
                           </div>
                        )}

                        {adStatus === 'SUCCESS' && (
                           <div className="bg-green-600 text-white px-3 py-1 rounded text-[8px] shadow w-full flex items-center justify-center gap-1 animate-tech-appear">
                              <span>✓ Compte créé</span>
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            )}

            {/* PHISHING VIEW (New Interaction) */}
            {activeView === 'PHISHING' && (
              <div className="absolute inset-0 bg-[#1e1e1e] flex flex-col text-white font-sans">
                 {/* Email Header */}
                 <div className="bg-[#333] p-2 border-b border-black">
                    <div className="text-[10px] text-gray-400">De: <span className="text-white">hr-update@fake-corp.xyz</span></div>
                    <div className="text-[10px] text-gray-400">Objet: <span className="text-red-400 font-bold">URGENT: Validation Salaire</span></div>
                 </div>
                 
                 {/* Email Body */}
                 <div className="flex-grow p-2 bg-white text-black text-[9px] font-serif leading-relaxed">
                    <p className="mb-2">Bonjour,</p>
                    <p className="mb-2">Votre fiche de paie nécessite une validation immédiate. Cliquez ci-dessous sinon votre virement sera bloqué.</p>
                    <p className="text-blue-600 underline cursor-pointer hover:text-red-600">http://login-portal-secure.xyz/auth</p>
                 </div>

                 {/* Security Controls */}
                 <div className="bg-[#222] p-2 border-t border-gray-700">
                    {phishingStatus === 'IDLE' && (
                       <div className="flex gap-2">
                          <button className="flex-1 bg-gray-600 hover:bg-gray-500 py-1 rounded text-[8px] text-gray-200">Ignorer</button>
                          <button 
                             onClick={handlePhishingAction}
                             className="flex-1 bg-red-600 hover:bg-red-700 py-1 rounded text-[8px] font-bold text-white animate-pulse"
                          >
                             Mettre en Quarantaine
                          </button>
                       </div>
                    )}

                    {phishingStatus === 'SCANNING' && (
                       <div className="text-center">
                          <div className="text-[8px] text-red-400 font-mono mb-1">SCANNING HEADERS...</div>
                          <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
                             <div className="h-full bg-red-500 animate-load-bar"></div>
                          </div>
                       </div>
                    )}

                    {phishingStatus === 'SECURED' && (
                       <div className="bg-green-900/50 border border-green-500/30 text-green-400 p-2 rounded text-[8px] text-center font-bold animate-tech-appear">
                          MENACE NEUTRALISÉE
                       </div>
                    )}
                 </div>
              </div>
            )}
         </div>
      </div>
       {/* Footer Skills */}
      <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">Support N1</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">UltraVNC</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">AssetPlus</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">Phishing Awareness</span>
      </div>
    </div>
  );
};

// --- MODULE 3 : SECOPS & MONITORING ---
const SecOpsMonitor = () => {
  return (
    <div className="bg-[#050505] border border-white/10 rounded-xl overflow-hidden h-full min-h-[280px] flex flex-col group hover:border-red-500/30 transition-colors shadow-lg">
      <div className="bg-[#111] px-3 py-2 flex items-center justify-between border-b border-white/5">
        <span className="text-[10px] font-mono text-red-400 flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          SOC :: SECURITY & OBSERVABILITY
        </span>
        <span className="text-[9px] font-mono text-gray-500">ZABBIX / GRAFANA</span>
      </div>

      <div className="p-4 grid grid-cols-2 gap-3 flex-grow font-mono">
         
         {/* PingCastle Widget */}
         <div className="col-span-1 bg-[#0f0f0f] border border-white/5 p-2 rounded flex flex-col items-center justify-center relative overflow-hidden">
            <span className="text-[8px] text-gray-500 uppercase z-10">PingCastle Score</span>
            <div className="text-2xl font-bold text-orange-400 z-10 mt-1">78/100</div>
            <div className="text-[7px] text-gray-600 z-10">AD Security Audit</div>
            {/* Background Chart Effect */}
            <div className="absolute bottom-0 left-0 w-full h-8 flex items-end gap-0.5 opacity-20">
               {[20, 40, 60, 50, 70, 45, 80, 78].map((h, i) => (
                  <div key={i} className="flex-1 bg-orange-500" style={{height: `${h}%`}}></div>
               ))}
            </div>
         </div>

         {/* Bastion Status */}
         <div className="col-span-1 bg-[#0f0f0f] border border-white/5 p-2 rounded flex flex-col">
             <div className="flex justify-between items-center mb-2">
               <span className="text-[8px] text-gray-500 uppercase">BASTION SSH</span>
               <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
             </div>
             <div className="flex-grow text-[7px] text-green-300 font-mono leading-tight overflow-hidden">
                user@bastion:~$ last<br/>
<<<<<<< HEAD
                &gt; admin pts/0 10.0.0.1<br/>
                &gt; root pts/1 192.168.1.5<br/>
=======
                > admin pts/0 10.0.0.1<br/>
                > root pts/1 192.168.1.5<br/>
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
                <span className="animate-pulse">_</span>
             </div>
         </div>

         {/* Logs Scroller */}
         <div className="col-span-2 bg-black border border-white/5 rounded p-2 overflow-hidden relative">
            <div className="text-[8px] text-gray-500 uppercase mb-1 flex justify-between border-b border-white/5 pb-1">
               <span>PALO ALTO FIREWALL LOGS</span>
               <span className="text-blue-500">SOPHOS AGENT</span>
            </div>
            <div className="space-y-1 opacity-80">
               <div className="flex justify-between text-[8px] text-red-400">
                  <span>DENY</span> <span>192.168.1.100:445</span> <span>SMB_TRAFFIC</span>
               </div>
               <div className="flex justify-between text-[8px] text-green-400">
                  <span>ALLOW</span> <span>10.0.20.5:443</span> <span>SSL_HANDSHAKE</span>
               </div>
               <div className="flex justify-between text-[8px] text-yellow-400">
                  <span>WARN</span> <span>192.168.1.50</span> <span>PORT_SCAN</span>
               </div>
            </div>
         </div>
      </div>

       {/* Footer Skills */}
       <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded bg-red-500/10 font-mono">Palo Alto</span>
         <span className="text-[9px] text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded bg-red-500/10 font-mono">Sophos</span>
         <span className="text-[9px] text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded bg-red-500/10 font-mono">Bastion</span>
         <span className="text-[9px] text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded bg-red-500/10 font-mono">Zabbix</span>
         <span className="text-[9px] text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded bg-red-500/10 font-mono">PingCastle</span>
      </div>
    </div>
  );
};

// --- MODULE 3B : PENTEST / ROOT-ME (New Component) ---
const PentestConsole = () => {
  const [logs, setLogs] = useState<any[]>([]);
  
  useEffect(() => {
    const sequence = [
      { text: "root@kali:~/ctf# ./root-me_pwn.py --target 10.10.15.5", color: "text-white" },
      { text: "[*] Initiating connection to CTF-Box-01...", color: "text-gray-400", delay: 500 },
      { text: "[+] Port 80 (HTTP) - OPEN", color: "text-green-400", delay: 1200 },
      { text: "[+] Port 22 (SSH) - OPEN", color: "text-green-400", delay: 1400 },
      { text: "[*] Analyzing HTTP headers...", color: "text-yellow-400", delay: 2200 },
      { text: "[!] VULNERABILITY FOUND: CVE-2023-XXXX", color: "text-red-400", delay: 3000 },
      { text: "[+] Uploading payload... [################]", color: "text-blue-400", delay: 4000 },
      { text: "[+] Reverse Shell Established.", color: "text-green-400 font-bold", delay: 5000 },
      { text: "root@ctf-box:~# cat /root/flag.txt", color: "text-white", delay: 6000 },
      { text: ">> RM{S1SR_H4CK3R_PR0_2025}", color: "text-primary font-bold bg-primary/10 px-1", delay: 6800 },
    ];

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    // Loop animation
    const runAnimation = () => {
       setLogs([]);
       let cumulativeDelay = 0;
       
       sequence.forEach((item, index) => {
          const delay = item.delay || 0;
          const t = setTimeout(() => {
             setLogs(prev => [...prev, item]);
          }, delay);
          timeouts.push(t);
          cumulativeDelay = Math.max(cumulativeDelay, delay);
       });

       const restart = setTimeout(() => {
          runAnimation();
       }, cumulativeDelay + 4000);
       timeouts.push(restart);
    };

    runAnimation();

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="bg-[#050505] border border-white/10 rounded-xl overflow-hidden h-full min-h-[220px] flex flex-col group hover:border-primary/50 transition-colors shadow-lg">
       <div className="bg-[#1a1a1a] px-3 py-2 flex items-center justify-between border-b border-white/5">
        <span className="text-[10px] font-mono text-primary flex items-center gap-2">
          <span className="text-white font-bold">ROOT-ME</span> // CHALLENGES
        </span>
        <span className="text-[9px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-gray-300">RANK: TOP 5%</span>
      </div>

      <div className="p-4 font-mono text-[9px] flex-grow relative overflow-hidden flex flex-col justify-end">
         {logs.map((log, i) => (
            <div key={i} className={`${log.color} mb-1 break-all`}>{log.text}</div>
         ))}
         <div className="w-2 h-4 bg-primary animate-pulse inline-block mt-1"></div>
         
         {/* Matrix rain effect subtle overlay */}
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 pointer-events-none"></div>
      </div>

      {/* Footer Skills */}
      <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-primary border border-primary/30 px-1.5 py-0.5 rounded bg-primary/10 font-mono">CTF</span>
         <span className="text-[9px] text-primary border border-primary/30 px-1.5 py-0.5 rounded bg-primary/10 font-mono">BurpSuite</span>
         <span className="text-[9px] text-primary border border-primary/30 px-1.5 py-0.5 rounded bg-primary/10 font-mono">Metasploit</span>
         <span className="text-[9px] text-primary border border-primary/30 px-1.5 py-0.5 rounded bg-primary/10 font-mono">Nmap</span>
      </div>
    </div>
  );
};

// --- MODULE 4 : VIRTUALISATION (Refonte Visuelle "Dashboard Ressources") ---
const VirtuRack = () => {
  return (
    <div className="bg-[#101010] border border-white/10 rounded-xl overflow-hidden h-full min-h-[220px] flex flex-col group hover:border-orange-500/30 transition-colors shadow-lg">
      <div className="bg-[#1a1a1a] px-3 py-2 flex items-center justify-between border-b border-white/5">
        <span className="text-[10px] font-mono text-orange-400 flex items-center gap-2">
           <span className="w-2 h-2 bg-orange-500 rounded-sm animate-spin"></span>
           HCI CLUSTER
        </span>
        <span className="text-[9px] font-mono text-gray-600">STATUS: HEALTHY</span>
      </div>

      <div className="p-4 space-y-3 flex-grow font-mono">
        
        {/* Nutanix Node - Resource Usage View */}
        <div className="bg-white/5 p-2 rounded border border-white/5">
           <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-white font-bold">NUTANIX-AHV</span>
              <span className="text-[8px] bg-green-900/40 text-green-400 px-1 rounded">MASTER</span>
           </div>
           <div className="flex gap-2 text-[8px] text-gray-400 items-center">
              <span>CPU</span>
              <div className="flex-grow h-1 bg-gray-700 rounded-full overflow-hidden">
                 <div className="bg-orange-500 h-full w-[65%] animate-pulse"></div>
              </div>
              <span>65%</span>
           </div>
            <div className="flex gap-2 text-[8px] text-gray-400 items-center mt-1">
              <span>RAM</span>
              <div className="flex-grow h-1 bg-gray-700 rounded-full overflow-hidden">
                 <div className="bg-blue-500 h-full w-[40%]"></div>
              </div>
              <span>40%</span>
           </div>
        </div>

        {/* Proxmox Node - Resource Usage View */}
        <div className="bg-white/5 p-2 rounded border border-white/5">
           <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-white font-bold">PROXMOX-VE</span>
              <span className="text-[8px] bg-blue-900/40 text-blue-400 px-1 rounded">NODE-01</span>
           </div>
           <div className="flex gap-2 text-[8px] text-gray-400 items-center">
              <span>CPU</span>
              <div className="flex-grow h-1 bg-gray-700 rounded-full overflow-hidden">
                 <div className="bg-orange-500 h-full w-[30%]"></div>
              </div>
              <span>30%</span>
           </div>
        </div>

        {/* VMware Node - Resource Usage View */}
        <div className="bg-white/5 p-2 rounded border border-white/5">
           <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-white font-bold">VMWARE ESXI</span>
              <span className="text-[8px] bg-gray-700 text-gray-300 px-1 rounded">STANDBY</span>
           </div>
           <div className="flex gap-2 text-[8px] text-gray-400 items-center">
              <span>CPU</span>
              <div className="flex-grow h-1 bg-gray-700 rounded-full overflow-hidden">
                 <div className="bg-orange-500 h-full w-[15%]"></div>
              </div>
              <span>15%</span>
           </div>
        </div>

      </div>

      {/* Footer Skills */}
      <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-orange-300 border border-orange-500/30 px-1.5 py-0.5 rounded bg-orange-500/10 font-mono">Nutanix</span>
         <span className="text-[9px] text-orange-300 border border-orange-500/30 px-1.5 py-0.5 rounded bg-orange-500/10 font-mono">Proxmox</span>
         <span className="text-[9px] text-orange-300 border border-orange-500/30 px-1.5 py-0.5 rounded bg-orange-500/10 font-mono">VMware</span>
         <span className="text-[9px] text-orange-300 border border-orange-500/30 px-1.5 py-0.5 rounded bg-orange-500/10 font-mono">VirtualBox</span>
      </div>
    </div>
  );
};

// --- MODULE 5 : RÉSEAU ---
const NetworkScope = () => {
  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden h-full min-h-[220px] flex flex-col group hover:border-blue-500/30 transition-colors shadow-lg relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      <div className="bg-[#111] px-3 py-2 flex items-center justify-between border-b border-white/5 z-10">
        <span className="text-[10px] font-mono text-blue-400 flex items-center gap-2">
          <svg className="w-3 h-3 animate-pulse" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path><path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path></svg>
          NET_TOPOLOGY
        </span>
        <span className="text-[9px] font-mono text-gray-500">CISCO / PKT TRACER</span>
      </div>

      <div className="p-4 flex-grow relative z-10 flex flex-col justify-center">
        {/* Visualisation Salle Blanche */}
        <div className="absolute top-2 right-2 border border-blue-500/20 px-1 py-0.5 rounded">
           <span className="text-[7px] text-blue-300 uppercase block">Modèle Étoile</span>
           <span className="text-[7px] text-gray-500 uppercase block">Salle Blanche</span>
        </div>

        <div className="flex justify-between items-center mb-4 px-2 mt-4">
          <div className="text-center">
            <div className="w-8 h-8 border border-blue-500/50 rounded flex items-center justify-center bg-blue-900/10 mb-1 mx-auto">
              <span className="text-[8px]">SW</span>
            </div>
            <span className="text-[7px] text-gray-500">VLANs</span>
          </div>
          
          <div className="flex-grow h-[1px] bg-gray-700 relative mx-2">
             <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full -mt-[3px] animate-ping"></div>
          </div>

          <div className="text-center">
            <div className="w-8 h-8 border border-purple-500/50 rounded-full flex items-center justify-center bg-purple-900/10 mb-1 mx-auto">
              <span className="text-[8px]">RTR</span>
            </div>
            <span className="text-[7px] text-gray-500">OSPF</span>
          </div>
        </div>

        {/* Logs Wireshark */}
        <div className="bg-black/40 border border-white/5 rounded p-1.5 font-mono text-[8px] text-gray-400 space-y-1">
          <div className="flex justify-between text-blue-400/80">
<<<<<<< HEAD
            <span>&gt; 192.168.20.5</span><span>DNS_REQ</span>
          </div>
          <div className="flex justify-between text-purple-400/80">
            <span>&gt; Switch_Core</span><span>LLDP_NEIGHBOR</span>
=======
            <span>> 192.168.20.5</span><span>DNS_REQ</span>
          </div>
          <div className="flex justify-between text-purple-400/80">
            <span>> Switch_Core</span><span>LLDP_NEIGHBOR</span>
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
          </div>
        </div>
      </div>

       {/* Footer Skills */}
       <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">Cisco</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">VLAN</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">OSPF</span>
         <span className="text-[9px] text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded bg-blue-500/10 font-mono">Wireshark</span>
      </div>
    </div>
  );
};

// --- MODULE 6 : DEV EDITOR ---
const DevEditor = () => {
  const [activeTab, setActiveTab] = useState<'py' | 'sh' | 'ps' | 'html' | 'css'>('py');

  const tabs = [
    { id: 'py', label: 'py' },
    { id: 'sh', label: 'sh' },
    { id: 'ps', label: 'ps' },
    { id: 'html', label: 'html' },
    { id: 'css', label: 'css' },
  ];

  return (
     <div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden h-full min-h-[220px] flex flex-col group hover:border-yellow-500/30 transition-colors shadow-lg">
       <div className="bg-[#1a1a1a] px-3 py-2 flex items-center gap-2 border-b border-white/5 overflow-x-auto no-scrollbar">
         {tabs.map((tab) => (
           <button
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`text-[10px] font-mono px-2 py-1 rounded border transition-all ${
               activeTab === tab.id
                 ? 'bg-black border-white/20 text-white shadow-sm'
                 : 'text-gray-500 border-transparent hover:text-gray-300 hover:bg-white/5'
             }`}
           >
             {tab.label}
           </button>
         ))}
       </div>
       <div className="p-4 font-mono text-[10px] flex-grow text-gray-400 leading-relaxed overflow-hidden">
           {activeTab === 'py' && (
             <>
               <span className="text-purple-400">def</span> <span className="text-blue-400">deploy_infra</span>():<br/>
               &nbsp;&nbsp;<span className="text-white">sys_state = </span><span className="text-blue-400">True</span><br/>
               &nbsp;&nbsp;<span className="text-purple-400">if</span> <span className="text-white">sys_state</span>:<br/>
               &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-400">print</span>(<span className="text-green-400">"System Ready"</span>)<br/>
               &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-white">0</span>
             </>
           )}
           {activeTab === 'sh' && (
             <>
               <span className="text-gray-500">#!/bin/bash</span><br/>
               <span className="text-purple-400">echo</span> <span className="text-green-400">"Starting backup..."</span><br/>
               <span className="text-white">rsync -avz /var/www /backup</span><br/>
               <span className="text-purple-400">if</span> [ <span className="text-yellow-400">$?</span> -eq 0 ]; <span className="text-purple-400">then</span><br/>
               &nbsp;&nbsp;<span className="text-purple-400">echo</span> <span className="text-green-400">"Done."</span><br/>
               <span className="text-purple-400">fi</span>
             </>
           )}
           {activeTab === 'ps' && (
             <>
               <span className="text-yellow-400">$services</span> = <span className="text-blue-400">Get-Service</span><br/>
               <span className="text-purple-400">foreach</span> (<span className="text-yellow-400">$s</span> <span className="text-purple-400">in</span> <span className="text-yellow-400">$services</span>) {'{'}<br/>
               &nbsp;&nbsp;<span className="text-purple-400">if</span> (<span className="text-yellow-400">$s</span>.Status -eq <span className="text-green-400">'Running'</span>) {'{'}<br/>
               &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">Write-Host</span> <span className="text-white">$s.Name</span><br/>
               &nbsp;&nbsp;{'}'}<br/>
               {'}'}
             </>
           )}
           {activeTab === 'html' && (
             <>
               <span className="text-gray-500">&lt;!-- Index --&gt;</span><br/>
               <span className="text-purple-400">&lt;div</span> <span className="text-yellow-400">class</span>=<span className="text-green-400">"container"</span><span className="text-purple-400">&gt;</span><br/>
               &nbsp;&nbsp;<span className="text-purple-400">&lt;h1&gt;</span><span className="text-white">Portfolio</span><span className="text-purple-400">&lt;/h1&gt;</span><br/>
               &nbsp;&nbsp;<span className="text-purple-400">&lt;p&gt;</span><span className="text-white">SysAdmin & Dev</span><span className="text-purple-400">&lt;/p&gt;</span><br/>
               <span className="text-purple-400">&lt;/div&gt;</span>
             </>
           )}
           {activeTab === 'css' && (
             <>
               <span className="text-yellow-400">.terminal</span> {'{'}<br/>
               &nbsp;&nbsp;<span className="text-blue-400">background</span>: <span className="text-green-400">#000</span>;<br/>
               &nbsp;&nbsp;<span className="text-blue-400">color</span>: <span className="text-green-400">#0f0</span>;<br/>
               &nbsp;&nbsp;<span className="text-blue-400">display</span>: <span className="text-purple-400">flex</span>;<br/>
               {'}'}
             </>
           )}
           <div className="mt-1 animate-pulse text-primary inline-block">_</div>
       </div>

        {/* Footer Skills */}
       <div className="bg-[#1a1a1a] px-3 py-2 border-t border-white/5 flex flex-wrap gap-2">
         <span className="text-[9px] text-yellow-300 border border-yellow-500/30 px-1.5 py-0.5 rounded bg-yellow-500/10 font-mono">Python</span>
         <span className="text-[9px] text-yellow-300 border border-yellow-500/30 px-1.5 py-0.5 rounded bg-yellow-500/10 font-mono">Bash</span>
         <span className="text-[9px] text-yellow-300 border border-yellow-500/30 px-1.5 py-0.5 rounded bg-yellow-500/10 font-mono">PowerShell</span>
         <span className="text-[9px] text-yellow-300 border border-yellow-500/30 px-1.5 py-0.5 rounded bg-yellow-500/10 font-mono">HTML/CSS</span>
      </div>
     </div>
  );
};

// --- COMPOSANT PRINCIPAL ---
const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            <span className="text-primary">01.</span> Compétences
          </h2>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
            Dashboard Technique Global & Savoir-Faire
          </p>
        </div>

        {/* GRILLE BENTO - 3 Colonnes pour optimiser l'espace */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* COLONNE 1 : OPÉRATIONNEL (Ce que je fais) */}
          <div className="flex flex-col gap-6">
             <div className="flex items-center gap-2 mb-[-10px]">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <h3 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Support & Admin</h3>
             </div>
             {/* Large Module Service Desk */}
             <div className="flex-grow">
               <ServiceDesk />
             </div>
             {/* Module Systèmes */}
             <div className="h-auto">
               <SystemTerminal />
             </div>
          </div>

          {/* COLONNE 2 : OBSERVATION & ANALYSE (Ce que j'ai vu) */}
           <div className="flex flex-col gap-6">
             <div className="flex items-center gap-2 mb-[-10px]">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                <h3 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Sécurité & Monitoring</h3>
             </div>
             {/* Large Module SecOps */}
             <div className="flex-grow">
               <SecOpsMonitor />
             </div>
             {/* Module Pentest / Root-Me (NEW) */}
             <div className="h-auto">
               <PentestConsole />
             </div>
          </div>

          {/* COLONNE 3 : INFRA & DEV (Les outils) */}
           <div className="flex flex-col gap-6">
             <div className="flex items-center gap-2 mb-[-10px]">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                <h3 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Infra & Dev</h3>
             </div>
              {/* Module Virtualisation */}
             <div className="h-auto">
               <VirtuRack />
             </div>
             {/* Module Réseau (Déplacé ici pour équilibrer) */}
             <div className="h-auto">
               <NetworkScope />
             </div>
             {/* Module Dev */}
             <div className="flex-grow">
               <DevEditor />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;