import Anthropic from "@anthropic-ai/sdk";
import { buildPrompt } from "../prompts/lead.prompt";

if (!process.env.CLAUDE_API_KEY) {
  throw new Error("CLAUDE_API_KEY is missing.");
}

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export const extractCRMRecords = async (
  rows: { [key: string]: string }[],
): Promise<any> => {
  const prompt = buildPrompt(rows);

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    temperature: 0,
    system: "You are an expert CRM parser. Return ONLY valid JSON.",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text = response.content
    .filter((item) => item.type === "text")
    .map((item) => item.text)
    .join("");

  return JSON.parse(text);
};
