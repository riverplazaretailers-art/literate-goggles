"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { Package, TrendingUp, CheckCircle2, FileText, Search, ShoppingCart } from "lucide-react";
import { isLiveOnStripe } from "@/lib/stripe-products";

type Category = "all" | "tech" | "health" | "home";
type Status = "all" | "active" | "draft" | "archived";

interface Product {
  id: string;
  name: string;
  category: "tech" | "health" | "home";
  cost: number;
  price: number;
  margin: number;
  stock: number;
  image: string;
  supplier: string;
  status: "active" | "draft" | "archived";
  createdAt: string;
}

const CATEGORY_TABS: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "tech", label: "Tech" },
  { key: "health", label: "Health" },
  { key: "home", label: "Home" },
];

const STATUS_TABS: { key: Status; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "draft", label: "Draft" },
  { key: "archived", label: "Archived" },
];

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

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<Category>("all");
  const [status, setStatus] = useState<Status>("all");
  const [query, setQuery] = useState("");
  const [supplier, setSupplier] = useState("");

  useEffect(() => {
    setSupplier(new URLSearchParams(window.location.search).get("supplier") ?? "");
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error(`API responded with ${res.status}`);
        const data = await res.json();
        if (!cancelled) setProducts(data.products ?? []);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    const active = products.filter((p) => p.status === "active").length;
    const draft = products.filter((p) => p.status === "draft").length;
    const avgMargin =
      products.length > 0
        ? Math.round((products.reduce((sum, p) => sum + p.margin, 0) / products.length) * 10) / 10
        : 0;
    return { total: products.length, active, draft, avgMargin };
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (status !== "all" && p.status !== status) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      if (supplier && p.supplier !== supplier) return false;
      return true;
    });
  }, [products, category, status, query, supplier]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Products</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {stats.total} products across tech, health, and home — powered by 5 dropshipping suppliers
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
              <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Total Products</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/40">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Active</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{stats.active}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700">
              <FileText className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Draft</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{stats.draft}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/40">
              <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Avg Margin</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{stats.avgMargin}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setCategory(tab.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                category === tab.key
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600",
              )}
            >
              {tab.label}
            </button>
          ))}
          <span className="mx-2 hidden h-5 w-px bg-gray-200 dark:bg-gray-600 lg:block" />
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatus(tab.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                status === tab.key
                  ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-sm text-gray-500 dark:text-gray-400">
              Loading products...
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20 text-sm text-red-600 dark:text-red-400">
              Failed to load products: {error}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-20 text-sm text-gray-500 dark:text-gray-400">
              <Package className="h-8 w-8 text-gray-300 dark:text-gray-600" />
              <p>No products match the current filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:text-gray-400">
                    <th className="px-5 py-3 font-semibold">Product</th>
                    <th className="px-5 py-3 font-semibold">Category</th>
                    <th className="px-5 py-3 font-semibold">Cost</th>
                    <th className="px-5 py-3 font-semibold">Price</th>
                    <th className="px-5 py-3 font-semibold">Margin</th>
                    <th className="px-5 py-3 font-semibold">Stock</th>
                    <th className="px-5 py-3 font-semibold">Supplier</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className={cn(
                        "border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700/60 dark:hover:bg-gray-700/40",
                        isLiveOnStripe(p.id) &&
                          "bg-green-50/50 hover:bg-green-50 dark:bg-green-900/10 dark:hover:bg-green-900/20",
                      )}
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/dashboard/products/${p.id}`}
                            className="font-medium text-gray-900 hover:text-blue-600 dark:text-gray-100 dark:hover:text-blue-400"
                          >
                            {p.name}
                          </Link>
                          {isLiveOnStripe(p.id) && (
                            <span
                              title="Live on Stripe — real payment link active"
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-600 px-2 py-0.5 text-[10px] font-semibold text-white"
                            >
                              <ShoppingCart className="h-3 w-3" />
                              Buy
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{p.id}</p>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={cn(
                            "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
                            CATEGORY_STYLES[p.category],
                          )}
                        >
                          {p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-gray-700 dark:text-gray-300">${p.cost.toFixed(2)}</td>
                      <td
                        className={cn(
                          "px-5 py-3 font-medium",
                          isLiveOnStripe(p.id)
                            ? "text-green-700 dark:text-green-400"
                            : "text-gray-900 dark:text-gray-100",
                        )}
                      >
                        ${p.price.toFixed(2)}
                      </td>
                      <td className="px-5 py-3">
                        <span className="font-medium text-green-600 dark:text-green-400">{p.margin}%</span>
                      </td>
                      <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{p.stock}</td>
                      <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{p.supplier}</td>
                      <td className="px-5 py-3">
                        <span
                          className={cn(
                            "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
                            STATUS_STYLES[p.status],
                          )}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        Showing {filtered.length} of {stats.total} products
      </p>
    </div>
  );
}
