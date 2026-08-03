import { NextRequest, NextResponse } from "next/server";
import { mockSuppliers } from "@/lib/data";

export async function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get("status");
  const suppliers = status === "connected" || status === "disconnected"
    ? mockSuppliers.filter((supplier) => supplier.status === status)
    : mockSuppliers;

  const stats = {
    total: mockSuppliers.length,
    connected: mockSuppliers.filter((supplier) => supplier.status === "connected").length,
    disconnected: mockSuppliers.filter((supplier) => supplier.status === "disconnected").length,
    totalProducts: mockSuppliers.reduce((sum, supplier) => sum + supplier.products, 0),
  };

  return NextResponse.json({ suppliers, stats });
}
