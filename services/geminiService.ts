
import { GoogleGenAI } from "@google/genai";

export class NetworkingTutor {
  private ai: GoogleGenAI;
  private modelName = 'gemini-3-flash-preview';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async askQuestion(question: string, context?: string) {
    const systemInstruction = `
      You are an expert Network Engineer and Teacher called 'NetGuide'.
      Your goal is to explain networking concepts clearly and visually.
      Use analogies where possible (e.g., comparing IP addresses to house addresses).
      Keep explanations concise but technically accurate.
      Current Context: ${context || 'General Networking Concepts'}
      If the user asks something unrelated to networking, politely redirect them back to networking.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: question,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "There was an error connecting to my knowledge base. Please try again.";
    }
  }

  async explainPacketJourney(step: string) {
    const prompt = `Explain in one sentence what happens to a packet during the '${step}' phase of a network request.`;
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: prompt,
      });
      return response.text;
    } catch {
      return "Processing packet...";
    }
  }
}
