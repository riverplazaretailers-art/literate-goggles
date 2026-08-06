// ── Email delivery helper ────────────────────────────────────────────────
// DropAI sends campaign emails from the team's platform inbox:
//   dropai-a17893ea@ctomail.io
//
// Real delivery is handled by the platform's email provider. The route
// handler calls sendEmail() which:
//   1. If EMAIL_API_URL is set (e.g. the platform's email send endpoint),
//      POSTs the message and returns the provider result.
//   2. Otherwise it records a *simulated* delivery (marked `simulated: true`)
//      so the UI and API stay fully usable in demos. Wire EMAIL_API_URL +
//      EMAIL_API_TOKEN to switch to real delivery — no other code changes.
//
// Env contract:
//   EMAIL_API_URL    — POST endpoint accepting { from, to, subject, html }
//   EMAIL_API_TOKEN  — optional Bearer token for the endpoint above
//   EMAIL_FROM       — optional; defaults to the team inbox address

export interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
  campaignId?: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
  simulated?: boolean;
}

export const EMAIL_FROM =
  process.env.EMAIL_FROM ?? "dropai-a17893ea@ctomail.io";

/** True when a real email provider endpoint has been configured. */
export const EMAIL_PROVIDER_CONFIGURED = Boolean(process.env.EMAIL_API_URL);

function randomMessageId(): string {
  return `sim_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Send an email from the DropAI inbox.
 * Returns { success: true, messageId } on delivery (real or simulated),
 * or { success: false, error } when delivery fails.
 */
export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const { to, subject, html } = input;

  if (!to || !subject || !html) {
    return { success: false, error: "Missing required field: to, subject or html" };
  }

  // ── Real delivery via configured provider ──
  if (EMAIL_PROVIDER_CONFIGURED) {
    const url = process.env.EMAIL_API_URL!;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15_000);
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.EMAIL_API_TOKEN
              ? { Authorization: `Bearer ${process.env.EMAIL_API_TOKEN}` }
              : {}),
          },
          body: JSON.stringify({ from: EMAIL_FROM, to, subject, html }),
          signal: controller.signal,
        });

        let data: Record<string, unknown> = {};
        try {
          data = (await response.json()) as Record<string, unknown>;
        } catch {
          // Non-JSON response — fall through to status-based handling
        }

        if (response.ok && data.success !== false) {
          return {
            success: true,
            messageId:
              (typeof data.messageId === "string" && data.messageId) ||
              (typeof data.id === "string" && data.id) ||
              randomMessageId(),
            simulated: data.simulated === true,
          };
        }

        return {
          success: false,
          error:
            (typeof data.error === "string" && data.error) ||
            `Email provider responded with HTTP ${response.status}`,
        };
      } finally {
        clearTimeout(timeout);
      }
    } catch (err) {
      return {
        success: false,
        error:
          err instanceof Error && err.name === "AbortError"
            ? "Email provider timed out"
            : err instanceof Error
              ? err.message
              : "Failed to reach email provider",
      };
    }
  }

  // ── Simulated delivery (no provider configured yet) ──
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    success: true,
    messageId: randomMessageId(),
    simulated: true,
  };
}
