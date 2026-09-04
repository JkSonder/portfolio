import React from 'react';

// On ajoute 'legal' à la fin de la liste des sections autorisées
export type ActiveSection = 'home' | 'skills' | 'projects' | 'experiences' | 'cv' | 'veille' | 'contact' | 'legal';

export interface Project {
  id: number;
  title: string;
  category: 'PRATIQUE' | 'ANALYSE' | 'DÉPLOIEMENT' | 'DÉVELOPPEMENT' | 'SUPERVISION' | 'RÉSEAU' | 'SYSTÈME';
  context: 'PRO' | 'SCOLAIRE' | 'PERSO';
  isStage?: boolean; // Nouveau champ pour afficher le badge STAGE
  schoolYear?: 1 | 2; // Année scolaire (1ère ou 2ème année)
  description: string;
  details: string[];
  tags: string[];
  imageUrl: string;
  projectUrl?: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  type: string;
  description: string;
  logo?: string;
  logoBg?: string;
  reportUrl?: string; // Champ pour les rapports de stage
}

export interface Skill {
  category: string;
  items: string[];
  icon: React.ReactNode;
}

export type AspectRatio = '16:9' | '9:16';
export type ImageSize = '1K' | '2K' | '4K';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}