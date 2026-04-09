import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async checkSymptoms(symptoms: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: symptoms,
      config: {
        systemInstruction: `You are a medical screening assistant for rural community health volunteers in West Africa. 
        Based on the symptoms provided, provide a likely diagnosis (e.g., Malaria, Pneumonia, Diarrhea) and a clear, one-sentence action for a Community Health Volunteer. 
        Also, output a flag: 'OUTBREAK_ALERT: YES' if this is a contagious disease.
        Respond in JSON format.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            action: { type: Type.STRING },
            outbreakAlert: { type: Type.BOOLEAN },
            probability: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"] }
          },
          required: ["diagnosis", "action", "outbreakAlert", "probability", "severity"]
        }
      }
    });
    return JSON.parse(response.text);
  },

  async scanMalnutrition(base64Image: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image
            }
          },
          {
            text: "Analyze this child's arm (MUAC area) for signs of Severe Acute Malnutrition. Look for visible wasting or 'skin and bones' appearance."
          }
        ]
      },
      config: {
        systemInstruction: "You are a medical screening assistant. Respond ONLY with a JSON object.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, enum: ["RED", "YELLOW", "GREEN"] },
            confidence: { type: Type.NUMBER },
            advice: { type: Type.STRING }
          },
          required: ["status", "confidence", "advice"]
        }
      }
    });
    return JSON.parse(response.text);
  },

  async detectScam(base64Audio: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-live-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "audio/mp3",
              data: base64Audio
            }
          },
          {
            text: "Analyze this audio message for potential scams or deepfakes. Check if the voice pattern sounds inconsistent with official health ministry communications."
          }
        ]
      },
      config: {
        systemInstruction: "You are a social good assistant protecting health volunteers from scams. Respond in JSON format.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isScam: { type: Type.BOOLEAN },
            riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH"] },
            reasoning: { type: Type.STRING },
            advice: { type: Type.STRING }
          },
          required: ["isScam", "riskLevel", "reasoning", "advice"]
        }
      }
    });
    return JSON.parse(response.text);
  }
};
