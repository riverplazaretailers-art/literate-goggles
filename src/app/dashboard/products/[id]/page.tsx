"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, ArrowRight, Package, DollarSign, TrendingUp, Boxes, Truck, CalendarDays, Tag, RefreshCw, CheckCircle2, ExternalLink } from "lucide-react";
import type { Product } from "@/lib/data";
import { getStripeProduct } from "@/lib/stripe-products";

const CATEGORY_STYLES: Record<string, string> = {
  tech: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  health: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  home: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  draft: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
  archived: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  // Accept both the full mock ID ("prod-001") and the numeric shorthand ("1").
  const id = params.id.startsWith("prod-") ? params.id : `prod-${params.id.padStart(3, "0")}`;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error(`API responded with ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setProduct((data.products ?? []).find((p: Product) => p.id === id) ?? null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load product");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="h-72 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="space-y-6">
        <Link
          href="/dashboard/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <RefreshCw className="h-8 w-8 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-red-600 dark:text-red-400">
              {error ? `Failed to load product: ${error}` : "Product not found."}
            </p>
            <Link
              href="/dashboard/products"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Browse products
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const profit = Math.round((product.price - product.cost) * 100) / 100;
  const stripe = getStripeProduct(product.id);

  const stats = [
    { label: "Cost", value: `$${product.cost.toFixed(2)}`, icon: DollarSign, color: "text-gray-600 dark:text-gray-300", bg: "bg-gray-100 dark:bg-gray-700" },
    { label: "Price", value: `$${product.price.toFixed(2)}`, icon: Tag, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/40" },
    { label: "Profit per Unit", value: `$${profit.toFixed(2)}`, icon: TrendingUp, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/40" },
    { label: "Margin", value: `${product.margin}%`, icon: TrendingUp, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-900/40" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/dashboard/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to products
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-100">{product.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-400 dark:text-gray-500">{product.id}</span>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${CATEGORY_STYLES[product.category]}`}
            >
              {product.category}
            </span>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[product.status]}`}
            >
              {product.status}
            </span>
          </div>
        </div>
        <div className="hidden sm:block">
          <img
            src={product.image}
            alt={product.name}
            className="h-24 w-24 rounded-xl border border-gray-200 bg-gray-100 object-contain p-2 dark:border-gray-700 dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Live on Stripe CTA */}
      {stripe && (
        <div className="flex flex-col gap-4 rounded-xl border border-green-300 bg-green-50 p-5 dark:border-green-800 dark:bg-green-900/20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-600 text-white">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <span className="inline-block rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                Live on Stripe
              </span>
              <p className="mt-1.5 text-sm text-gray-700 dark:text-gray-300">
                This product has a real Stripe payment link and is ready to sell. Customers pay{" "}
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  ${stripe.price.toFixed(2)}
                </span>{" "}
                via Stripe Checkout.
              </p>
            </div>
          </div>
          <a
            href={stripe.paymentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 sm:w-auto"
          >
            Buy Now
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      )}

      {/* Key numbers */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.bg}`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Details */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="text-gray-500 dark:text-gray-400">Supplier cost</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">${product.cost.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="text-gray-500 dark:text-gray-400">Selling price</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">${product.price.toFixed(2)}</span>
            </div>
            {stripe && (
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
                <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                  Stripe live price
                  <ExternalLink className="h-3 w-3 text-gray-400" />
                </span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  ${stripe.price.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="text-gray-500 dark:text-gray-400">Profit (price − cost)</span>
              <span className="font-semibold text-green-600 dark:text-green-400">${profit.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 dark:text-gray-400">Margin</span>
              <span className="font-semibold text-purple-600 dark:text-purple-400">{product.margin}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Fulfillment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Truck className="h-4 w-4" /> Supplier
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{product.supplier}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Boxes className="h-4 w-4" /> Stock on hand
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{product.stock} units</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Package className="h-4 w-4" /> Product ID
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{product.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <CalendarDays className="h-4 w-4" /> Listed
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {new Date(product.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
