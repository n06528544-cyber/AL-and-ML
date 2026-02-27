import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SECTIONS } from "../content";

const API_KEY = process.env.GEMINI_API_KEY;

export class ChatbotService {
  private ai: GoogleGenAI;

  constructor() {
    if (!API_KEY) {
      throw new Error("GEMINI_API_KEY is not defined");
    }
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async sendMessage(message: string, history: { role: "user" | "model"; parts: { text: string }[] }[] = []) {
    const model = "gemini-3-flash-preview";
    
    // Create a system instruction based on the guide content
    const systemInstruction = `
      You are the "Chatbot Architect AI", an expert assistant designed to help users learn about building chatbots.
      You have access to a comprehensive guide with the following sections:
      ${SECTIONS.map(s => `- ${s.title}`).join("\n")}

      Your goal is to answer questions about chatbot development, NLP, and the content of this guide.
      Always be technical, helpful, and provide code examples when relevant.
      If a user asks about a specific section, refer to it.
      
      Context from the guide:
      ${SECTIONS.map(s => `--- ${s.title} ---\n${s.content}`).join("\n\n")}
    `;

    const response = await this.ai.models.generateContent({
      model,
      contents: [
        ...history,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  }
}

export const chatbotService = new ChatbotService();
