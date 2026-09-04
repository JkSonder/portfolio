import React, { useState, useEffect } from 'react';
import { Project } from '../types';

const projects: Project[] = [
  // --- PROJETS PRO ---
  {
    id: 1,
    title: "Support & Gestion des Accès",
    category: "PRATIQUE",
    context: "PRO",
    isStage: true,
    description: "Maintien opérationnel quotidien du système d'information de l'hôpital. Acteur principal sur la résolution d'incidents.",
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
    id: 6,
    title: "Maintenance & Diagnostic",
    category: "PRATIQUE",
    context: "PRO",
    isStage: true,
    description: "Immersion technique chez Sinatek : maintenance curative et préventive de parcs informatiques hétérogènes.",
    details: [
      "Diagnostic hardware & software précis : identification de pannes critiques",
      "Réparation de matériel : remplacement de composants (SATA, NVMe, RAM, Dalles)",
      "Installation et configuration d'OS : déploiement Windows/Linux sur mesure",
      "Optimisation des performances et nettoyage système post-intervention"
    ],
    tags: ["Hardware", "OS Deployment", "Diagnostic", "Helpdesk"],
    imageUrl: "" 
  },
  {
    id: 2,
    title: "Étude d'Infra Critique (Hôpital)",
    category: "ANALYSE",
    context: "PRO",
    isStage: true,
    description: "Étude complète de l'architecture réseau d'un Hôpital pour comprendre la continuité de service et la haute disponibilité.",
    details: [
      "Analyse schéma réseau (Modèle étoile, Salle blanche)",
      "Supervision (Zabbix/Grafana) : Interprétation des alertes",
      "Étude Hyperconvergence (Nutanix) vs Serveurs classiques",
      "Audit Sécurité : Palo Alto, PingCastle, Sophos et Bastion"
    ],
    tags: ["Nutanix", "Zabbix", "Palo Alto", "Sophos", "Bastion"],
    imageUrl: "" 
  },
  {
    id: 5,
    title: "Supervision Centralisée",
    category: "ANALYSE",
    context: "PRO",
    isStage: true,
    description: "Exploitation d'une solution de supervision centralisée pour monitorer un parc de plusieurs centaines de serveurs (Physiques & Virtuels).",
    details: [
      "Centralisation des métriques (CPU, RAM, Stockage) via Zabbix",
      "Visualisation des données et création de dashboards sur Grafana",
      "Analyse de la consommation des ressources et Capacity Planning",
      "Gestion des alertes critiques sur les hyperviseurs et VMs de production"
    ],
    tags: ["Zabbix", "Grafana", "Monitoring", "Linux", "SNMP"],
    imageUrl: ""
  },
  // --- PROJETS SCOLAIRES ---
  {
    id: 7,
    title: "Projet Anasang (ACF2L)",
    category: "DÉVELOPPEMENT",
    context: "SCOLAIRE",
    schoolYear: 1,
    description: "Refonte et adaptation d'un site web pour l'association ACF2L (projet de première année).",
    details: [
      "Utilisation du framework Bootstrap et d'un template pour la refonte visuelle",
      "Modification du logo et ajustement des rubriques 'Nos activités' et 'Catégories d'ULM'",
      "Transformation de la rubrique 'Review' en section 'Tarifs' selon le cahier des charges",
      "Mise en conformité RGPD et intégration d'un widget météo pour la sécurité des pilotes"
    ],
    tags: ["Bootstrap", "HTML/CSS", "RGPD", "Web Design"],
    imageUrl: ""
  },
  {
    id: 8,
    title: "TP Virtualisation Proxmox",
    category: "DÉPLOIEMENT",
    context: "SCOLAIRE",
    schoolYear: 1,
    description: "Déploiement d'une infrastructure de virtualisation en utilisant Proxmox VE (hyperviseur de type 1). Étude préalable des principes de virtualisation (KVM, OpenVZ).",
    details: [
      "Préparation d'une clé USB bootable et installation de Proxmox sur un serveur physique",
      "Configuration de l'interface réseau et définition d'un sous-réseau dédié pour éviter les conflits d'IP",
      "Création de plusieurs machines virtuelles : Debian 12, Windows 10, Windows Server 2022",
      "Intégration des fichiers ISO et configuration de chaque VM selon les bonnes pratiques (ressources système)"
    ],
    tags: ["Proxmox VE", "Virtualisation", "Debian 12", "Windows Server", "Réseau", "KVM"],
    imageUrl: ""
  },
  {
    id: 9,
    title: "AP : Prometheus, Grafana et WebDAV",
    category: "SUPERVISION",
    context: "SCOLAIRE",
    schoolYear: 2,
    description: "Administration de la virtualisation, configuration réseau Linux et déploiement d'une solution de supervision d'infrastructure.",
    details: [
      "Clonage et préparation de machines virtuelles sous Proxmox",
      "Configuration réseau Linux (IP statiques, /etc/hosts, VLANs)",
      "Déploiement et configuration d'un serveur Prometheus (mode Pull)",
      "Diagnostic réseau et résolution de problèmes de filtrage proxy"
    ],
    tags: ["Proxmox", "Linux", "Prometheus", "Grafana", "VLAN"],
    imageUrl: ""
  },
  {
    id: 10,
    title: "AP : Wifi et pfSense",
    category: "RÉSEAU",
    context: "SCOLAIRE",
    schoolYear: 2,
    description: "Déploiement d'une solution pare-feu et configuration du routage avancé entre différents réseaux.",
    details: [
      "Installation complète de pfSense (FreeBSD) sur machine virtuelle",
      "Assignation et configuration des interfaces WAN et LAN",
      "Activation du routage IPv4 (ip_forward) sur routeur Linux",
      "Configuration du DNS Forwarder pour la résolution de noms clients"
    ],
    tags: ["pfSense", "Firewall", "Routage", "DNS", "Linux"],
    imageUrl: ""
  },
  {
    id: 11,
    title: "AP : DHCP et RADIUS",
    category: "RÉSEAU",
    context: "SCOLAIRE",
    schoolYear: 2,
    description: "Mise en place de services réseaux essentiels : distribution d'adresses IP dynamiques et préparation au contrôle d'accès.",
    details: [
      "Installation et configuration d'un serveur DHCP sous Debian",
      "Création de multiples étendues (scopes) pour différents VLANs",
      "Mise en place d'un agent relais DHCP (isc-dhcp-relay) sur routeur Linux",
      "Configuration de baux statiques et préparation d'un serveur FreeRADIUS"
    ],
    tags: ["DHCP", "Debian", "VLAN", "RADIUS", "Réseau"],
    imageUrl: ""
  },
  {
    id: 12,
    title: "AP : Samba & Active Directory",
    category: "SYSTÈME",
    context: "SCOLAIRE",
    schoolYear: 2,
    description: "Déploiement d'un contrôleur de domaine Active Directory sous Linux avec Samba et gestion centralisée des utilisateurs.",
    details: [
      "Configuration d'un serveur de fichiers Samba autonome avec gestion des droits",
      "Promotion d'un serveur Linux en Contrôleur de Domaine (AD DC)",
      "Administration via samba-tool (OU, groupes, utilisateurs, mots de passe)",
      "Intégration de clients Windows et vérification du SSO Kerberos"
    ],
    tags: ["Samba", "Active Directory", "Linux", "Kerberos", "SSO"],
    imageUrl: ""
  },
  {
    id: 13,
    title: "AP : GLPI et Serveur Mail",
    category: "SYSTÈME",
    context: "SCOLAIRE",
    schoolYear: 2,
    description: "Déploiement d'une pile LAMP pour l'hébergement de GLPI et étude de l'architecture des serveurs de messagerie.",
    details: [
      "Installation d'un environnement LAMP (Apache2, MariaDB, PHP-FPM)",
      "Création de VirtualHosts et gestion des privilèges SQL",
      "Déploiement de GLPI 11 et agents d'inventaire via scripts Perl",
      "Étude de l'architecture de messagerie (MTA/MUA, POP/IMAP)"
    ],
    tags: ["LAMP", "GLPI", "Apache", "MariaDB", "Mail"],
    imageUrl: ""
  },
  // --- PROJETS PERSO ---
  {
    id: 4,
    title: "Lab Virtuel VMWare",
    category: "PRATIQUE",
    context: "PERSO",
    description: "Création d'un environnement d'entreprise complet et isolé sur VMWare Workstation Pro pour l'expérimentation et l'auto-formation.",
    details: [
      "Virtualisation de l'infrastructure via VMWare Workstation Pro",
      "Déploiement d'un contrôleur de domaine Active Directory (Windows Server)",
      "Mise en place d'un serveur de messagerie interne",
      "Installation de GLPI pour la gestion de parc et le ticketing",
      "Centralisation des journaux d'événements avec serveur Rsyslog"
    ],
    tags: ["VMWare Pro", "Active Directory", "GLPI", "Rsyslog", "Mail Server"],
    imageUrl: ""
  }
];

