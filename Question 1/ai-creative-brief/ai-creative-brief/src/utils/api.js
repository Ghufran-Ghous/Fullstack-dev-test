

import { OpenAI } from "openai";

const client = new OpenAI({ apiKey: process.env.REACT_APP_OPENAI_KEY });

export async function generateCreativeBrief(formData) {
  const prompt = `
  You are a creative director. 
  Based on this campaign brief, generate a structured creative direction as JSON with:
  - title
  - 3 headlines in an array
  - tone
  - channels [{channel: "", budget: %}]
  - key visual direction
  Use formData:

  ${JSON.stringify(formData)}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  return JSON.parse(response.choices[0].message.content);
}