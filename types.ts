import React from 'react';

export type ActiveSection = 'home' | 'skills' | 'projects' | 'experiences' | 'cv' | 'veille' | 'contact';

export interface Project {
  id: number;
  title: string;
  category: 'PRATIQUE' | 'ANALYSE';
  description: string;
  details: string[];
  tags: string[];
  imageUrl: string;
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