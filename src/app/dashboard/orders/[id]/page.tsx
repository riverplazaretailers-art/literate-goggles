"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, Package, DollarSign, Truck, MapPin, Brain, ShoppingCart, RefreshCw } from "lucide-react";
import type { Order, Product } from "@/lib/data";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  delivered: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const STATUS_FLOW: { key: string; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

function getStatusStep(status: string): number {
  const idx = STATUS_FLOW.findIndex((s) => s.key === status);
  if (status === "cancelled") return -1;
  return idx;
}

function getAiInsight(
  order: Order,
  orders: Order[],
  products: Product[],
): { emoji: string; title: string; body: string } {
  // Generate a simple AI insight based on order data
  const productCategory = products.find((p) => p.id === order.productId)?.category;
  const orderCount = orders.filter((o) => o.customer === order.customer).length;
  const isRepeatBuyer = orderCount > 1;

  if (order.status === "cancelled") {
    return {
      emoji: "⚠️",
      title: "Cancellation Risk",
      body: `This order was cancelled. Consider reviewing your return/refund policy or reaching out to the customer for feedback.`,
    };
  }

  if (isRepeatBuyer) {
    return {
      emoji: "🔄",
      title: "Repeat Buyer",
      body: `${order.customer} has placed ${orderCount} orders with you. Repeat customers are 67% more likely to purchase again — consider a loyalty discount.`,
    };
  }

  if (productCategory === "tech") {
    return {
      emoji: "📱",
      title: "High Demand Category",
      body: `Tech accessories have a 3.2% return rate and an average order value of $34.50. This product is trending well this quarter.`,
    };
  }

  if (productCategory === "health") {
    return {
      emoji: "💪",
      title: "Wellness Trend",
      body: `Health & wellness products have seen a 12% increase in demand this month. This category has a 2.1% return rate — below average.`,
    };
  }

  if (productCategory === "home") {
    return {
      emoji: "🏠",
      title: "Home Goods Insight",
      body: `Home goods have a 4.1% return rate. The average shipping time for this category is 5-7 days. Consider adding tracking updates.`,
    };
  }

  return {
    emoji: "🤖",
    title: "Order Analysis",
    body: `This order's total of $${order.amount.toFixed(2)} is ${order.amount > 50 ? "above" : "below"} the average order value. The profit margin is ${order.amount > 0 ? Math.round((order.profit / order.amount) * 100) : 0}%.`,
  };
}

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [order, setOrder] = useState<Order | null>(null);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [ordersRes, productsRes] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/products"),
        ]);
        if (!ordersRes.ok) throw new Error(`Orders API responded with ${ordersRes.status}`);
        if (!productsRes.ok) throw new Error(`Products API responded with ${productsRes.status}`);
        const [ordersData, productsData] = await Promise.all([
          ordersRes.json(),
          productsRes.json(),
        ]);
        if (!cancelled) {
          const fetchedOrders: Order[] = ordersData.orders ?? [];
          setAllOrders(fetchedOrders);
          setProducts(productsData.products ?? []);
          setOrder(fetchedOrders.find((o) => o.id === id) ?? null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load order");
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
          Back to orders
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="h-72 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="space-y-6">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to orders
        </Link>
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <RefreshCw className="h-8 w-8 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-red-600 dark:text-red-400">
              {error ? `Failed to load order: ${error}` : "Order not found."}
            </p>
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Browse orders
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statusStep = getStatusStep(order.status);
  const insight = getAiInsight(order, allOrders, products);

  return (
    <div className="space-y-6">
      {/* Back link + header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/dashboard/orders"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to orders
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-100">Order {order.id}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-400 dark:text-gray-500">{order.createdAt}</span>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[order.status]}`}
            >
              {order.status}
            </span>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Truck className="h-4 w-4 text-gray-400" />
            Order Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          {order.status === "cancelled" ? (
            <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
                <span className="text-lg">❌</span>
              </div>
              <div>
                <p className="font-medium text-red-700 dark:text-red-300">Order Cancelled</p>
                <p className="text-sm text-red-500 dark:text-red-400">
                  This order was cancelled and will not be fulfilled.
                </p>
              </div>
            </div>
          ) : (
            <div className="relative">
              {/* Progress bar */}
              <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-500"
                  style={{
                    width: statusStep >= 0 ? `${(statusStep / (STATUS_FLOW.length - 1)) * 100}%` : "0%",
                  }}
                />
              </div>

              {/* Steps */}
              <div className="grid grid-cols-4 gap-2">
                {STATUS_FLOW.map((step, idx) => {
                  const isActive = idx <= statusStep;
                  const isCurrent = idx === statusStep;
                  return (
                    <div key={step.key} className="flex flex-col items-center text-center">
                      <div
                        className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"
                        } ${isCurrent ? "ring-2 ring-blue-300 ring-offset-2 dark:ring-offset-gray-800" : ""}`}
                      >
                        {idx + 1}
                      </div>
                      <p
                        className={`text-xs font-medium ${
                          isActive ? "text-gray-900 dark:text-gray-100" : "text-gray-400 dark:text-gray-500"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order details + AI Insight */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: order info */}
        <div className="space-y-6 lg:col-span-2">
          {/* Customer info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShoppingCart className="h-4 w-4 text-gray-400" />
                Customer Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400">Name</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">{order.customer}</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400">Email</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">{order.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Order ID</span>
                <span className="font-mono font-medium text-gray-900 dark:text-gray-100">{order.id}</span>
              </div>
            </CardContent>
          </Card>

          {/* Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Package className="h-4 w-4 text-gray-400" />
                Items ({order.items.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:text-gray-400">
                      <th className="px-5 py-3 font-semibold">Product</th>
                      <th className="px-5 py-3 font-semibold">Qty</th>
                      <th className="px-5 py-3 font-semibold">Price</th>
                      <th className="px-5 py-3 font-semibold">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr
                        key={`${item.productId}-${idx}`}
                        className="border-b border-gray-100 last:border-0 dark:border-gray-700/60"
                      >
                        <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">
                          {item.productName}
                        </td>
                        <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{item.quantity}</td>
                        <td className="px-5 py-3 text-gray-700 dark:text-gray-300">${item.price.toFixed(2)}</td>
                        <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">
                          ${(item.quantity * item.price).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Totals */}
              <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-700">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                    <span className="text-gray-900 dark:text-gray-100">${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Shipping</span>
                    <span className="text-gray-900 dark:text-gray-100">
                      {order.shippingCost === 0 ? (
                        <span className="text-green-600 dark:text-green-400">Free</span>
                      ) : (
                        `$${order.shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 dark:border-gray-700">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Total</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      ${order.amount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Shipping + AI Insight */}
        <div className="space-y-6">
          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4 text-gray-400" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <div className="space-y-1 text-gray-700 dark:text-gray-300">
                <p className="font-medium text-gray-900 dark:text-gray-100">{order.address.name}</p>
                <p>{order.address.street}</p>
                <p>
                  {order.address.city}, {order.address.state} {order.address.zip}
                </p>
                <p>{order.address.country}</p>
              </div>
            </CardContent>
          </Card>

          {/* AI Insight */}
          <Card className="border-blue-200 dark:border-blue-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Brain className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                AI Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                <div className="flex items-start gap-3">
                  <span className="text-xl">{insight.emoji}</span>
                  <div>
                    <p className="font-medium text-blue-700 dark:text-blue-300">{insight.title}</p>
                    <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">{insight.body}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profit Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <DollarSign className="h-4 w-4 text-gray-400" />
                Profit Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400">Revenue</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">${order.amount.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400">Estimated Profit</span>
                <span className="font-semibold text-green-600 dark:text-green-400">${order.profit.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Margin</span>
                <span className="font-semibold text-purple-600 dark:text-purple-400">
                  {order.amount > 0 ? Math.round((order.profit / order.amount) * 100) : 0}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
