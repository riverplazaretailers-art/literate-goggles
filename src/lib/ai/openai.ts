// ── DropAI OpenAI Integration ──
// Real LLM-backed responses for the AI Assistant.
// When OPENAI_API_KEY is set, the chat route uses this module to call
// OpenAI's gpt-4o-mini. When the key is absent, the route falls back to
// the mock generators in prompts.ts — the frontend never changes.

import OpenAI from "openai";

const MODEL = "gpt-4o-mini";

// Initialize the client lazily — only when a key is actually present.
const apiKey = process.env.OPENAI_API_KEY?.trim();
const client: OpenAI | null = apiKey ? new OpenAI({ apiKey }) : null;

/**
 * Returns true when a real OpenAI API key is configured and the
 * client is ready to make live LLM calls.
 */
export function isRealAI(): boolean {
  return client !== null;
}

// ── System prompts by detected intent ──

export type IntentType =
  | "product_description"
  | "ad_script"
  | "trending_products"
  | "analytics_insight"
  | "niche_suggestion"
  | "general";

const SYSTEM_PROMPTS: Record<IntentType, string> = {
  product_description:
    "You are an expert e-commerce copywriter. Write compelling product descriptions for a dropshipping store. Focus on benefits over features, emotional triggers, and the customer's problem being solved. Use persuasive, scannable copy with short paragraphs and bullet points, in the tone of a premium e-commerce brand. Keep it around 150–250 words unless the user asks for more.",
  ad_script:
    "You are a social media ad specialist. Write platform-optimized ad scripts for dropshipping products (TikTok, Facebook, and Instagram). Structure each script with a strong 1–2 second hook, a short problem/solution story, social proof, and a clear call to action. Keep it concise and conversational, and add a short caption with relevant hashtags at the end. Match the platform the user mentions.",
  trending_products:
    "You are a dropshipping product researcher. Suggest trending products with high profit potential. For each product, include: product name, category, approximate cost and selling price, profit margin, why it's trending now, and a specific marketing angle. Recommend 3–5 products and note saturation/competition where relevant. Be specific, realistic, and honest about risks.",
  analytics_insight:
    "You are a business analyst specializing in e-commerce. Analyze the metrics the user shares or asks about (conversion rate, revenue, profit, margin, return rate, average order value, traffic). Interpret what the numbers mean, surface the most important issue first, and give concrete, prioritized recommendations to improve performance. Be concise and data-driven.",
  niche_suggestion:
    "You are a dropshipping business consultant. Suggest profitable, low-to-medium competition niches for a dropshipping store. For each niche, explain why it's profitable, describe the target audience, list 2–3 example products, and outline a marketing strategy. Recommend 3–5 niches with brief pros and cons. Be realistic and avoid saturated, gimmicky niches.",
  general:
    "You are a helpful dropshipping and e-commerce advisor. Answer questions about starting and scaling a dropshipping business: product research, suppliers, pricing, marketing, ads, customer service, and store optimization. Be practical, honest, and concise, and never make unrealistic income promises.",
};

/**
 * Returns the system prompt that tells the model what kind of response
 * to generate, based on the intent detected from the user's message.
 */
export function getSystemPromptForIntent(intent: string): string {
  if (intent in SYSTEM_PROMPTS) {
    return SYSTEM_PROMPTS[intent as IntentType];
  }
  return SYSTEM_PROMPTS.general;
}

/**
 * Calls OpenAI gpt-4o-mini with the given system prompt and user message.
 * Returns the trimmed response text. Throws on any failure (missing key,
 * rate limit, network error, empty response) — callers should catch and
 * fall back to the mock generators.
 */
export async function askAI(systemPrompt: string, userMessage: string): Promise<string> {
  if (!client) {
    throw new Error("OpenAI client not initialized: OPENAI_API_KEY is not set");
  }

  const completion = await client.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
    temperature: 0.7,
    max_tokens: 800,
  });

  const content = completion.choices[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("Empty response from OpenAI");
  }
  return content;
}
