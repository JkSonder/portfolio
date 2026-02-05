import React from 'react';
import { Experience } from '../types';

// Logos recréés en SVG Base64 pour affichage immédiat

// Logo CH4V (Reconstitution : Carré Bleu Nuit + Courbe Blanche + Points Jaunes)
const LOGO_CH4V = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzBFMUI0MCIvPjxwYXRoIGQ9Ik00MCAwIEE3MCA3MCAwIDAgMSAxMDAgNjAgTCAxMDAgMCBaIiBmaWxsPSJ3aGl0ZSIvPjxjaXJjbGUgY3g9IjI1IiBjeT0iNTAiIHI9IjYiIGZpbGw9IiNGREQ3MDAiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjgwIiByPSI2IiBmaWxsPSIjRkZENzAwIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSI4NSIgcj0iNiIgZmlsbD0iI0ZERDcwMCIvPjxjaXJjbGUgY3g9IjE1IiBjeT0iMjUiIHI9IjYiIGZpbGw9IiNGREQ3MDAiLz48L3N2Zz4=";

const LOGO_SINATEK = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgODAiPgogIDxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iODAiIGZpbGw9IiMyQTJBMkEiLz4KICA8cGF0aCBkPSJNMjAgMjAgTDUwIDIwIEw0MCA0MCBMNTAgNjAgTDIwIDYwIEwzMCA0MCBaIiBmaWxsPSIjRjk3MzE2Ii8+CiAgPHRleHQgeD0iNjAiIHk9IjU1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgbGV0dGVyLXNwYWNpbmc9IjIiPlNJTkFURUs8L3RleHQ+Cjwvc3ZnPg==";

// Logo Arrows (Cercle coloré + Texte blanc + Flèche)
const LOGO_ARROWS = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImMiPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjUwIi8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2MpIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZDRDM0RCIvPjxwYXRoIGQ9Ik0wIDBMMTAwIDBMMTAwIDU1UTUwIDY1IDAgMzVaIiBmaWxsPSIjN0REM0ZDIi8+PHBhdGggZD0iTTU1IDQ1UTEwMCA0NSAxMDAgMTAwTDUwIDEwMFE1NSA3NSA1NSA0NSIgZmlsbD0iIzg2RUZBQyIvPjxwYXRoIGQ9Ik0yNSA1NVE1MCA0NSA3NSA1NVE2NSA4NSAzNSA3NVExNSA2NSAyNSA1NSIgZmlsbD0iI0Y4NzE3MSIvPjwvZz48dGV4dCB4PSI1MCIgeT0iNTgiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iOTAwIiBmb250LXNpemU9IjE5IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQgNTAgNTApIj5BUlJPV1M8L3RleHQ+PHBhdGggZD0iTTg1IDY1TDIwIDc1TDI4IDY5TTIwIDc1TDI2IDgxIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==";

const experiences: Experience[] = [
  {
    id: 1,
    company: "Hôpital CH4V",
    role: "Technicien Support & Réseaux",
    period: "Janvier - Février 2026",
    type: "Stage (2ème année)",
    description: "Support N1/N2 multi-sites en environnement hospitalier critique. Gestion de parc, résolution d'incidents via Holia et télémaintenance (UltraVNC).",
    logo: LOGO_CH4V,
    logoBg: "bg-[#0E1B40]"
  },
  {
    id: 2,
    company: "KFC",
    role: "Equipier Polyvalent",
    period: "Décembre 2024 - Juin 2025",
    type: "CDD",
    description: "Développement de la capacité à travailler sous pression, gestion du temps et du service client en milieu exigeant.",
    logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png",
    logoBg: "bg-white"
  },
  {
    id: 3,
    company: "SINATEK",
    role: "Technicien Helpdesk",
    period: "Mai - Juin 2024",
    type: "Stage (1ère année)",
    description: "Diagnostic, réparation matérielle, installation et configuration de systèmes d'exploitation (Montgallet).",
    logo: LOGO_SINATEK,
    logoBg: "bg-[#2A2A2A]"
  },
  {
    id: 4,
    company: "Adservio",
    role: "Support Administratif",
    period: "Mai 2024",
    type: "Mission",
    description: "Gestion des comptes et droits d'accès via Google Admin et Microsoft 365. Résolution d'incidents techniques.",
    logo: "https://www.google.com/s2/favicons?domain=adservio.fr&sz=128",
    logoBg: "bg-white"
  },
  {
    id: 5,
    company: "ARROWS",
    role: "Créateur de Contenu",
    period: "Depuis 2021",
    type: "Bénévolat",
    description: "Gestion d'une chaîne YouTube éducative. Encadrement et animation de groupes d'enfants.",
    logo: LOGO_ARROWS,
    logoBg: "bg-transparent"
  }
];

const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-24 bg-transparent border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tighter uppercase italic">
            <span className="text-primary">03.</span> Expériences
          </h2>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">Mon parcours professionnel & associatif</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-surface/80 backdrop-blur-md border border-white/5 p-6 rounded-xl hover:bg-white/5 transition-all group">
              <div className="flex items-start gap-4 mb-4">
                {/* Logo Container */}
                <div className={`w-12 h-12 min-w-[3rem] rounded-lg overflow-hidden border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-300 ${exp.logoBg || 'bg-white'} p-1 flex items-center justify-center`}>
                  {exp.logo ? (
                    <img 
                      src={exp.logo} 
                      alt={exp.company} 
                      className="w-full h-full object-contain" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.parentElement) {
                           e.currentTarget.parentElement.innerText = exp.company.charAt(0);
                        }
                      }}
                    />
                  ) : (
                    <span className="text-black font-bold text-lg">{exp.company.charAt(0)}</span>
                  )}
                </div>

                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight leading-none mb-1">{exp.company}</h3>
                      <p className="text-primary font-mono text-xs uppercase">{exp.role}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-1 bg-white/5 text-gray-500 rounded border border-white/5 whitespace-nowrap ml-2">
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed font-sans pl-[4rem]">{exp.description}</p>
              
              <div className="mt-4 flex items-center gap-2 pl-[4rem]">
                <span className={`w-1.5 h-1.5 rounded-full ${exp.type.includes('Stage') ? 'bg-primary' : exp.type === 'CDD' ? 'bg-blue-500' : 'bg-white/50'}`}></span>
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">{exp.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;