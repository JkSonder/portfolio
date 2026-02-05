import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { ImageSize } from '../types';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const imageUrl = await generateImage(prompt, size);
      setResult(imageUrl);
    } catch (err: any) {
      setError(err.message || "Erreur systeme.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col h-full">
      {/* Fake Terminal Header */}
      <div className="bg-[#1a1a1a] px-4 py-2 flex items-center gap-2 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        <span className="ml-2 text-xs font-mono text-gray-500">./gemini-img-gen.exe</span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-mono text-white mb-4 flex items-center gap-2">
<<<<<<< HEAD
          <span className="text-primary">&gt;</span> GENERATE_ASSET
=======
          <span className="text-primary">></span> GENERATE_ASSET
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
        </h3>

        <div className="space-y-4 flex-grow">
          <div>
            <label className="text-xs font-mono text-gray-500 mb-1 block">--PROMPT</label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: Server rack in a cyberpunk room, neon lights, 4k..."
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-md p-3 text-sm text-white font-mono focus:border-primary outline-none transition-colors h-24 resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-500 mb-1 block">--RES</label>
            <select 
              value={size}
              onChange={(e) => setSize(e.target.value as ImageSize)}
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-md p-2 text-sm text-white font-mono focus:border-primary outline-none"
            >
              <option value="1K">1024x1024 (1K)</option>
              <option value="2K">2048x2048 (2K)</option>
              <option value="4K">4096x4096 (4K)</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className={`w-full py-3 rounded-md font-mono text-sm font-bold border border-transparent transition-all ${
              loading || !prompt
                ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                : 'bg-primary text-black hover:bg-white hover:border-primary hover:text-primary'
            }`}
          >
            {loading ? '[ PROCESSING... ]' : '[ EXECUTE ]'}
          </button>

          {error && (
            <div className="p-3 bg-red-900/20 border border-red-500/50 rounded text-red-400 text-xs font-mono">
              ERROR: {error}
            </div>
          )}

          {result && (
            <div className="mt-4 border border-white/10 rounded p-1 bg-[#0F0F0F]">
              <img src={result} alt="Généré" className="w-full h-auto rounded-sm mb-2" />
              <a 
                href={result} 
                download="gemini_asset.png"
                className="block text-center text-xs font-mono text-primary hover:underline"
              >
                [ DOWNLOAD_FILE ]
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;