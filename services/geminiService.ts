
import { GoogleGenAI } from "@google/genai";
import { Professional } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAiRecommendations = async (userQuery: string, professionals: Professional[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is looking for: "${userQuery}". 
      Here is our list of professionals: ${JSON.stringify(professionals.map(p => ({
        id: p.id,
        name: p.name,
        profession: p.profession,
        specialization: p.specialization,
        bio: p.bio
      })))}. 
      Recommend the best 2-3 professionals and explain why in a short, friendly message. 
      Return the response in a natural conversational tone.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return "I'm having trouble connecting to my AI brain right now, but you can browse the filtered list below!";
  }
};

export const parseCsvData = (csvText: string): Partial<Professional>[] => {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  return lines.slice(1).filter(line => line.trim()).map(line => {
    const values = line.split(',').map(v => v.trim());
    const obj: any = {};
    headers.forEach((header, i) => {
      obj[header] = values[i];
    });
    return obj;
  });
};
