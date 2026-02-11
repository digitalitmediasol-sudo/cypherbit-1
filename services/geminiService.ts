
import { GoogleGenAI } from "@google/genai";

const CYBERBIT_CONTEXT = `
You are the Cypherbit Smart Assistant. Cypherbit is a leading technology consultancy specializing in:
- Custom Software Development
- Mobile App Development (iOS/Android)
- Web Design & Development
- Cloud Infrastructure & DevOps
- Cybersecurity Solutions
- AI & Data Analytics

Your goal is to help users understand how Cypherbit can help their business. 
Be professional, concise, and helpful. If asked about pricing, suggest scheduling a consultation via the contact section.
`;

export const getSmartResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: CYBERBIT_CONTEXT,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. How else can I help you with Cypherbit's services?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our system is momentarily busy. Please try asking again or use the contact form below.";
  }
};
