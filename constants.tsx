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
    description: 'Architects of post-war prosperity and cultural shifts.',
    traits: ['Optimistic', 'Work-centric', 'Competitive', 'Independent']
  },
  'Gen X': {
    start: 1965,
    end: 1980,
    description: 'The "Bridge Generation" who navigated the analog-to-digital shift and pioneered personal computing.',
    traits: ['Hyper-Independent', 'Pragmatic', 'Skeptical', 'Technological Translators']
  },
  'Millennial': {
    start: 1981,
    end: 1996,
    description: 'Digital pioneers who redefined global connectivity and the modern workforce.',
    traits: ['Tech-savvy', 'Purpose-driven', 'Collaborative', 'Empathetic']
  },
  'Gen Z': {
    start: 1997,
    end: 2012,
    description: 'Digital natives focused on social justice, authenticity, and fluid identity.',
    traits: ['Inclusive', 'Pragmatic', 'Digitally fluent', 'Entrepreneurial']
  },
  'Gen Alpha': {
    start: 2013,
    end: 2024,
    description: 'The first generation to grow up entirely in the age of AI and spatial computing.',
    traits: ['AI-Native', 'Spatial-Fluent', 'Algorithmic-Thinking', 'Global-Citizens']
  },
  'Next-Gen': {
    start: 2025,
    end: 2045,
    description: 'The pioneers of a post-AGI singularity world, where the boundaries between biology and technology blur.',
    traits: ['Neural-Ready', 'Synthetic-First', 'Quantum-Intuitive', 'Post-Scarcity Mindset']
  }
};

export const INTEREST_OPTIONS = [
  'Space Exploration', 'Quantum Computing', 'Sustainability', 'Digital Arts', 
  'Biotech', 'Finance', 'Psychology', 'Music & Media', 'Sports Science',
  'Robotics', 'Neuroscience', 'Virtual Architecture'
];

export const VIBE_OPTIONS = [
  'Optimistic Future', 'Dystopian Grit', 'High-Tech Solarpunk', 'Cyberpunk Neon', 'Minimalist Zen'
];