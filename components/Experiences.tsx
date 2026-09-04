import React from 'react';
import { Experience } from '../types';

const experiences: Experience[] = [
  {
    id: 1,
    company: "Hôpital CH4V",
    role: "Technicien Support & Réseaux",
    period: "Janvier - Février 2026",
    type: "Stage (2ème année)",
    description: "Support N1/N2 multi-sites en environnement hospitalier critique. Gestion de parc, résolution d'incidents via Holia et télémaintenance (UltraVNC).",
    logo: "/ch4v-logo.jpg", // Ton nouveau fichier local
    logoBg: "bg-[#0E1B40]"
  },
  {
    id: 2,
    company: "KFC",
    role: "Equipier Polyvalent",
    period: "Décembre 2024 - Juin 2025",
    type: "CDI",
    description: "Développement de la capacité à travailler sous pression, gestion du temps et du service client en milieu exigeant.",
    logo: "/kfc-logo.png",
    logoBg: "bg-white"
  },
  {
    id: 3,
    company: "SINATEK",
    role: "Technicien Helpdesk",
    period: "Mai - Juin 2024",
    type: "Stage (1ère année)",
    description: "Diagnostic, réparation matérielle, installation et configuration de systèmes d'exploitation (Montgallet).",
    logo: "/sinatek-logo.png",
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
    logo: "/arrows-logo.png",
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
          {experiences.map((exp) => {
            
            // On ajoute l'Hôpital à la liste des logos qui remplissent tout le carré
            const isFullBox = ['KFC', 'SINATEK', 'ARROWS', 'Hôpital CH4V'].includes(exp.company);
            
            let imgClasses = "w-full h-full object-contain";
            if (exp.company === 'KFC') imgClasses = "w-full h-full object-cover scale-[1.35]";
            else if (exp.company === 'SINATEK') imgClasses = "w-full h-full object-contain scale-[1.1]"; 
            else if (exp.company === 'ARROWS') imgClasses = "w-full h-full object-cover scale-[1.05]"; 
            else if (exp.company === 'Hôpital CH4V') imgClasses = "w-full h-full object-cover scale-[1.1]"; // Ajustement pour CH4V
            else if (exp.company === 'Adservio') imgClasses = "w-full h-full object-contain scale-[1.15]";

            return (
              <div key={exp.id} className="bg-surface/80 backdrop-blur-md border border-white/5 p-6 rounded-xl hover:bg-white/5 transition-all group flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 min-w-[3rem] rounded-lg overflow-hidden border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-300 ${exp.logoBg || 'bg-white'} ${isFullBox ? 'p-0' : 'p-1.5'} flex items-center justify-center`}>
                    {exp.logo ? (
                      <img 
                        src={exp.logo} 
                        alt={exp.company} 
                        className={imgClasses} 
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

                <p className="text-gray-400 text-sm leading-relaxed font-sans pl-[4rem] flex-grow">{exp.description}</p>
                
                <div className="mt-4 flex items-center justify-between pl-[4rem] pt-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)] ${
                      exp.type.includes('Stage') ? 'bg-primary shadow-primary/50' : 
                      exp.type === 'CDI' ? 'bg-blue-500 shadow-blue-500/50' : 
                      exp.type === 'Mission' ? 'bg-yellow-500 shadow-yellow-500/50' : 
                      exp.type === 'Bénévolat' ? 'bg-purple-500 shadow-purple-500/50' : 
                      'bg-white/50'
                    }`}></span>
                    <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                      exp.type.includes('Stage') ? 'text-primary' : 
                      exp.type === 'CDI' ? 'text-blue-400' : 
                      exp.type === 'Mission' ? 'text-yellow-400' : 
                      exp.type === 'Bénévolat' ? 'text-purple-400' : 
                      'text-gray-500'
                    }`}>{exp.type}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experiences;