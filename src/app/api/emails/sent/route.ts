import { NextResponse } from "next/server";
import { loadSentHistory } from "@/lib/sent-emails";

/**
 * GET /api/emails/sent
 * Returns the recorded send history (newest first).
 * Response: { sent: SentEmail[], total: number }
 */
export async function GET() {
  const sent = await loadSentHistory();
  return NextResponse.json({ sent, total: sent.length });
}
