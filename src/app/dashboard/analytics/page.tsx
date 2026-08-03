"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  Percent,
  ShoppingCart,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatsCard } from "@/components/dashboard/StatsCard";
import type { AnalyticsSummary } from "@/lib/data";

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Charts and metrics showing what's working
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-20 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-72 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Charts and metrics showing what's working</p>
        </div>
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">No analytics data available.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const profitMargin = data.totalRevenue > 0
    ? ((data.totalProfit / data.totalRevenue) * 100).toFixed(1)
    : "0.0";

  // Format date for chart display
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  // Custom tooltip for revenue chart
  const RevenueTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
        <p className="mb-1 text-xs font-medium text-gray-500">{formatDate(label)}</p>
        {payload.map((entry: any, idx: number) => (
          <p key={idx} className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.name}: ${Number(entry.value).toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        ))}
      </div>
    );
  };

  // Custom tooltip for orders chart
  const OrdersTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
        <p className="mb-1 text-xs font-medium text-gray-500">{formatDate(label)}</p>
        <p className="text-sm font-semibold text-blue-600">
          Orders: {payload[0].value}
        </p>
      </div>
    );
  };

  // Custom tooltip for pie chart
  const PieTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const entry = payload[0];
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
        <p className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {entry.value}%
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Charts and metrics showing what's working
          </p>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={`$${data.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={DollarSign}
          trend="up"
          trendValue="+12.5%"
        />
        <StatsCard
          title="Total Profit"
          value={`$${data.totalProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={TrendingUp}
          trend="up"
          trendValue="+8.2%"
        />
        <StatsCard
          title="Conversion Rate"
          value={`${data.conversionRate}%`}
          icon={Percent}
          trend="up"
          trendValue="+0.4%"
        />
        <StatsCard
          title="Avg Order Value"
          value={`$${data.averageOrderValue.toFixed(2)}`}
          icon={ShoppingCart}
          trend="up"
          trendValue="+3.1%"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue & Profit Area Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              Revenue & Profit Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data.dailyRevenue}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(v: string) => new Date(v).toLocaleDateString("en-US", { weekday: "short" })}
                  className="text-xs text-gray-500"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  className="text-xs text-gray-500"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(v: number) => `$${v.toLocaleString()}`}
                />
                <Tooltip content={<RevenueTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#profitGradient)"
                  name="Profit"
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Orders Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShoppingCart className="h-4 w-4 text-blue-600" />
              Daily Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(v: string) => new Date(v).toLocaleDateString("en-US", { weekday: "short" })}
                  className="text-xs text-gray-500"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  className="text-xs text-gray-500"
                  tick={{ fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip content={<OrdersTooltip />} />
                <Bar dataKey="orders" fill="#2563eb" radius={[4, 4, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Sources & Key Metrics Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Traffic Sources Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              Traffic Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center sm:flex-row sm:items-start sm:gap-8">
              <ResponsiveContainer width="100%" height={280} className="max-w-[280px]">
                <PieChart>
                  <Pie
                    data={data.trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="percentage"
                    nameKey="source"
                  >
                    {data.trafficSources.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Traffic source breakdown list */}
              <div className="mt-4 w-full space-y-2 sm:mt-0 sm:w-auto">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Breakdown
                </p>
                {data.trafficSources.map((source) => (
                  <div
                    key={source.source}
                    className="flex items-center justify-between gap-6 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: source.color }}
                      />
                      <span className="text-gray-700 dark:text-gray-300">{source.source}</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {source.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              Key Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* Return Rate */}
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Return Rate
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {data.returnRate}%
                </p>
                <div className="mt-1 flex items-center gap-1">
                  <span className="text-xs text-green-600">▼ 0.3%</span>
                  <span className="text-xs text-gray-400">vs industry avg 5%</span>
                </div>
              </div>

              {/* Top Traffic Channel */}
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Top Channel
                </p>
                <p className="mt-1 text-2xl font-bold text-blue-600">
                  {data.topTrafficChannel}
                </p>
                <p className="mt-1 text-xs text-gray-500">Leading traffic source</p>
              </div>

              {/* Total Orders */}
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Total Orders
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {data.totalOrders}
                </p>
                <div className="mt-1 flex items-center gap-1">
                  <ArrowUpRight className="h-3.5 w-3.5 text-green-500" />
                  <span className="text-xs text-green-600">+5.1% this month</span>
                </div>
              </div>

              {/* Profit Margin */}
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Profit Margin
                </p>
                <p className="mt-1 text-2xl font-bold text-green-600">
                  {profitMargin}%
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  ${data.totalProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })} of $
                  {data.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}