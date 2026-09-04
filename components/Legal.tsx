import React from 'react';

const Legal: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 pb-24 font-mono bg-black text-gray-400">
      <div className="max-w-4xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="mb-10 border-b border-white/10 pb-6">
          <h2 className="text-2xl md:text-4xl font-bold text-white uppercase italic tracking-tighter">
            &gt; SYSTEM_LOG : <span className="text-[#00ff94]">MENTIONS_LÉGALES</span>
          </h2>
          <p className="text-gray-500 text-[10px] mt-2 uppercase tracking-[0.2em]">
            STATUS: COMPLIANT | REGION: FRANCE | BUILD: {new Date().getFullYear()}
          </p>
        </div>

        <div className="space-y-10 text-sm leading-relaxed">
          <section>
            <h3 className="text-[#00ff94] text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-white opacity-30">01.</span> ÉDITEUR_DU_SITE
            </h3>
            <div className="bg-[#111] p-5 rounded border border-white/5 space-y-2 text-gray-300">
              <p>PROPRIÉTAIRE : Jemuel Keoxay</p>
              <p>DOMICILIATION : Torcy (77200), France</p>
              <p>CONTACT : keoxayjemuel@gmail.com</p>
            </div>
          </section>

          <section>
            <h3 className="text-[#00ff94] text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-white opacity-30">02.</span> HÉBERGEMENT
            </h3>
            <div className="bg-[#111] p-5 rounded border border-white/5 text-gray-300">
              <p>SOCIÉTÉ : Vercel Inc.</p>
              <p>ADRESSE : 440 N Barranca Ave #4133, Covina, CA 91723, USA</p>
            </div>
          </section>

          <section>
            <h3 className="text-[#00ff94] text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-white opacity-30">03.</span> PROTECTION_DONNÉES
            </h3>
            <div className="bg-green-500/5 border border-green-500/20 p-5 rounded text-green-400/80">
              <p>Ce site ne collecte aucune donnée personnelle et n'utilise aucun cookie de traçage.</p>
            </div>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-[10px] text-gray-600 flex justify-between">
          <span>SHA256: 8f92b...legal_file</span>
          <span>© {new Date().getFullYear()} J.KEOXAY</span>
        </div>
      </div>
    </div>
  );
};

export default Legal;