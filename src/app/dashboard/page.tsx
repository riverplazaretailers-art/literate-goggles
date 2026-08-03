"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  DollarSign,
  Package,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
  Users,
  BarChart3,
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { AnalyticsSummary, Order } from "@/lib/data";
import { liveProductCount } from "@/lib/stripe-products";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  delivered: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const QUICK_ACTIONS = [
  {
    title: "AI Assistant",
    description: "Find products, write ads, get insights",
    href: "/dashboard/ai-assistant",
    icon: Bot,
    iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300",
  },
  {
    title: "Products",
    description: "Manage your 30-product catalog",
    href: "/dashboard/products",
    icon: Package,
    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300",
  },
  {
    title: "Analytics",
    description: "Charts, traffic sources, key metrics",
    href: "/dashboard/analytics",
    icon: BarChart3,
    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
];

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [analyticsRes, ordersRes] = await Promise.all([
        fetch("/api/analytics"),
        fetch("/api/orders"),
      ]);
      if (!analyticsRes.ok) throw new Error(`Analytics API responded with ${analyticsRes.status}`);
      if (!ordersRes.ok) throw new Error(`Orders API responded with ${ordersRes.status}`);
      const [analyticsData, ordersData] = await Promise.all([
        analyticsRes.json(),
        ordersRes.json(),
      ]);
      setAnalytics(analyticsData);
      // API already sorts orders newest-first — take the last 5.
      setOrders((ordersData.orders ?? []).slice(0, 5));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Overview of your dropshipping store performance
          </p>
        </div>
        {error && (
          <button
            onClick={load}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        )}
      </div>

      {loading ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="h-20 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="h-72 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
            </CardContent>
          </Card>
        </>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <RefreshCw className="h-8 w-8 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-red-600 dark:text-red-400">
              Failed to load dashboard data: {error}
            </p>
            <button
              onClick={load}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </CardContent>
        </Card>
      ) : (
        analytics && (
          <>
            {/* Live on Stripe banner */}
            <div className="flex flex-col gap-3 rounded-xl border border-green-300 bg-green-50 p-4 dark:border-green-800/60 dark:bg-green-900/20 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-600 text-white">
                  <ShoppingCart className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {liveProductCount} products now live on Stripe — start selling
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Real payment links are active. Share product pages to start taking orders.
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard/products"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
              >
                View live products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Stat cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatsCard
                title="Total Revenue"
                value={`$${analytics.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                icon={DollarSign}
                trend="up"
                trendValue="+12.5%"
              />
              <StatsCard
                title="Total Profit"
                value={`$${analytics.totalProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                icon={TrendingUp}
                trend="up"
                trendValue="+8.2%"
              />
              <StatsCard
                title="Total Orders"
                value={analytics.totalOrders.toLocaleString()}
                icon={ShoppingCart}
                trend="up"
                trendValue="+5.1%"
              />
              <StatsCard
                title="Conversion Rate"
                value={`${analytics.conversionRate}%`}
                icon={Users}
                trend="up"
                trendValue="+0.4%"
              />
            </div>

            {/* Revenue chart + Quick actions */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RevenueChart data={analytics.dailyRevenue} />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {QUICK_ACTIONS.map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="group flex items-center gap-3 rounded-lg border border-gray-100 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/50 dark:border-gray-700 dark:hover:border-blue-800 dark:hover:bg-blue-900/20"
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                          action.iconBg,
                        )}
                      >
                        <action.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                          {action.title}
                        </span>
                        <span className="block truncate text-xs text-gray-500 dark:text-gray-400">
                          {action.description}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500 dark:text-gray-600" />
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Recent orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Recent Orders</CardTitle>
                <Link
                  href="/dashboard/orders"
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardHeader>
              <CardContent className="p-0">
                {orders.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 py-12 text-sm text-gray-500 dark:text-gray-400">
                    <ShoppingCart className="h-8 w-8 text-gray-300 dark:text-gray-600" />
                    <p>No orders yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:text-gray-400">
                          <th className="px-5 py-3 font-semibold">Order ID</th>
                          <th className="px-5 py-3 font-semibold">Customer</th>
                          <th className="px-5 py-3 font-semibold">Total</th>
                          <th className="px-5 py-3 font-semibold">Status</th>
                          <th className="px-5 py-3 font-semibold">Date</th>
                          <th className="px-5 py-3 font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((o) => (
                          <tr
                            key={o.id}
                            className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700/60 dark:hover:bg-gray-700/40"
                          >
                            <td className="px-5 py-3">
                              <span className="font-mono text-xs font-medium text-gray-900 dark:text-gray-100">
                                {o.id}
                              </span>
                            </td>
                            <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">
                              {o.customer}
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
                                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                View
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )
      )}
    </div>
  );
}
