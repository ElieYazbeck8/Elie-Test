
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAdvice = async (query: string, products: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is shopping for limited edition sneakers. Available products: ${JSON.stringify(products)}. 
      User Query: "${query}". 
      Act as a high-end streetwear consultant. Keep the response concise, enthusiastic, and helpful.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my style database. But I'd recommend the Air Jordans for a classic look!";
  }
};
