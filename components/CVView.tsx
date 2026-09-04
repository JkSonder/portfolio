import React from 'react';

const CVView: React.FC = () => {
  // Chemin absolu pointant vers le dossier public
  const cvPath = "/cv-jemuel-keoxay-portfolio.pdf";

  return (
    <div className="min-h-screen pt-20 md:pt-24 px-4 sm:px-6 pb-24 overflow-x-hidden">
      
      {/* 1. SECTION TÉLÉCHARGEMENT */}
      <div className="max-w-7xl mx-auto mb-12">
         {/* Titre Page - Adaptatif */}
         <div className="mb-8 md:mb-12 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase italic leading-none">
                FICHIER <span className="text-primary">SOURCE</span>
            </h2>
            <p className="text-gray-500 font-mono text-[10px] md:text-sm uppercase tracking-widest mt-3">
               ACCESS_LEVEL: PUBLIC_READ | REPOSITORY: SISR_{new Date().getFullYear()}
            </p>
         </div>

         {/* Carte de Téléchargement "Cyber" */}
         <div className="max-w-4xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative group">
            {/* Effet Glow - Réduit sur mobile */}
            <div className="absolute top-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-primary/5 rounded-full blur-2xl md:blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-all duration-700"></div>
            
            <div className="p-6 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-12 relative z-10">
               
               {/* Icone Visuelle Fichier - Masquée sur très petit mobile pour gagner de la place si besoin, ou gardée car stylée */}
               <div className="w-28 h-36 md:w-32 md:h-40 bg-[#111] border border-white/20 rounded-lg flex flex-col items-center justify-center shadow-lg transform group-hover:rotate-3 transition-transform duration-500 relative shrink-0">
                  <div className="absolute top-0 right-0 border-t-[15px] md:border-t-[20px] border-r-[15px] md:border-r-[20px] border-t-[#0a0a0a] border-r-transparent bg-white/10"></div>
                  <span className="text-3xl md:text-4xl text-red-500">📄</span>
                  <span className="text-[9px] md:text-[10px] font-mono text-gray-500 mt-2">.PDF</span>
                  <div className="absolute bottom-3 w-12 md:w-16 h-1 bg-white/10 rounded overflow-hidden">
                     <div className="w-full h-full bg-primary origin-left animate-[loadBar_3s_ease-in-out_infinite]"></div>
                  </div>
               </div>

               {/* Infos et Actions */}
               <div className="flex-1 text-center md:text-left w-full min-w-0">
                  <h3 className="text-lg md:text-2xl font-bold text-white mb-3 font-mono break-all leading-tight">
                    cv-jemuel-keoxay-portfolio.pdf
                  </h3>
                  
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 text-[9px] md:text-[10px] font-mono text-gray-500 mb-8">
                     <span className="bg-white/5 px-2 py-1 rounded border border-white/5">TYPE: PDF</span>
                     <span className="bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        STATUS: VERIFIED
                     </span>
                  </div>
                  
                  <div className="flex justify-center md:justify-start">
                     <a 
                       href={cvPath}
                       download="cv-jemuel-keoxay-portfolio.pdf"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="w-full sm:w-auto bg-primary text-black font-bold font-mono text-xs md:text-sm px-6 md:px-8 py-4 rounded hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,148,0.2)] hover:shadow-[0_0_30px_rgba(0,255,148,0.4)] flex items-center justify-center gap-3 group/btn"
                     >
                        <svg className="w-5 h-5 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        TÉLÉCHARGER_CV
                     </a>
                  </div>
               </div>
            </div>

            {/* Footer Carte */}
            <div className="bg-[#111] border-t border-white/5 p-3 flex justify-between items-center text-[8px] md:text-[9px] font-mono text-gray-600 px-4 md:px-8 italic">
               <span>ID: CV-JK-{new Date().getFullYear()}</span>
               <span>LAST_UPDATE: {new Date().toLocaleDateString()}</span>
            </div>
         </div>
      </div>

      {/* 2. VISUALISATEUR PDF - Adapté pour Mobile */}
      <div className="max-w-5xl mx-auto h-[600px] md:h-[1100px] bg-white/5 rounded-lg overflow-hidden border border-white/10 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-8 bg-[#1a1a1a] flex items-center justify-between px-4 border-b border-white/10 z-20">
            <span className="text-[9px] md:text-[10px] font-mono text-gray-400 truncate pr-4 uppercase">
              PREVIEW_MODE :: CV_JEMUEL_KEOXAY.PDF
            </span>
            <div className="flex gap-1.5">
               <div className="w-2 h-2 rounded-full bg-white/10"></div>
               <div className="w-2 h-2 rounded-full bg-white/10"></div>
            </div>
        </div>
        
        {/* Intégration PDF avec fallback optimisé pour mobiles tactiles */}
        <div className="w-full h-full pt-8 bg-[#0a0a0a]">
          <object 
            data={cvPath} 
            type="application/pdf" 
            className="w-full h-full block"
            aria-label="Aperçu du CV"
          >
              <div className="flex flex-col items-center justify-center h-full text-center px-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">📄</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">Optimisation Mobile</h3>
                  <p className="text-gray-400 mb-8 max-w-sm mx-auto text-sm leading-relaxed">
                      L'aperçu intégré est limité sur certains navigateurs mobiles. Pour une lecture optimale, utilisez le bouton ci-dessous.
                  </p>
                  <a 
                     href={cvPath}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="bg-white/5 border border-white/10 text-primary px-6 py-3 rounded-full hover:bg-primary/10 transition-all font-mono text-xs font-bold"
                  >
                     OUVRIR_DANS_NAVIGATEUR
                  </a>
              </div>
          </object>
        </div>
      </div>
      
    </div>
  );
};

export default CVView;