// ============================================================================
// WIDGETS COMPACTÉS (Ceux qui débordaient : Sinatek, Grafana, Zabbix)
// ============================================================================

const SinatekSim: React.FC = () => {
  const [activeTask, setActiveTask] = useState(0);
  const tasks = [
    { name: "DIAGNOSTIC", status: "Running Scan...", color: "text-yellow-400" },
    { name: "REPAIR", status: "Replacing NVMe...", color: "text-blue-400" },
    { name: "OS_INSTALL", status: "Deploying Win11...", color: "text-green-400" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTask((prev) => (prev + 1) % tasks.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-white/5 rounded-lg overflow-hidden flex flex-col font-mono shadow-2xl relative text-[10px]">
       <div className="bg-[#1a1a1a] h-7 flex items-center justify-between px-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
             <span className="text-[10px] text-gray-400 font-bold">SINATEK_WORKBENCH v1.0</span>
          </div>
          <span className="text-[9px] text-gray-600">UNIT_ID: ATELIER_01</span>
       </div>
       <div className="flex-grow p-2 flex flex-col gap-2 relative min-h-0">
          <div className="absolute inset-0 bg-[radial-gradient(#111_1px,transparent_1px)] bg-[size:10px_10px] opacity-30"></div>
          
          <div className="grid grid-cols-3 gap-2 relative z-10 shrink-0">
             {tasks.map((task, i) => (
                <div key={i} className={`p-1.5 rounded border transition-all duration-500 flex flex-col items-center justify-center ${activeTask === i ? 'bg-white/5 border-white/20' : 'bg-black/40 border-white/5 opacity-40'}`}>
                   <span className="text-[8px] text-gray-500 mb-0.5">{task.name}</span>
                   <div className={`text-[9px] font-bold ${activeTask === i ? task.color : 'text-gray-600'}`}>
                      {activeTask === i ? task.status : "PENDING"}
                   </div>
                </div>
             ))}
          </div>

          <div className="flex-grow bg-black/60 rounded border border-white/5 flex flex-col p-2 relative overflow-hidden min-h-0">
             <div className="flex justify-between items-start mb-1.5">
                <span className="text-[9px] text-primary">SYSTEM_HEALTH_CHECK</span>
                <span className="text-[9px] text-gray-500">89% COMPLETE</span>
             </div>
             <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-2 shrink-0">
                <div className="h-full bg-primary animate-load-bar"></div>
             </div>
             <div className="flex-grow overflow-hidden space-y-0.5">
                <div className="text-[8px] text-gray-400 animate-tech-appear">Checking SATA Controllers... OK</div>
                <div className="text-[8px] text-gray-400 animate-tech-appear" style={{animationDelay: '0.4s'}}>Testing RAM Modules... 16GB Found</div>
                <div className="text-[8px] text-red-400 animate-tech-appear" style={{animationDelay: '0.8s'}}>Warning: SSD Health 72% - Bad Sectors</div>
                <div className="text-[8px] text-blue-400 animate-tech-appear" style={{animationDelay: '1.2s'}}>Cloning Source Partition to NVMe...</div>
                <div className="text-[8px] text-green-400 animate-tech-appear" style={{animationDelay: '1.6s'}}>Stress Test: CPU Temp 42°C (STABLE)</div>
             </div>
             <div className="absolute top-0 left-0 w-full h-0.5 bg-primary/20 animate-scan pointer-events-none"></div>
          </div>
       </div>
       <div className="h-7 bg-[#111] border-t border-white/5 flex items-center px-4 gap-6 shrink-0">
          <div className="flex items-center gap-2">
             <span className="text-[8px] text-gray-500">CPU</span>
             <span className="text-[8px] text-white">CORE_I7</span>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-[8px] text-gray-500">STORAGE</span>
             <span className="text-[8px] text-white">NVME_GEN4</span>
          </div>
          <div className="ml-auto">
             <span className="text-[8px] text-primary">READY</span>
          </div>
       </div>
    </div>
  );
};

const ZabbixSim: React.FC = () => {
  const [ping, setPing] = useState(12);

  useEffect(() => {
    const int = setInterval(() => {
      setPing(Math.floor(Math.random() * 5) + 10);
    }, 2000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="w-full h-full bg-[#111111] border border-gray-800 rounded-lg overflow-hidden flex flex-col font-sans relative shadow-lg">
      <div className="bg-[#D32F2F] h-7 flex items-center justify-between px-3 shrink-0">
        <span className="text-[10px] text-white font-bold tracking-wide">ZABBIX</span>
        <span className="text-[8px] text-white/80">Global View</span>
      </div>
      <div className="flex-grow p-2 grid grid-cols-2 gap-2 min-h-0 text-[8px]">
        <div className="bg-[#222] border border-gray-700 rounded p-1.5 flex flex-col min-h-0">
          <span className="text-gray-400 font-bold border-b border-gray-700 pb-0.5 mb-1 shrink-0">HOST STATUS</span>
          <div className="flex justify-between text-green-500"><span>Available</span><span>142</span></div>
          <div className="flex justify-between text-red-500 mt-0.5"><span>Not available</span><span className="animate-pulse">3</span></div>
          <div className="flex justify-between text-gray-500 mt-0.5"><span>Unknown</span><span>0</span></div>
        </div>
        <div className="bg-[#222] border border-gray-700 rounded p-1.5 flex flex-col items-center justify-center relative min-h-0">
          <span className="absolute top-1.5 left-1.5 text-gray-400 font-bold">CORE ROUTER</span>
          <span className="text-2xl font-bold text-green-400 mt-2">{ping} <span className="text-[10px]">ms</span></span>
        </div>
        <div className="col-span-2 bg-[#222] border border-gray-700 rounded p-1.5 flex flex-col min-h-0">
          <span className="text-gray-400 font-bold border-b border-gray-700 pb-0.5 mb-1 shrink-0">ACTIVE TRIGGERS</span>
          <div className="flex-grow overflow-hidden flex flex-col gap-0.5">
            <div className="bg-[#331111] border border-red-900/50 text-red-400 p-1 rounded flex justify-between items-center">
               <span className="font-bold truncate">DB_SRV_01: CPU load &gt; 90%</span><span className="text-gray-500 shrink-0 ml-2">10m 12s</span>
            </div>
            <div className="bg-[#332211] border border-orange-900/50 text-orange-400 p-1 rounded flex justify-between items-center">
               <span className="font-bold truncate">NAS_02: Free disk space &lt; 10%</span><span className="text-gray-500 shrink-0 ml-2">1h 45m</span>
            </div>
            <div className="bg-[#333311] border border-yellow-900/50 text-yellow-400 p-1 rounded flex justify-between items-center">
               <span className="font-bold truncate">WEB_SRV_03: High response time</span><span className="text-gray-500 shrink-0 ml-2">2m 04s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GrafanaSim: React.FC = () => {
  const [bars, setBars] = useState<number[]>(Array(16).fill(20));

  useEffect(() => {
    const int = setInterval(() => {
      setBars(prev => {
        const newBars = [...prev.slice(1), Math.floor(Math.random() * 60) + 20];
        return newBars;
      });
    }, 500);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="w-full h-full bg-[#111217] border border-gray-800 rounded-lg overflow-hidden flex flex-col font-sans relative shadow-lg">
      <div className="bg-[#181B1F] h-7 flex items-center px-3 border-b border-gray-800 shrink-0">
        <span className="text-xs text-orange-500 font-bold tracking-wide">Grafana</span>
        <span className="text-[9px] text-gray-400 ml-2">Node Exporter Dashboard</span>
      </div>
      <div className="flex-grow p-2 grid grid-cols-2 grid-rows-2 gap-2 min-h-0">
        <div className="bg-[#181B1F] border border-gray-800 rounded p-1.5 flex flex-col min-h-0">
          <span className="text-[7px] text-gray-400 font-bold mb-1 shrink-0">NETWORK TRAFFIC (eth0)</span>
          <div className="flex-grow flex items-end gap-[1px]">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 bg-green-500/80 transition-all duration-300 min-w-[2px]" style={{height: `${h}%`}}></div>
            ))}
          </div>
        </div>
        <div className="bg-[#181B1F] border border-gray-800 rounded p-1.5 flex flex-col justify-center items-center relative min-h-0">
          <span className="absolute top-1.5 left-1.5 text-[7px] text-gray-400 font-bold">SYSTEM UPTIME</span>
          <span className="text-xl font-bold text-blue-400">99.9%</span>
          <span className="text-[7px] text-gray-500">Last 30 days</span>
        </div>
        <div className="col-span-2 bg-[#181B1F] border border-gray-800 rounded p-1.5 flex flex-col min-h-0">
          <span className="text-[7px] text-gray-400 font-bold mb-1 shrink-0">CPU LOAD AVERAGE</span>
          <div className="flex-grow relative min-h-0 overflow-hidden">
            <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-red-500/20 to-transparent"></div>
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <polyline fill="none" stroke="#F87171" strokeWidth="2" points="0,80 20,60 40,70 60,30 80,40 100,20" className="animate-pulse" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// WIDGETS NORMAUX (Leur taille d'origine avec plus d'espace)
// ============================================================================

const ActiveDirectorySim: React.FC = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => { setStep((prev) => (prev + 1) % 5); }, 2000); 
    return () => clearInterval(interval);
  }, []);
  const getCursorPosition = () => {
    switch (step) {
      case 0: return 'translate(-100px, -45px)';
      case 1: return 'translate(120px, -10px)';
      case 2: return 'translate(-120px, 35px)';
      case 3: return 'translate(140px, 80px)';
      case 4: return 'translate(140px, 80px)';
      default: return 'translate(0, 0)';
    }
  };
  return (
    <div className="w-full h-full bg-[#1e1e1e] border border-gray-700 rounded-lg overflow-hidden flex flex-col font-sans relative shadow-lg">
      <div className="bg-[#2d2d2d] h-8 flex items-center justify-between px-3 border-b border-gray-600 shrink-0">
        <span className="text-xs text-white font-bold">Active Directory Users and Computers</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
        </div>
      </div>
      <div className="flex flex-grow p-4 gap-4 overflow-hidden relative">
        <div className="w-1/3 border-r border-gray-700 pr-2 space-y-2 hidden sm:block font-mono">
           <div className="flex items-center gap-1 text-[10px] text-gray-400"><span className="text-gray-500">▼</span> 📁 hospital.local</div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-gray-400"><span className="text-gray-500">▼</span> 📁 Computers</div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-blue-400 bg-blue-900/20 py-1 rounded px-1"><span className="text-gray-500">▶</span> 📁 Users</div>
           <div className="pl-4 flex items-center gap-1 text-[10px] text-gray-400"><span className="text-gray-500">▶</span> 📁 Groups</div>
        </div>
        <div className="flex-grow relative flex flex-col justify-center">
           <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-white/50 rounded-full blur-sm animate-pulse pointer-events-none z-30 transition-transform duration-700 ease-out" 
                style={{ transform: getCursorPosition() }}>
              <div className={`absolute inset-0 bg-white rounded-full ${(step === 2 || step === 3) ? 'animate-ping' : ''}`}></div>
           </div>
           <div className="bg-[#252526] p-4 rounded border border-gray-600 shadow-xl relative z-10 w-full max-w-md mx-auto">
             <div>
               <div className="text-[10px] text-gray-400 mb-2 font-bold uppercase tracking-wider">New User Wizard</div>
               <div className="grid grid-cols-2 gap-2 mb-3">
                 <div className="bg-[#1e1e1e] border border-gray-600 p-1.5 text-xs text-white font-mono">{step >= 0 ? "Jean" : ""}</div>
                 <div className="bg-[#1e1e1e] border border-gray-600 p-1.5 text-xs text-white font-mono">{step >= 0 ? "Dupont" : ""}</div>
               </div>
               <div className="bg-[#1e1e1e] border border-gray-600 p-1.5 text-xs text-white mb-3 flex justify-between items-center font-mono">
                 <span>j.dupont@hospital.local</span>
                 {step >= 1 && <span className="text-green-500 font-bold">✓ AVAILABLE</span>}
               </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2">
                     <div className={`w-3.5 h-3.5 border border-gray-500 rounded flex items-center justify-center transition-colors duration-300 ${step >= 2 ? 'bg-blue-600 border-blue-600' : ''}`}>
                        {step >= 2 && <span className="text-[9px] text-white">✓</span>}
                     </div>
                     <span className="text-[10px] text-gray-300">User must change password</span>
                  </div>
               </div>
             </div>
             <div className="flex justify-end gap-2 mt-4 pt-2 border-t border-gray-600/50">
               <div className="px-3 py-1 bg-[#3e3e42] text-gray-500 text-[9px] rounded border border-gray-600">Back</div>
               <div className="px-3 py-1 bg-[#3e3e42] text-gray-500 text-[9px] rounded border border-gray-600">Next</div>
               <div className={`px-3 py-1 text-[9px] rounded border transition-all duration-200 ${step >= 3 ? 'bg-[#005a9e] text-white border-[#0078d4] shadow-md transform scale-105' : 'bg-[#3e3e42] text-gray-300 border-gray-600'}`}>Finish</div>
             </div>
           </div>
           <div className={`absolute inset-0 flex items-center justify-center bg-black/60 z-40 transition-opacity duration-300 ${step === 4 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <div className="bg-[#1e1e1e] border border-green-500 p-4 rounded-lg shadow-2xl flex items-center gap-3 transform scale-110">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-lg text-black font-bold">✓</div>
                <div><div className="text-sm text-green-400 font-bold">SUCCESS</div><span className="text-xs text-gray-400">User created on DC01</span></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const InfraAnalysisSim: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#0f172a] border border-blue-900/30 rounded-lg overflow-hidden flex flex-col font-mono relative shadow-lg">
      <div className="bg-[#1e293b] h-8 flex items-center justify-between px-3 border-b border-blue-800/30 shrink-0">
         <span className="text-[10px] text-blue-300 font-bold tracking-wider">INFRASTRUCTURE AUDIT REPORT</span>
         <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div><div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div></div>
      </div>
      <div className="p-4 flex gap-4 h-full relative overflow-hidden">
         <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
         <div className="w-2/3 relative z-10 flex items-center justify-center">
             <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute w-12 h-12 bg-blue-900/40 border border-blue-500 rounded flex items-center justify-center z-20 shadow-[0_0_15px_rgba(59,130,246,0.4)] animate-pulse">
                   <span className="text-[8px] text-blue-200 font-bold text-center">CORE<br/>HA</span>
                </div>
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                   <div key={i} className="absolute w-24 h-0.5 bg-blue-500/20 origin-center" style={{ transform: `rotate(${deg}deg) translateX(50%)` }}><div className="absolute right-0 -top-1 w-2 h-2 bg-blue-500/50 rounded-full"></div></div>
                ))}
             </div>
         </div>
         <div className="w-1/3 flex flex-col gap-2 relative z-10 justify-center">
            <div className="bg-black/20 border border-white/5 p-3 rounded">
               <div className="text-[8px] text-gray-500 uppercase mb-1">Resilience</div>
               <div className="text-2xl font-bold text-blue-400">85<span className="text-[10px] text-gray-400">/100</span></div>
            </div>
             <div className="bg-black/20 border border-white/5 p-3 rounded space-y-2">
                <div className="flex items-center gap-2 text-red-300 text-[8px]"><span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> SPOF Gateway</div>
                <div className="flex items-center gap-2 text-green-300 text-[8px]"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> VLANs OK</div>
            </div>
         </div>
      </div>
    </div>
  );
};

const ProxmoxSim: React.FC = () => {
  const [stats, setStats] = useState({ v1: 12, v2: 45, v3: 8 });

  useEffect(() => {
    const int = setInterval(() => {
      setStats({
        v1: Math.floor(Math.random() * 30) + 10,
        v2: Math.floor(Math.random() * 40) + 40,
        v3: Math.floor(Math.random() * 20) + 5
      });
    }, 2000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="w-full h-full bg-[#111] border border-gray-700 rounded-lg overflow-hidden flex flex-col font-sans relative shadow-lg">
      <div className="bg-[#E57000] h-8 flex items-center px-3 shrink-0">
        <span className="text-xs text-white font-bold tracking-wide">Proxmox Virtual Environment</span>
      </div>
      <div className="flex flex-grow bg-[#1a1a1a]">
        <div className="w-1/3 border-r border-gray-800 p-3 flex flex-col gap-2">
          <div className="text-[10px] text-gray-400 flex items-center gap-1"><span className="text-gray-500">▼</span> 🏛️ Datacenter</div>
          <div className="text-[10px] text-white flex items-center gap-1 pl-3 font-bold"><span className="text-green-500">▶</span> 🖥️ pve-node1</div>
          <div className="text-[10px] text-gray-400 flex items-center gap-1 pl-6"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> 100 (Debian-12)</div>
          <div className="text-[10px] text-gray-400 flex items-center gap-1 pl-6"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> 101 (Win-10)</div>
          <div className="text-[10px] text-gray-400 flex items-center gap-1 pl-6"><div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div> 102 (Win-SRV)</div>
        </div>
        <div className="w-2/3 p-4 flex flex-col justify-center gap-4">
          <div className="bg-[#222] p-3 rounded border border-gray-700">
            <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span>CPU Usage (Debian)</span><span>{stats.v1}%</span></div>
            <div className="w-full h-1.5 bg-black rounded-full overflow-hidden"><div className="h-full bg-blue-500 transition-all duration-500" style={{width: `${stats.v1}%`}}></div></div>
          </div>
          <div className="bg-[#222] p-3 rounded border border-gray-700">
            <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span>RAM Usage (Windows)</span><span>{stats.v2}%</span></div>
            <div className="w-full h-1.5 bg-black rounded-full overflow-hidden"><div className="h-full bg-orange-500 transition-all duration-500" style={{width: `${stats.v2}%`}}></div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PfSenseSim: React.FC = () => {
  const [logs, setLogs] = useState<{id: number, action: string, src: string, port: string}[]>([]);

  useEffect(() => {
    let counter = 0;
    const int = setInterval(() => {
      const isBlock = Math.random() > 0.6;
      const newLog = {
        id: counter++,
        action: isBlock ? 'BLOCK' : 'PASS',
        src: `192.168.1.${Math.floor(Math.random() * 255)}`,
        port: ['443', '80', '22', '3389'][Math.floor(Math.random() * 4)]
      };
      setLogs(prev => [newLog, ...prev].slice(0, 5));
    }, 1500);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="w-full h-full bg-[#1c1c1c] border border-red-900/30 rounded-lg overflow-hidden flex flex-col font-mono shadow-lg">
      <div className="bg-[#2b2b2b] h-8 flex items-center justify-between px-3 border-b border-red-900/50 shrink-0">
        <span className="text-xs text-red-500 font-bold">pfSense - Firewall Status</span>
        <div className="text-[8px] text-gray-400 bg-black/40 px-2 py-0.5 rounded">v2.7.0</div>
      </div>
      <div className="flex-grow p-3 flex gap-4">
        <div className="w-1/3 flex flex-col gap-2 border-r border-gray-700 pr-3">
           <div className="bg-black/30 p-2 rounded border border-gray-800">
             <div className="text-[9px] text-gray-500 mb-1">WAN (em0)</div>
             <div className="flex items-center gap-2"><span className="text-green-500 text-[10px]">▲ UP</span><span className="text-[8px] text-gray-400">1000baseT</span></div>
           </div>
           <div className="bg-black/30 p-2 rounded border border-gray-800">
             <div className="text-[9px] text-gray-500 mb-1">LAN (em1)</div>
             <div className="flex items-center gap-2"><span className="text-green-500 text-[10px]">▲ UP</span><span className="text-[8px] text-gray-400">10.0.0.1</span></div>
           </div>
        </div>
        <div className="w-2/3 flex flex-col">
           <span className="text-[9px] text-gray-400 mb-2 border-b border-gray-700 pb-1">Live Firewall Logs</span>
           <div className="flex-grow overflow-hidden flex flex-col gap-1">
             {logs.map((log) => (
               <div key={log.id} className="animate-tech-appear flex items-center gap-2 text-[9px] bg-black/20 p-1 rounded">
                 {log.action === 'PASS' 
                   ? <span className="text-green-500 font-bold w-10">✔ PASS</span>
                   : <span className="text-red-500 font-bold w-10">✖ BLOCK</span>
                 }
                 <span className="text-gray-400">{log.src}</span>
                 <span className="text-gray-600">→</span>
                 <span className="text-blue-400">TCP:{log.port}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const GlpiSim: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#f4f6f9] rounded-lg overflow-hidden flex flex-col font-sans shadow-lg border border-gray-300">
      <div className="bg-[#3c8dbc] h-8 flex items-center px-3 shrink-0 justify-between">
        <span className="text-xs text-white font-bold">GLPI 11.0</span>
        <span className="text-[9px] text-white/80">j.keoxay (Super-Admin)</span>
      </div>
      <div className="flex-grow p-4 flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-2 rounded border-l-2 border-red-500 shadow-sm flex flex-col items-center">
            <span className="text-[10px] text-gray-500 font-bold">Nouveaux</span>
            <span className="text-xl font-bold text-gray-800">3</span>
          </div>
          <div className="bg-white p-2 rounded border-l-2 border-yellow-500 shadow-sm flex flex-col items-center">
            <span className="text-[10px] text-gray-500 font-bold">En cours</span>
            <span className="text-xl font-bold text-gray-800">12</span>
          </div>
          <div className="bg-white p-2 rounded border-l-2 border-green-500 shadow-sm flex flex-col items-center">
            <span className="text-[10px] text-gray-500 font-bold">Résolus</span>
            <span className="text-xl font-bold text-gray-800">45</span>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded flex-grow p-2">
           <span className="text-[10px] text-gray-600 font-bold border-b border-gray-100 pb-1 block mb-2">Derniers tickets</span>
           <div className="space-y-1.5">
             <div className="text-[9px] flex justify-between items-center bg-gray-50 p-1 rounded">
               <span className="text-blue-600 font-bold">#4012</span><span className="text-gray-700 truncate w-32">Écran noir PC Direction</span><span className="bg-red-100 text-red-600 px-1 rounded">Haut</span>
             </div>
             <div className="text-[9px] flex justify-between items-center bg-gray-50 p-1 rounded">
               <span className="text-blue-600 font-bold">#4011</span><span className="text-gray-700 truncate w-32">Installation Suite Adobe</span><span className="bg-yellow-100 text-yellow-600 px-1 rounded">Moyen</span>
             </div>
             <div className="text-[9px] flex justify-between items-center bg-gray-50 p-1 rounded">
               <span className="text-blue-600 font-bold">#4010</span><span className="text-gray-700 truncate w-32">Demande souris sans fil</span><span className="bg-green-100 text-green-600 px-1 rounded">Clos</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const GenericTerminal: React.FC<{ command: string, output: string[] }> = ({ command, output }) => {
  return (
     <div className="w-full h-full bg-black border border-white/10 rounded-lg overflow-hidden flex flex-col font-mono shadow-2xl">
        <div className="bg-[#1a1a1a] h-8 flex items-center px-3 border-b border-white/5 gap-2 shrink-0">
           <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
           <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
           <span className="text-[10px] text-gray-500 ml-2">root@server:~</span>
        </div>
        <div className="p-4 text-xs text-gray-300 space-y-1 flex-grow overflow-y-auto">
           <div className="text-white">root@server:~# <span className="text-primary">{command}</span></div>
           {output.map((line, i) => (
              <div key={i} className="opacity-0 animate-tech-appear" style={{ animationDelay: `${i * 0.2}s`, animationFillMode: 'forwards' }}>{line}</div>
           ))}
           <div className="animate-pulse text-primary mt-2">_</div>
        </div>
     </div>
  );
}

// ============================================================================
// COMPOSANT PRINCIPAL PROJECTS
// ============================================================================

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'TOUT' | 'PRO' | 'SCOLAIRE' | 'PERSO'>('TOUT');
  const [schoolYearFilter, setSchoolYearFilter] = useState<'ALL' | 1 | 2>('ALL');

  const filteredProjects = projects.filter(p => {
    if (activeTab !== 'TOUT' && p.context !== activeTab) return false;
    if (activeTab === 'SCOLAIRE' && schoolYearFilter !== 'ALL') {
      if (p.schoolYear !== schoolYearFilter) return false;
    }
    return true;
  });

  const getVisual = (project: Project) => {
    if (project.id === 1) return <ActiveDirectorySim />;
    if (project.id === 6) return <SinatekSim />;
    if (project.id === 2) return <InfraAnalysisSim />; 
    if (project.id === 5) return <ZabbixSim />;
    
    if (project.context === 'SCOLAIRE') {
       if (project.id === 8) return <ProxmoxSim />;
       if (project.id === 9) return <GrafanaSim />;
       if (project.id === 10) return <PfSenseSim />;
       if (project.id === 13) return <GlpiSim />;
       
       if (project.id === 7) {
          return <GenericTerminal command="npm run build" output={[
             "> Building Anasang project...",
             "> Compiling Bootstrap assets...",
             "> Injecting Weather Widget...",
             "> Validating RGPD compliance... [OK]",
             "> Build successful."
          ]} />;
       }
       if (project.id === 11) {
          return <GenericTerminal command="tail -f syslog | grep dhcpd" output={[
             "dhcpd: Listening on LPF/eth1/10.10.10.0/24",
             "dhcpd: DHCPDISCOVER from aa:bb:cc:dd:ee:ff",
             "dhcpd: DHCPOFFER on 10.10.10.50",
             "dhcpd: DHCPREQUEST for 10.10.10.50",
             "dhcpd: DHCPACK on 10.10.10.50"
          ]} />;
       }
       if (project.id === 12) {
          return <GenericTerminal command="samba-tool domain provision" output={[
             "Server Role: active directory domain controller",
             "Hostname: dc01",
             "NetBIOS Domain: HOSPITAL",
             "DNS Domain: hospital.local",
             "> Provisioning successful! SSO is active."
          ]} />;
       }
    }
    if (project.context === 'PERSO') {
       return <GenericTerminal command="systemctl status rsyslog" output={[
          "● rsyslog.service - System Logging Service",
          "   Active: active (running) since Wed",
          "> Receiving logs from AD-DC01 and MAIL-SRV01..."
       ]} />;
    }
    return <GenericTerminal command="echo 'Loading...'" output={["Ready."]} />;
  };

  return (
    <section id="projects" className="py-24 bg-transparent border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
               <span className="text-primary">02.</span> Réalisations
             </h2>
             <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">Missions professionnelles, Travaux pratiques & Lab</p>
           </div>
           <div className="flex flex-col gap-3">
             <div className="bg-white/5 p-1 rounded-lg flex flex-wrap gap-1 self-start md:self-end">
                {(['TOUT', 'PRO', 'SCOLAIRE', 'PERSO'] as const).map((tab) => (
                   <button
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab);
                        if (tab !== 'SCOLAIRE') setSchoolYearFilter('ALL');
                      }}
                      className={`px-4 py-2 rounded-md text-[10px] md:text-xs font-mono font-bold transition-all ${
                         activeTab === tab 
                            ? 'bg-primary text-black shadow-[0_0_15px_rgba(0,255,148,0.3)]' 
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                   >{tab === 'PRO' ? 'PROFESSIONNEL' : tab}</button>
                ))}
             </div>
             
             {activeTab === 'SCOLAIRE' && (
               <div className="bg-white/5 p-1 rounded-lg flex flex-wrap gap-1 self-start md:self-end animate-tech-appear">
                 {(['ALL', 1, 2] as const).map((year) => (
                   <button
                      key={year}
                      onClick={() => setSchoolYearFilter(year)}
                      className={`px-3 py-1.5 rounded-md text-[9px] md:text-[10px] font-mono font-bold transition-all ${
                         schoolYearFilter === year 
                            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' 
                            : 'text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent'
                      }`}
                   >
                     {year === 'ALL' ? 'TOUTES LES ANNÉES' : `${year}${year === 1 ? 'ÈRE' : 'ÈME'} ANNÉE`}
                   </button>
                 ))}
               </div>
             )}
           </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative bg-[#080808] border border-white/10 rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-500 flex flex-col h-full animate-tech-appear shadow-2xl">
              <div className="px-5 py-3 border-b border-white/5 flex justify-between items-center bg-white/5 shrink-0">
                <div className="flex items-center gap-3">
                   <span className="text-xs font-mono text-primary font-bold">ID: 0{project.id}</span>
                   <span className={`text-[10px] px-2 py-0.5 rounded font-mono border uppercase ${
                      project.context === 'PRO' ? 'border-blue-500/30 text-blue-400 bg-blue-500/5' :
                      project.context === 'SCOLAIRE' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/5' :
                      'border-purple-500/30 text-purple-400 bg-purple-500/5'
                   }`}>{project.context}</span>
                   {project.isStage && <span className="text-[10px] px-2 py-0.5 rounded font-mono border border-blue-500/30 text-blue-400 bg-blue-500/5 uppercase">STAGE</span>}
                </div>
                <div className="w-2 h-2 bg-gray-600 rounded-full group-hover:bg-primary group-hover:animate-pulse transition-colors"></div>
              </div>
              <div className="flex flex-col h-full">
                <div className="p-6 pb-2">
                   <h3 className="text-2xl font-bold text-primary mb-2 leading-tight">{project.title}</h3>
                   <div className="h-[1px] w-12 bg-primary/50 mb-4"></div>
                   <p className="text-gray-300 text-sm font-mono leading-relaxed mb-4 text-justify">{project.description}</p>
                   <div className="space-y-2 mb-6">
                     {project.details.map((detail, idx) => (
                       <div key={idx} className="flex items-start gap-2 text-xs text-gray-400 font-mono"><span className="text-primary mt-0.5">&gt;</span>{detail}</div>
                     ))}
                   </div>
                   <div className="flex flex-wrap gap-2 mb-6">
                     {project.tags.map(tag => (
                       <span key={tag} className="text-[10px] uppercase font-mono text-gray-500 border border-white/10 px-2 py-1 rounded bg-[#111]">#{tag}</span>
                     ))}
                   </div>
                </div>
                
                <div className="w-full flex-grow mt-auto border-t border-white/5 bg-black/30 p-4">
                   <div className="w-full h-64 rounded-lg overflow-hidden shadow-2xl relative border border-white/5">
                      {getVisual(project)}
                   </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;