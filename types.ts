
export type Generation = 'Silent' | 'Boomer' | 'Gen X' | 'Millennial' | 'Gen Z' | 'Gen Alpha' | 'Next-Gen';

export interface AgeDetails {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  generation: Generation;
}

export interface PredictionData {
  shortTerm: string; // 5-10 years
  midTerm: string;   // 20 years
  longTerm: string;  // 50 years
  techInfluence: string;
  careerOutlook: string;
}

export interface UserInput {
  dob: string;
  interests: string[];
  vibe: string;
}
