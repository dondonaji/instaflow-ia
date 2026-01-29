import { GoogleGenAI, Type } from "@google/genai";
import { Slide } from "../types";

// Helper to get client safely
const getClient = () => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI generation will be disabled.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateOptimizedSlides = async (rawText: string): Promise<string[]> => {
  if (!rawText.trim()) return [];

  // Initialize client lazily
  const ai = getClient();
  if (!ai) {
    // Fallback immediately if no key
    // Mock delay to simulate work
    await new Promise(r => setTimeout(r, 1000));
    return rawText.split('\n\n').filter(s => s.trim().length > 0);
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite-preview", // Updated to latest lite model for speed/cost
      contents: `
        You are an expert social media strategist specializing in Instagram Carousels. 
        Analyze the provided text and restructure it into a highly engaging, viral-ready carousel format.
        
        Rules:
        1. Slide 1 MUST be a "Hook" - short, punchy, and intriguing (under 10 words).
        2. Middle slides should deliver value, education, or storytelling. Split long paragraphs into digestible chunks.
        3. The final slide MUST be a Call to Action (CTA).
        4. Max 10 slides.
        5. Keep text per slide concise (ideally < 30 words) for maximum readability.
        
        Input Text: "${rawText}"
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slides: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of strings, where each string is the text content for one slide."
            }
          },
          required: ["slides"]
        }
      }
    });

    const jsonResponse = JSON.parse(response.text || "{\"slides\": []}");
    // Ensure we have at least some slides, otherwise fallback
    if (!jsonResponse.slides || jsonResponse.slides.length === 0) throw new Error("Empty AI response");

    return jsonResponse.slides;

  } catch (error) {
    console.error("Error generating slides with Gemini:", error);
    // Fallback: simple split if AI fails
    return rawText.split('\n\n').filter(s => s.trim().length > 0);
  }
};
