
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GroundingSource } from '../../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. The app will not function correctly without a valid API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "API_KEY_PLACEHOLDER" });

interface JarvisResponse {
  text: string;
  sources: GroundingSource[];
}

export const getJarvisResponse = async (question: string): Promise<JarvisResponse> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = rawChunks
      .map(chunk => chunk.web)
      .filter((web): web is { uri: string; title: string } => !!web && !!web.uri && !!web.title);

    return { text, sources };

  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    let errorMessage = "I seem to be having trouble connecting to my core systems. Please check the configuration and try again.";
    if(process.env.API_KEY === "API_KEY_PLACEHOLDER" || !process.env.API_KEY) {
        errorMessage = "It appears the API_KEY is missing. Please configure the environment variable to connect to the AI service."
    }
    return {
      text: errorMessage,
      sources: [],
    };
  }
};
