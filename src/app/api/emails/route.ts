import { NextRequest, NextResponse } from "next/server";
import {
  mockEmailCampaigns,
  type SentEmail,
} from "@/lib/data";
import { sendEmail, EMAIL_FROM } from "@/lib/email";
import { appendSentEmail } from "@/lib/sent-emails";

// ── Placeholder fill for test sends ──────────────────────────────────────
const PLACEHOLDER_VALUES: Record<string, string> = {
  customer_name: "Test Customer",
  your_name: "DropAI Store Team",
  platform_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app",
  dashboard_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/dashboard",
  order_id: "ORD-1042",
  order_total: "$27.99",
  item_price: "$24.99",
  quantity: "1",
  product_name: "AeroShield Shockproof Phone Case",
  product_category: "Tech Accessories",
  tracking_number: "1Z999AA10123456784",
  tracking_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/orders",
  order_status_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/orders",
  carrier_name: "FastShip Express",
  estimated_delivery: "3–5 business days",
  shipping_address: "123 Commerce St, San Francisco, CA 94102",
  cart_total: "$39.98",
  cart_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/checkout",
  free_shipping_threshold: "$35",
  discount_code: "DROP10",
  supplier_name: "AliExpress Fulfillment",
  supplier_contact_name: "Alex Chen",
  unsubscribe_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/unsubscribe",
  preferences_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app/preferences",
  calendar_url: "https://7faec6f8247c37251c779433d4fab6c2.ctonew.app",
};

function fillPlaceholders(text: string): string {
  return text.replace(/\{\{([a-z_]+)\}\}/g, (match, key: string) => {
    return PLACEHOLDER_VALUES[key] ?? match;
  });
}

// ── GET /api/emails ──────────────────────────────────────────────────────
// Returns all email campaign templates (unchanged from the original).
// Response: { campaigns: EmailCampaign[], total: number }
export async function GET() {
  return NextResponse.json({
    campaigns: mockEmailCampaigns,
    total: mockEmailCampaigns.length,
  });
}

// ── POST /api/emails ─────────────────────────────────────────────────────
// Sends a campaign test email from the team inbox
// (dropai-a17893ea@ctomail.io) to an arbitrary recipient.
// Body: { campaignId: string, to: string, subject?: string, body?: string }
// Response: { success: true, messageId, sent, from } | { success: false, error }
export async function POST(request: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const campaignId = typeof payload.campaignId === "string" ? payload.campaignId : "";
  const to = typeof payload.to === "string" ? payload.to.trim() : "";
  const subjectOverride =
    typeof payload.subject === "string" ? payload.subject.trim() : "";
  const bodyOverride = typeof payload.body === "string" ? payload.body : "";

  // ── Validation ──
  const campaign = mockEmailCampaigns.find((c) => c.id === campaignId);
  if (!campaign) {
    return NextResponse.json(
      { success: false, error: `Unknown campaignId: ${campaignId}` },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid recipient email address" },
      { status: 400 }
    );
  }

  const subject = fillPlaceholders(subjectOverride || campaign.subject);
  const html = fillPlaceholders(bodyOverride || campaign.body);

  // ── Send ──
  const result = await sendEmail({ to, subject, html, campaignId });

  const sent: SentEmail = {
    id: `snd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    campaignId: campaign.id,
    campaignName: campaign.name,
    to,
    subject,
    sentAt: new Date().toISOString(),
    status: result.success ? "sent" : "failed",
    simulated: result.simulated,
    messageId: result.messageId,
    error: result.error,
  };

  await appendSentEmail(sent);

  if (!result.success) {
    return NextResponse.json(
      { success: false, error: result.error ?? "Email delivery failed", sent },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    messageId: result.messageId,
    simulated: result.simulated ?? false,
    from: EMAIL_FROM,
    sent,
  });
}
