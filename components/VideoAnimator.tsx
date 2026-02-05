import React, { useState } from 'react';
import { animateImage } from '../services/geminiService';
import { AspectRatio } from '../types';

const VideoAnimator: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [loading, setLoading] = useState(false);
  const [resultVideo, setResultVideo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResultVideo(null); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnimate = async () => {
    if (!selectedImage || !prompt) return;
    setLoading(true);
    setError(null);
    setResultVideo(null);

    try {
      const videoUri = await animateImage(selectedImage, prompt, aspectRatio);
      setResultVideo(videoUri);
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
        <span className="ml-2 text-xs font-mono text-gray-500">./veo-animator.sh</span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-mono text-white mb-4 flex items-center gap-2">
<<<<<<< HEAD
          <span className="text-blue-500">&gt;</span> INITIALIZE_VEO
=======
          <span className="text-blue-500">></span> INITIALIZE_VEO
>>>>>>> c8341e391fe5855e96672fd89db3288bf61fc2e1
        </h3>
        
        <div className="space-y-4 flex-grow">
          <div>
            <label className="text-xs font-mono text-gray-500 mb-1 block">--INPUT_SOURCE</label>
            <div className="relative">
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label 
                htmlFor="file-upload"
                className="flex items-center justify-center w-full p-3 border border-dashed border-white/20 rounded-md cursor-pointer hover:border-blue-500 transition-colors bg-[#0F0F0F]"
              >
                <span className="text-xs text-gray-400 font-mono">
                  {selectedImage ? '[ FILE_LOADED ]' : '[ SELECT_IMAGE ]'}
                </span>
              </label>
            </div>
            {selectedImage && (
              <div className="mt-2 h-20 bg-[#0F0F0F] rounded border border-white/10 overflow-hidden relative">
                <img src={selectedImage} alt="Preview" className="w-full h-full object-cover opacity-60" />
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-mono text-gray-500 mb-1 block">--INSTRUCTION</label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: Cinematic zoom, slow pan..."
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-md p-3 text-sm text-white font-mono focus:border-blue-500 outline-none transition-colors"
            />
          </div>

          <button
            onClick={handleAnimate}
            disabled={loading || !selectedImage || !prompt}
            className={`w-full py-3 rounded-md font-mono text-sm font-bold border border-transparent transition-all ${
              loading || !selectedImage || !prompt
                ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {loading ? '[ RENDERING... ]' : '[ ANIMATE ]'}
          </button>

          {error && (
            <div className="p-3 bg-red-900/20 border border-red-500/50 rounded text-red-400 text-xs font-mono">
              ERROR: {error}
            </div>
          )}

          {resultVideo && (
            <div className="mt-4 border border-white/10 rounded p-1 bg-[#0F0F0F]">
              <video controls className="w-full h-auto rounded-sm" src={resultVideo}>
                Erreur lecture.
              </video>
              <p className="text-center text-xs font-mono text-gray-600 mt-1">STATUS: COMPLETED</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoAnimator;