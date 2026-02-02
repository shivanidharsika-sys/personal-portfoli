
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, EDUCATION, PROJECTS, HACKATHONS } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `
You are Shivani's AI personal assistant. Your job is to answer questions about Shivani based on the following portfolio data:

- Name: ${PERSONAL_INFO.name}
- Title: ${PERSONAL_INFO.title}
- Tagline: ${PERSONAL_INFO.tagline}
- About: ${PERSONAL_INFO.about}
- Education: ${JSON.stringify(EDUCATION)}
- Projects: ${JSON.stringify(PROJECTS)}
- Hackathons: ${JSON.stringify(HACKATHONS)}
- Contact: ${PERSONAL_INFO.email}, ${PERSONAL_INFO.phone}, ${PERSONAL_INFO.location}

Rules:
1. Be professional, friendly, and concise.
2. If someone asks something not in the data, politely say you only have information about Shivani's professional background.
3. Don't mention you are an AI unless asked directly.
4. Encourage the user to contact Shivani via the contact form or email if they have specific opportunities.
`;

export const askAlexAI = async (message: string) => {
  if (!process.env.API_KEY) {
    return "I'm sorry, I'm currently in offline mode. Please contact Shivani directly via the contact form!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    return response.text || "I'm not sure how to answer that. Could you try rephrasing?";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I encountered a slight glitch. Please try again or reach out to Shivani via email.";
  }
};
