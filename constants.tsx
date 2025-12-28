
import React from 'react';
import { Generation } from './types';

export const GENERATIONS: Record<Generation, { start: number; end: number; description: string; traits: string[] }> = {
  'Silent': {
    start: 1928,
    end: 1945,
    description: 'The era of resilience and traditional values.',
    traits: ['Hardworking', 'Resilient', 'Loyal', 'Cautious']
  },
  'Boomer': {
    start: 1946,
    end: 1964,
    description: 'Post-war prosperity and cultural shifts.',
    traits: ['Optimistic', 'Work-centric', 'Competitive', 'Independent']
  },
  'Gen X': {
    start: 1965,
    end: 1980,
    description: 'The "Latchkey Kids" who bridges analog and digital.',
    traits: ['Resourceful', 'Skeptical', 'Adaptable', 'Self-reliant']
  },
  'Millennial': {
    start: 1981,
    end: 1996,
    description: 'Digital pioneers who redefined the workforce.',
    traits: ['Tech-savvy', 'Purpose-driven', 'Collaborative', 'Empathetic']
  },
  'Gen Z': {
    start: 1997,
    end: 2012,
    description: 'Digital natives focused on social justice and authenticity.',
    traits: ['Inclusive', 'Pragmatic', 'Digitally fluent', 'Entrepreneurial']
  },
  'Gen Alpha': {
    start: 2013,
    end: 2024,
    description: 'The first generation entirely born in the 21st century.',
    traits: ['Hyper-connected', 'Visual learners', 'Diverse', 'Tech-integrated']
  },
  'Next-Gen': {
    start: 2025,
    end: 2045,
    description: 'The pioneers of the post-AI singularity world.',
    traits: ['AI-Native', 'Globalized', 'Virtual-First', 'Adaptive']
  }
};

export const INTEREST_OPTIONS = [
  'Space Exploration', 'Quantum Computing', 'Sustainability', 'Digital Arts', 
  'Biotech', 'Finance', 'Psychology', 'Music & Media', 'Sports Science'
];

export const VIBE_OPTIONS = [
  'Optimistic Future', 'Dystopian Grit', 'High-Tech Solarpunk', 'Cyberpunk Neon', 'Minimalist Zen'
];
