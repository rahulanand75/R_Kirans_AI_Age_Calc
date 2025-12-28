import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, AgeDetails, PredictionData } from "../types";

export const getFuturePrediction = async (input: UserInput, ageDetails: AgeDetails): Promise<PredictionData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Perform a high-fidelity temporal projection for an individual with the following parameters:
    - Chronological Origin: ${input.dob}
    - Current Biological Age: ${ageDetails.years} solar years
    - Generational Cohort: ${ageDetails.generation}
    - Intellectual Interests: ${input.interests.join(", ")}
    - Aesthetic Preference: ${input.vibe}

    Contextualize the projection within emerging trends: 
    - The advent of Artificial General Intelligence (AGI).
    - Longitudinal life extension (Longevity science).
    - Decentralized autonomous systems.
    - Multi-planetary human expansion.

    Generate a detailed future trajectory in JSON format:
    1. shortTerm: A 10-year outlook focusing on immediate career/lifestyle evolution.
    2. midTerm: A 25-year projection considering mid-life/late-life technological integration.
    3. longTerm: A 50-year legacy projection in a post-singularity world.
    4. techInfluence: How specific technologies (like BCI or CRISPR) will directly alter their daily experience.
    5. careerOutlook: The specific evolution of their work or societal contribution.

    The tone should be sophisticated, analytical, and visionary.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          shortTerm: { type: Type.STRING },
          midTerm: { type: Type.STRING },
          longTerm: { type: Type.STRING },
          techInfluence: { type: Type.STRING },
          careerOutlook: { type: Type.STRING }
        },
        required: ["shortTerm", "midTerm", "longTerm", "techInfluence", "careerOutlook"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Temporal projection engine failed to return data.");
  return JSON.parse(text);
};