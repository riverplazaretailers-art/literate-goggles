// ── Sent email history store ─────────────────────────────────────────────
// In-memory history seeded from mockSentEmails, persisted to a JSON file
// (data/sent-emails.json) so sends survive server restarts. The file is
// gitignored — it is runtime state, not source.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { mockSentEmails, type SentEmail } from "@/lib/data";

const HISTORY_FILE = path.join(process.cwd(), "data", "sent-emails.json");

let sentHistory: SentEmail[] = [...mockSentEmails];
let historyLoaded = false;

export async function loadSentHistory(): Promise<SentEmail[]> {
  if (historyLoaded) return sentHistory;
  try {
    const raw = await readFile(HISTORY_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) sentHistory = parsed as SentEmail[];
  } catch {
    // No history file yet — keep the in-memory seed.
  }
  historyLoaded = true;
  return sentHistory;
}

export async function appendSentEmail(sent: SentEmail): Promise<SentEmail[]> {
  sentHistory = [sent, ...sentHistory];
  try {
    await mkdir(path.dirname(HISTORY_FILE), { recursive: true });
    await writeFile(HISTORY_FILE, JSON.stringify(sentHistory, null, 2), "utf-8");
  } catch (err) {
    // Persistence is best-effort; in-memory history still works.
    console.error("[emails] failed to persist sent history:", err);
  }
  return sentHistory;
}
