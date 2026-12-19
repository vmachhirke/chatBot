import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:process.env.CHATAPI});


async function main(msg) {
const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: msg,
});
return interaction.output_text;
}
export default main