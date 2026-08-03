"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { ShoppingCart, Clock, Truck, CheckCircle2, XCircle, Search, ArrowUpDown, Eye } from "lucide-react";

type Status = "all" | "pending" | "processing" | "shipped" | "delivered" | "cancelled";

interface OrderItem {
  productName: string;
  productId: string;
  quantity: number;
  price: number;
}

interface ShippingAddress {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  productId: string;
  amount: number;
  profit: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  address: ShippingAddress;
}

interface Stats {
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
  totalRevenue: number;
}

const STATUS_TABS: { key: Status; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
];

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  delivered: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const STAT_CARD_ICONS: Record<string, typeof ShoppingCart> = {
  total: ShoppingCart,
  pending: Clock,
  processing: ShoppingCart,
  shipped: Truck,
  delivered: CheckCircle2,
  cancelled: XCircle,
};

const STAT_CARD_COLORS: Record<string, { bg: string; icon: string }> = {
  total: { bg: "bg-blue-100 dark:bg-blue-900/40", icon: "text-blue-600 dark:text-blue-400" },
  pending: { bg: "bg-yellow-100 dark:bg-yellow-900/40", icon: "text-yellow-600 dark:text-yellow-400" },
  processing: { bg: "bg-blue-100 dark:bg-blue-900/40", icon: "text-blue-600 dark:text-blue-400" },
  shipped: { bg: "bg-purple-100 dark:bg-purple-900/40", icon: "text-purple-600 dark:text-purple-400" },
  delivered: { bg: "bg-green-100 dark:bg-green-900/40", icon: "text-green-600 dark:text-green-400" },
  cancelled: { bg: "bg-red-100 dark:bg-red-900/40", icon: "text-red-600 dark:text-red-400" },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<Status>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (statusFilter !== "all") params.set("status", statusFilter);
        if (query.trim()) params.set("search", query.trim());
        const url = `/api/orders${params.toString() ? `?${params.toString()}` : ""}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`API responded with ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setOrders(data.orders ?? []);
          setStats(data.stats ?? null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load orders");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [statusFilter, query]);

  const statCards = useMemo(() => {
    if (!stats) return [];
    const totalOrders = stats.pending + stats.processing + stats.shipped + stats.delivered + stats.cancelled;
    return [
      { key: "total", label: "Total Orders", value: totalOrders.toString() },
      { key: "pending", label: "Pending", value: stats.pending.toString() },
      { key: "processing", label: "Processing", value: stats.processing.toString() },
      { key: "shipped", label: "Shipped", value: stats.shipped.toString() },
      { key: "delivered", label: "Delivered", value: stats.delivered.toString() },
      { key: "cancelled", label: "Cancelled", value: stats.cancelled.toString() },
    ];
  }, [stats]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Orders</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {stats
            ? `${stats.pending + stats.processing + stats.shipped + stats.delivered + stats.cancelled} orders — real-time tracking from payment to delivery`
            : "Loading orders..."}
        </p>
      </div>

      {/* Summary stats */}
      {statCards.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {statCards.map((s) => {
            const Icon = STAT_CARD_ICONS[s.key] || ShoppingCart;
            const colors = STAT_CARD_COLORS[s.key] || STAT_CARD_COLORS.total;
            return (
              <button
                key={s.key}
                onClick={() => setStatusFilter(s.key as Status)}
                className="text-left"
              >
                <Card
                  className={cn(
                    "cursor-pointer transition-all hover:shadow-md",
                    statusFilter === s.key && "ring-2 ring-blue-500",
                  )}
                >
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg}`}>
                      <Icon className={`h-5 w-5 ${colors.icon}`} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</p>
                      <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{s.value}</p>
                    </div>
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                statusFilter === tab.key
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
            placeholder="Search by name or order ID..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-sm text-gray-500 dark:text-gray-400">
              Loading orders...
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20 text-sm text-red-600 dark:text-red-400">
              Failed to load orders: {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-20 text-sm text-gray-500 dark:text-gray-400">
              <ShoppingCart className="h-8 w-8 text-gray-300 dark:text-gray-600" />
              <p>No orders match the current filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:text-gray-400">
                    <th className="px-5 py-3 font-semibold">Order ID</th>
                    <th className="px-5 py-3 font-semibold">Customer</th>
                    <th className="px-5 py-3 font-semibold">Items</th>
                    <th className="px-5 py-3 font-semibold">Total</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        Date <ArrowUpDown className="h-3 w-3" />
                      </span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => {
                    const itemCount = o.items.reduce((sum, item) => sum + item.quantity, 0);
                    return (
                      <tr
                        key={o.id}
                        className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700/60 dark:hover:bg-gray-700/40"
                      >
                        <td className="px-5 py-3">
                          <span className="font-mono text-xs font-medium text-gray-900 dark:text-gray-100">
                            {o.id}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="font-medium text-gray-900 dark:text-gray-100">{o.customer}</div>
                          <div className="text-xs text-gray-400 dark:text-gray-500">{o.email}</div>
                        </td>
                        <td className="px-5 py-3 text-gray-700 dark:text-gray-300">
                          {itemCount} item{itemCount !== 1 ? "s" : ""}
                        </td>
                        <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">
                          ${o.amount.toFixed(2)}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={cn(
                              "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
                              STATUS_STYLES[o.status],
                            )}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-gray-500 dark:text-gray-400">
                          {new Date(o.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </td>
                        <td className="px-5 py-3">
                          <Link
                            href={`/dashboard/orders/${o.id}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        Showing {orders.length} of {stats ? stats.pending + stats.processing + stats.shipped + stats.delivered + stats.cancelled : 0} orders
      </p>
    </div>
  );
}