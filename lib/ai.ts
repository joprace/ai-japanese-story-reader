import OpenAI from "openai";

/**
 * Single place where the AI provider is configured.
 *
 * To swap providers later (Anthropic, local model, etc.), you only need to
 * change this file's `getAIClient()` + `chatComplete()` implementation —
 * nothing else in the app talks to the AI SDK directly.
 */

let client: OpenAI | null = null;

export function getAIClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "Missing OPENAI_API_KEY. Add it to your .env.local file (see .env.local.example)."
      );
    }
    client = new OpenAI({ apiKey });
  }
  return client;
}

export const AI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

interface ChatCompleteOptions {
  system: string;
  user: string;
  temperature?: number;
  jsonMode?: boolean;
}

/**
 * Thin wrapper around a single-turn chat completion. Kept intentionally
 * simple (no streaming, no multi-turn history) since every AI call in this
 * app — story generation, regeneration, and tutor Q&A — is one prompt in,
 * one answer out.
 */
export async function chatComplete({
  system,
  user,
  temperature = 0.8,
  jsonMode = false,
}: ChatCompleteOptions): Promise<string> {
  const ai = getAIClient();

  const response = await ai.chat.completions.create({
    model: AI_MODEL,
    temperature,
    response_format: jsonMode ? { type: "json_object" } : undefined,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("The AI did not return any content.");
  }
  return content;
}
