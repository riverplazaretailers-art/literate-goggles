import { NextResponse } from "next/server";
import { mockAnalytics } from "@/lib/data";

export async function GET() {
  return NextResponse.json(mockAnalytics);
}
