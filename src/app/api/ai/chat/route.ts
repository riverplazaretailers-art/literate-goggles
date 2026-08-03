import { NextRequest, NextResponse } from "next/server";
import {
  getProductDescription,
  getAdScript,
  getTrendingProducts,
  getAnalyticsInsight,
  getNicheSuggestions,
  getGeneralResponse,
} from "@/lib/ai/prompts";
import { isRealAI, askAI, getSystemPromptForIntent } from "@/lib/ai/openai";

// ── Intent detection from user message ──

interface DetectedIntent {
  type:
    | "product_description"
    | "ad_script"
    | "trending_products"
    | "analytics_insight"
    | "niche_suggestion"
    | "general";
  params: Record<string, string>;
}

function detectIntent(lastMessage: string): DetectedIntent {
  const lower = lastMessage.toLowerCase().trim();

  // ── Niche / Suggest ──
  if (
    /\b(niche|suggest( a| some| me)? (a )?(niche|profitable|business idea))\b/.test(lower) ||
    /\bniche\b/.test(lower)
  ) {
    return { type: "niche_suggestion", params: {} };
  }

  // ── Ad Script ──
  if (
    /\b(ad script|ad copy|tiktok ad|facebook ad|google ad|create an ad|write an ad|ad for)\b/.test(lower) ||
    (lower.includes("ad") && (lower.includes("tiktok") || lower.includes("facebook") || lower.includes("google")))
  ) {
    const platform = lower.includes("tiktok")
      ? "tiktok"
      : lower.includes("facebook") || lower.includes("fb")
        ? "facebook"
        : lower.includes("google")
          ? "google"
          : "tiktok";

    // Extract product name — anything after "for" or "of", or quoted text
    let productName = "";
    const quoteMatch = lastMessage.match(/"([^"]+)"/) || lastMessage.match(/'([^']+)'/);
    if (quoteMatch) {
      productName = quoteMatch[1];
    } else {
      const forMatch = lower.match(/(?:ad (?:script|copy|for)|tiktok ad for|facebook ad for|google ad for)\s+(.+?)(?:$|[.!?])/);
      if (forMatch) productName = forMatch[1].trim();
    }

    return {
      type: "ad_script",
      params: { platform, productName: productName || undefined! },
    };
  }

  // ── Product Description ──
  if (
    /\b(product description|describe|write a description|description for|write about)\b/.test(lower) ||
    (lower.startsWith("describe ") && lower.length > 9)
  ) {
    const productName =
      lastMessage.match(/"([^"]+)"/)?.[1] ||
      lastMessage.match(/'([^']+)'/)?.[1] ||
      lower
        .replace(
          /^(?:describe|write a (?:product )?description for|create a (?:product )?description for|write about|tell me about)\s+/i,
          "",
        )
        .replace(/[.!?]+$/, "")
        .trim();

    const category = lower.includes("tech") || lower.includes("electronic") || lower.includes("gadget")
      ? "tech"
      : lower.includes("health") || lower.includes("fitness") || lower.includes("wellness") || lower.includes("yoga")
        ? "health"
        : lower.includes("home") || lower.includes("kitchen") || lower.includes("decor")
          ? "home"
          : "general";

    return {
      type: "product_description",
      params: { productName: productName || "this product", category },
    };
  }

  // ── Trending Products ──
  if (
    /\b(trending|trend|popular|winning product|what.?s hot|what.?s selling|top product)\b/.test(lower) ||
    lower.includes("find trending") ||
    lower.includes("trending products")
  ) {
    const category = lower.includes("tech")
      ? "tech"
      : lower.includes("health") || lower.includes("fitness") || lower.includes("wellness")
        ? "health"
        : lower.includes("home") || lower.includes("kitchen") || lower.includes("decor")
          ? "home"
          : undefined;

    return { type: "trending_products", params: category ? { category } : {} };
  }

  // ── Analytics Insight ──
  if (
    /\b(analytics|conversion rate|revenue|profit|margin|return rate|average order|aov|traffic channel|analyze|metric)\b/.test(
      lower,
    ) &&
    !lower.includes("product") &&
    !lower.includes("description")
  ) {
    const metric = lower.includes("conversion")
      ? "conversionRate"
      : lower.includes("revenue")
        ? "revenue"
        : lower.includes("profit") || lower.includes("margin")
          ? "profit"
          : lower.includes("return")
            ? "returnRate"
            : lower.includes("aov") || lower.includes("average order")
              ? "averageOrderValue"
              : lower.includes("traffic")
                ? "trafficChannel"
                : "general";

    return { type: "analytics_insight", params: { metric } };
  }

  // ── General ──
  return { type: "general", params: {} };
}

// ── Mock response generation (fallback) ──

function generateMockResponse(intent: DetectedIntent, lastMessage: string): string {
  switch (intent.type) {
    case "product_description":
      return getProductDescription(
        intent.params.productName || undefined,
        intent.params.category || undefined,
      );
    case "ad_script":
      return getAdScript(
        intent.params.productName || undefined,
        intent.params.platform || undefined,
      );
    case "trending_products":
      return getTrendingProducts(intent.params.category || undefined);
    case "analytics_insight":
      return getAnalyticsInsight(intent.params.metric || undefined);
    case "niche_suggestion":
      return getNicheSuggestions();
    case "general":
    default:
      return getGeneralResponse(lastMessage);
  }
}

// ── Route Handler ──

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Support both { messages: [...] } (Vercel AI SDK format) and legacy { message: "..." }
    let lastMessage: string;
    if (body.messages && Array.isArray(body.messages) && body.messages.length > 0) {
      const last = body.messages[body.messages.length - 1];
      lastMessage = typeof last.content === "string" ? last.content : String(last.content || "");
    } else if (typeof body.message === "string") {
      lastMessage = body.message;
    } else {
      return NextResponse.json(
        { error: "Missing messages array or message string" },
        { status: 400 },
      );
    }

    if (!lastMessage.trim()) {
      return NextResponse.json(
        { role: "assistant", content: "I didn't catch that — could you try again?" },
      );
    }

    // Detect intent and generate response
    const intent = detectIntent(lastMessage);
    const useRealAI = isRealAI();
    let responseContent: string;

    if (useRealAI) {
      // Real LLM call — natural latency, so no artificial delay is applied.
      try {
        responseContent = await askAI(getSystemPromptForIntent(intent.type), lastMessage);
      } catch (error) {
        // Rate limit, network error, etc. — fall back to the mock generator
        // for this intent so the user never sees an error.
        console.error("OpenAI request failed, falling back to mock:", error);
        responseContent = generateMockResponse(intent, lastMessage);
      }
    } else {
      responseContent = generateMockResponse(intent, lastMessage);

      // Artificial delay to simulate LLM processing (200–500ms)
      const delay = 200 + Math.floor(Math.random() * 300);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    // Return in Vercel AI SDK-compatible format
    return NextResponse.json({
      role: "assistant",
      content: responseContent,
    });
  } catch (error) {
    console.error("AI chat error:", error);
    return NextResponse.json(
      {
        role: "assistant",
        content:
          "Sorry, I ran into an issue processing your request. Please try again — I'm here to help!",
      },
      { status: 500 },
    );
  }
}
