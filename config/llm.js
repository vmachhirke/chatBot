import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({ apiKey: process.env.CHATAPI });

async function mainLLM(history) {
    // DB wala format -> interactions API wala format
    const input = history.map((m) => ({
        type: m.role === "user" ? "user_input" : "model_output",
        content: [{ type: "text", text: m.parts[0].text }]
    }));

    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        store: false,   // history hum khud bhej rahe hain
        input
    });

    return interaction.output_text;
}

export default mainLLM;