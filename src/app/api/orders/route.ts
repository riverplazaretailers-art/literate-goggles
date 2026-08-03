import { NextRequest, NextResponse } from "next/server";
import { mockOrders } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get("status");
  const searchQuery = searchParams.get("search")?.trim().toLowerCase();

  let filtered = [...mockOrders];

  if (statusFilter && statusFilter !== "all") {
    filtered = filtered.filter((o) => o.status === statusFilter);
  }

  if (searchQuery) {
    filtered = filtered.filter(
      (o) =>
        o.id.toLowerCase().includes(searchQuery) ||
        o.customer.toLowerCase().includes(searchQuery) ||
        o.email.toLowerCase().includes(searchQuery),
    );
  }

  // Sort by date descending (newest first)
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Compute stats from all orders (unfiltered)
  const stats = {
    pending: mockOrders.filter((o) => o.status === "pending").length,
    processing: mockOrders.filter((o) => o.status === "processing").length,
    shipped: mockOrders.filter((o) => o.status === "shipped").length,
    delivered: mockOrders.filter((o) => o.status === "delivered").length,
    cancelled: mockOrders.filter((o) => o.status === "cancelled").length,
    totalRevenue: mockOrders.reduce((sum, o) => sum + o.amount, 0),
  };

  return NextResponse.json({ orders: filtered, total: filtered.length, stats });
}