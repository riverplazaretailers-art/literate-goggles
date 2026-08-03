import { NextResponse } from "next/server";
import { mockProducts, type Product } from "@/lib/data";

const VALID_CATEGORIES: Product["category"][] = ["tech", "health", "home"];
const VALID_STATUSES: Product["status"][] = ["active", "draft", "archived"];

/**
 * GET /api/products?category=tech&status=active
 * Returns the product catalog, optionally filtered by category and/or status.
 * Response: { products: Product[], total: number }
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const status = searchParams.get("status");

  let products = mockProducts;

  if (category) {
    if (!VALID_CATEGORIES.includes(category as Product["category"])) {
      return NextResponse.json(
        { error: `Invalid category "${category}". Must be one of: ${VALID_CATEGORIES.join(", ")}` },
        { status: 400 },
      );
    }
    products = products.filter((p) => p.category === category);
  }

  if (status) {
    if (!VALID_STATUSES.includes(status as Product["status"])) {
      return NextResponse.json(
        { error: `Invalid status "${status}". Must be one of: ${VALID_STATUSES.join(", ")}` },
        { status: 400 },
      );
    }
    products = products.filter((p) => p.status === status);
  }

  return NextResponse.json({ products, total: products.length });
}
