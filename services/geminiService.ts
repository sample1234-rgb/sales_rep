
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResponse } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      description: 'The category of the ticket. One of: Technical Issue, Billing Issue, Account Management, General Inquiry.',
    },
    summary: {
      type: Type.STRING,
      description: 'A concise summary of the customer\'s problem.',
    },
    draft_response: {
      type: Type.STRING,
      description: 'A helpful, empathetic draft response to the customer, using the provided knowledge base.',
    },
  },
  required: ['category', 'summary', 'draft_response'],
};

export const analyzeTicket = async (ticketText: string): Promise<AnalysisResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: ticketText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      throw new Error("Received an empty response from the AI. The prompt might be too restrictive or the content was filtered.");
    }

    const parsedResponse = JSON.parse(jsonText);
    return parsedResponse as AnalysisResponse;
  } catch (error) {
    console.error("Error analyzing ticket:", error);
    if (error instanceof Error && error.message.includes('json')) {
         throw new Error("Failed to parse the AI's response. The AI may have returned an invalid format.");
    }
    throw new Error(`An error occurred while communicating with the AI service: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};
