import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCourseRecommendation = async (userInterest: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The user is interested in "${userInterest}". 
      You are an energetic, slightly quirky AI course advisor for a learning platform called "The Hidden Layer".
      Recommend a tailored learning path of 3 specific steps/topics they should focus on to master this interest using AI.
      Keep the tone fun, neobrutalist, and encouraging. Use emojis. 
      Format the output as a Markdown list. Keep it under 100 words.`,
    });
    return response.text || "Beep boop! My circuits are a bit jammed. Try asking again!";
  } catch (error) {
    console.error("Error fetching recommendation:", error);
    return "Error connecting to the neural net. Please check your API key or try again later.";
  }
};