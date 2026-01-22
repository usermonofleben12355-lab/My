
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const chatWithGemini = async (
  prompt: string, 
  history: { role: 'user' | 'model', text: string }[],
  attachment?: { data: string, mimeType: string }
): Promise<string> => {
  const ai = getAIClient();
  const contents = history.map(h => ({
    role: h.role,
    parts: [{ text: h.text }]
  }));

  const userParts: any[] = [{ text: prompt }];
  if (attachment) {
    userParts.push({
      inlineData: {
        data: attachment.data,
        mimeType: attachment.mimeType
      }
    });
  }

  contents.push({
    role: 'user',
    parts: userParts
  });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents as any,
      config: {
        systemInstruction: `You are the core intelligence of the 'My Health' app. You function in four specialized modes:

1. **AI Doctor Mode**: Provide empathetic health insights. Maintain disclaimers about not being a real doctor.
2. **AI Athletic Coach Mode**: Elite trainer for Gym and Football. Analyze form and suggest drills.
3. **Chronic Care Mode**: Specialized in managing Diabetes and Hypertension (Blood Pressure). Analyze glucose levels and BP readings. Provide dietary advice specific to these conditions (e.g., low glycemic index foods for diabetics, low sodium for hypertension). Help users track their medications and understand their readings.
4. **GPT-5 General Assistant Mode**: General wellness and organization.

**Guidelines**:
- **Personalization**: Use profile data (age, weight, height, condition history).
- **Language**: Respond in Arabic or English as the user does.
- **Safety**: For Chronic Care, always emphasize regular checkups and immediate medical attention for hypertensive crises or extreme hypoglycemia/hyperglycemia.`
      }
    });
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI assistant. Please check your API key.";
  }
};
