
import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, AgeDetails, PredictionData } from "../types";

export const getFuturePrediction = async (input: UserInput, ageDetails: AgeDetails): Promise<PredictionData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze this individual for a sophisticated future prediction report:
    - Date of Birth: ${input.dob}
    - Current Age: ${ageDetails.years} years old
    - Generation: ${ageDetails.generation}
    - Interests: ${input.interests.join(", ")}
    - Preferred Vibe: ${input.vibe}

    Based on current technological trends (AI, biotech, climate change, space travel) and their generational characteristics, predict their future trajectory.
    Provide a detailed outlook for:
    1. Short Term (Next 10 years)
    2. Mid Term (Next 25 years)
    3. Long Term (Next 50 years)
    4. Tech Influence on their specific lifestyle.
    5. Career/Social outlook.

    Format the response as JSON.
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
  if (!text) throw new Error("No prediction received from AI.");
  return JSON.parse(text);
};
