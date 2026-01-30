import { GoogleGenAI } from "@google/genai";
import { ImageSize, AspectRatio } from "../types";

// Helper to manage API Key selection for premium models
export const ensureApiKeySelected = async (): Promise<boolean> => {
  if (window.aistudio) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await window.aistudio.openSelectKey();
      return true; // Assume success after modal, or let the next call fail gracefully
    }
    return true;
  }
  return true; // Fallback for environments without the helper
};

// Image Generation using Nano Banana Pro (gemini-3-pro-image-preview)
export const generateImage = async (prompt: string, size: ImageSize): Promise<string> => {
  await ensureApiKeySelected();
  
  // Re-instantiate to ensure fresh key if just selected
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        imageSize: size,
        aspectRatio: '16:9', // Default landscape for portfolio
      },
    },
  });

  // Extract image
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Aucune image générée dans la réponse.");
};

// Video Generation using Veo (veo-3.1-fast-generate-preview)
export const animateImage = async (
  imageBase64: string, 
  prompt: string, 
  aspectRatio: AspectRatio
): Promise<string> => {
  await ensureApiKeySelected();
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Clean base64 string if it contains metadata header
  const cleanBase64 = imageBase64.split(',')[1] || imageBase64;

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    image: {
      imageBytes: cleanBase64,
      mimeType: 'image/png', // Assuming PNG or JPEG converted to base64
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p', // Standard for fast preview
      aspectRatio: aspectRatio,
    }
  });

  // Poll for completion
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5s between checks
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  
  if (!videoUri) {
    throw new Error("La génération de vidéo a échoué.");
  }

  // Determine API Key to append. 
  // Note: In this specific environment, process.env.API_KEY is available.
  const apiKey = process.env.API_KEY;
  return `${videoUri}&key=${apiKey}`;
};