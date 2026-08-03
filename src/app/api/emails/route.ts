import { NextResponse } from "next/server";
import { mockEmailCampaigns } from "@/lib/data";

/**
 * GET /api/emails
 * Returns all email campaign templates.
 * Response: { campaigns: EmailCampaign[], total: number }
 */
export async function GET() {
  return NextResponse.json({
    campaigns: mockEmailCampaigns,
    total: mockEmailCampaigns.length,
  });
}
