"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import {
  Mail,
  CheckCircle,
  Truck,
  ShoppingCart,
  Users,
  Send,
  Eye,
  TrendingUp,
  MousePointerClick,
  Edit,
  Copy,
  X,
  ChevronDown,
  Zap,
  BarChart3,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Inbox,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { cn } from "@/lib/utils";
import type { EmailCampaign, SentEmail } from "@/lib/data";

// ── Type config ──
const typeConfig: Record<
  EmailCampaign["type"],
  { label: string; color: string; bg: string; icon: typeof Mail }
> = {
  welcome: { label: "Welcome", color: "text-blue-700", bg: "bg-blue-100", icon: Users },
  order_confirmation: {
    label: "Order",
    color: "text-green-700",
    bg: "bg-green-100",
    icon: CheckCircle,
  },
  shipping: { label: "Shipping", color: "text-purple-700", bg: "bg-purple-100", icon: Truck },
  abandoned_cart: {
    label: "Cart",
    color: "text-orange-700",
    bg: "bg-orange-100",
    icon: ShoppingCart,
  },
  supplier: { label: "Supplier", color: "text-gray-700", bg: "bg-gray-100", icon: Mail },
};

const statusConfig: Record<
  EmailCampaign["status"],
  { label: string; color: string; bg: string }
> = {
  active: { label: "Active", color: "text-green-700", bg: "bg-green-100" },
  paused: { label: "Paused", color: "text-yellow-700", bg: "bg-yellow-100" },
  draft: { label: "Draft", color: "text-gray-600", bg: "bg-gray-100" },
};

type Filter = "all" | "active" | "paused" | "draft";

const FILTER_TABS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "paused", label: "Paused" },
  { key: "draft", label: "Draft" },
];

// ── Helper: highlight placeholders ──
function highlightPlaceholders(text: string) {
  const parts = text.split(/(\{\{.*?\}\})/g);
  return parts.map((part, i) =>
    /^\{\{.*?\}\}$/.test(part) ? (
      <span
        key={i}
        className="inline-block rounded bg-blue-100 px-1.5 py-0.5 text-xs font-mono font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

// ── Component ──
export default function EmailPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ── Send-test state ──
  const [sendModal, setSendModal] = useState<EmailCampaign | null>(null);
  const [recipient, setRecipient] = useState("");
  const [sending, setSending] = useState(false);
  const [sentHistory, setSentHistory] = useState<SentEmail[]>([]);
  const [toast, setToast] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const showToast = useCallback(
    (type: "success" | "error" | "info", message: string) => {
      setToast({ type, message });
      window.setTimeout(() => setToast(null), 5000);
    },
    []
  );

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [campaignsRes, sentRes] = await Promise.all([
        fetch("/api/emails"),
        fetch("/api/emails/sent"),
      ]);
      if (!campaignsRes.ok) throw new Error(`API responded with ${campaignsRes.status}`);
      const data = await campaignsRes.json();
      setCampaigns(data.campaigns ?? []);
      if (sentRes.ok) {
        const sentData = await sentRes.json();
        setSentHistory(sentData.sent ?? []);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load email campaigns");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ── Send a test email for a campaign ──
  const handleSendTest = useCallback(async () => {
    if (!sendModal) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(recipient.trim())) {
      showToast("error", "Please enter a valid recipient email address");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaignId: sendModal.id, to: recipient.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast("error", data.error ?? `Send failed (HTTP ${res.status})`);
        return;
      }
      showToast(
        data.simulated ? "info" : "success",
        data.simulated
          ? `Test email recorded (simulated) — connect EMAIL_API_URL for real delivery`
          : `Test email sent to ${recipient.trim()}`
      );
      if (data.sent) setSentHistory((prev) => [data.sent, ...prev]);
      setSendModal(null);
      setRecipient("");
    } catch (e) {
      showToast("error", e instanceof Error ? e.message : "Failed to send test email");
    } finally {
      setSending(false);
    }
  }, [sendModal, recipient, showToast]);

  // ── Computed stats ──
  const stats = useMemo(() => {
    const activeCount = campaigns.filter((c) => c.status === "active").length;
    const totalSent = campaigns.reduce((sum, c) => sum + c.sentCount, 0);
    const campaignsWithData = campaigns.filter((c) => c.sentCount > 0);
    const avgOpenRate =
      campaignsWithData.length > 0
        ? campaignsWithData.reduce((sum, c) => sum + c.openRate, 0) /
          campaignsWithData.length
        : 0;
    return { activeCount, totalSent, avgOpenRate };
  }, [campaigns]);

  // ── Filtered campaigns ──
  const filteredCampaigns = useMemo(() => {
    if (filter === "all") return campaigns;
    return campaigns.filter((c) => c.status === filter);
  }, [campaigns, filter]);

  // ── Expanded campaign ──
  const expandedCampaign = expandedId
    ? campaigns.find((c) => c.id === expandedId) ?? null
    : null;

  return (
    <>
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Email Campaigns
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {loading ? "Loading campaigns..." : `${campaigns.length} automated campaigns — welcome, order confirmation, shipping, abandoned cart recovery, supplier outreach`}
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
          <Zap className="h-4 w-4" />
          New Campaign
        </button>
      </div>

      {/* ── Summary stat cards ── */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-20 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
            <RefreshCw className="h-8 w-8 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-red-600 dark:text-red-400">
              Failed to load email campaigns: {error}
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
        <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Campaigns"
          value={String(campaigns.length)}
          icon={Mail}
          description="All automated flows"
        />
        <StatsCard
          title="Active Campaigns"
          value={String(stats.activeCount)}
          icon={Send}
          description={`${stats.activeCount} of ${campaigns.length} running`}
          trend="up"
          trendValue="Running"
        />
        <StatsCard
          title="Total Emails Sent"
          value={stats.totalSent.toLocaleString()}
          icon={TrendingUp}
          description="Across all campaigns"
        />
        <StatsCard
          title="Avg Open Rate"
          value={`${stats.avgOpenRate.toFixed(1)}%`}
          icon={Eye}
          description="Weighted average"
        />
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={cn(
              "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              filter === tab.key
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
                : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Campaign cards grid ── */}
      {filteredCampaigns.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Mail className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              No campaigns match the selected filter.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCampaigns.map((campaign) => {
            const t = typeConfig[campaign.type];
            const s = statusConfig[campaign.status];
            const TypeIcon = t.icon;

            return (
              <Card
                key={campaign.id}
                className={cn(
                  "group cursor-pointer transition-shadow hover:shadow-md",
                  expandedId === campaign.id && "ring-2 ring-blue-500"
                )}
                onClick={() =>
                  setExpandedId(
                    expandedId === campaign.id ? null : campaign.id
                  )
                }
              >
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                          t.bg,
                          t.color
                        )}
                      >
                        <TypeIcon className="h-3 w-3" />
                        {t.label}
                      </span>
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                          s.bg,
                          s.color
                        )}
                      >
                        {s.label}
                      </span>
                    </div>
                    <CardTitle className="text-base">
                      {campaign.name}
                    </CardTitle>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-gray-400 transition-transform",
                      expandedId === campaign.id && "rotate-180"
                    )}
                  />
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Subject line preview */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                    {campaign.subject}
                  </p>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-800/50">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Sent
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {campaign.sentCount.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-800/50">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Open Rate
                      </p>
                      <p className="text-sm font-semibold text-green-600">
                        {campaign.openRate.toFixed(1)}%
                      </p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-800/50">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Click Rate
                      </p>
                      <p className="text-sm font-semibold text-purple-600">
                        {campaign.clickRate.toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  {/* Progress bar — open rate */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500 dark:text-gray-400">
                        Open rate
                      </span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {campaign.openRate.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all"
                        style={{ width: `${Math.min(campaign.openRate, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Click rate bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500 dark:text-gray-400">
                        Click rate
                      </span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {campaign.clickRate.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className="h-full rounded-full bg-purple-500 transition-all"
                        style={{
                          width: `${Math.min(campaign.clickRate, 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Last sent */}
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Last sent: {campaign.lastSent}
                  </p>

                  {/* View Template button */}
                  <div className="grid grid-cols-2 gap-2">
                    <button className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-750">
                      <Eye className="h-4 w-4" />
                      {expandedId === campaign.id
                        ? "Hide Template"
                        : "View Template"}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setRecipient("");
                        setSendModal(campaign);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      <Send className="h-4 w-4" />
                      Send Test
                    </button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Expanded template view ── */}
      {expandedCampaign && (
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 bg-gray-50/50 dark:border-gray-700 dark:bg-gray-800/50">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  typeConfig[expandedCampaign.type].bg
                )}
              >
                {(() => {
                  const Icon = typeConfig[expandedCampaign.type].icon;
                  return (
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        typeConfig[expandedCampaign.type].color.replace(
                          "text-",
                          "text-"
                        )
                      )}
                    />
                  );
                })()}
              </div>
              <div>
                <CardTitle>{expandedCampaign.name} Template</CardTitle>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {typeConfig[expandedCampaign.type].label} campaign • Status:{" "}
                  <span
                    className={cn(
                      "font-medium",
                      statusConfig[expandedCampaign.status].color
                    )}
                  >
                    {statusConfig[expandedCampaign.status].label}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                <Edit className="h-4 w-4" />
                Edit
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                <Copy className="h-4 w-4" />
                Duplicate
              </button>
              <button
                onClick={() => setExpandedId(null)}
                className="inline-flex items-center gap-1 rounded-lg p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Subject & preheader */}
            <div className="border-b border-gray-100 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="space-y-3">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Subject Line
                  </p>
                  <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {highlightPlaceholders(expandedCampaign.subject)}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Preheader
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Automated{" "}
                    {typeConfig[expandedCampaign.type].label.toLowerCase()}{" "}
                    email sent by DropAI
                  </p>
                </div>
              </div>
            </div>

            {/* Email body preview */}
            <div className="bg-gray-50 p-6 dark:bg-gray-900">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Email Body
              </p>
              {/* Desktop preview */}
              <div className="mx-auto hidden max-w-[600px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm md:block dark:border-gray-600 dark:bg-gray-800">
                <div
                  className="email-preview text-sm"
                  dangerouslySetInnerHTML={{ __html: expandedCampaign.body }}
                />
              </div>
              {/* Mobile: show raw HTML with highlighted placeholders */}
              <div className="block md:hidden">
                <div className="max-h-[500px] overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-600 dark:bg-gray-800">
                  <pre className="whitespace-pre-wrap text-xs text-gray-700 dark:text-gray-300 font-mono leading-relaxed">
                    {highlightPlaceholders(expandedCampaign.body)}
                  </pre>
                </div>
              </div>
              {/* Placeholder legend */}
              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
                <p className="mb-2 text-xs font-semibold text-blue-800 dark:text-blue-300">
                  🔵 Template Placeholders
                </p>
                <div className="flex flex-wrap gap-2">
                  {(() => {
                    const matches =
                      expandedCampaign.body.match(/\{\{.*?\}\}/g) || [];
                    const unique = [...new Set(matches)];
                    return unique.map((ph) => (
                      <span
                        key={ph}
                        className="inline-block rounded bg-blue-100 px-2 py-0.5 text-xs font-mono font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                      >
                        {ph}
                      </span>
                    ));
                  })()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Quick stats footer ── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredCampaigns.map((campaign) => {
          const t = typeConfig[campaign.type];
          return (
            <Card
              key={`stat-${campaign.id}`}
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => setExpandedId(campaign.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      t.bg
                    )}
                  >
                    {(() => {
                      const Icon = t.icon;
                      return <Icon className={cn("h-5 w-5", t.color)} />;
                    })()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {campaign.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {campaign.openRate.toFixed(0)}%
                      </span>
                      <span className="flex items-center gap-1">
                        <MousePointerClick className="h-3 w-3" />
                        {campaign.clickRate.toFixed(0)}%
                      </span>
                      <span className="flex items-center gap-1">
                        <Send className="h-3 w-3" />
                        {campaign.sentCount >= 1000
                          ? `${(campaign.sentCount / 1000).toFixed(1)}k`
                          : campaign.sentCount}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {/* ── Sent history ── */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Inbox className="h-4 w-4 text-blue-600" />
            Test Send History
          </CardTitle>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {sentHistory.length} recorded
          </span>
        </CardHeader>
        <CardContent>
          {sentHistory.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-400 dark:text-gray-500">
              No test emails sent yet. Click <span className="font-medium text-blue-600">Send Test</span> on any campaign to record one.
            </p>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {sentHistory.slice(0, 10).map((sent) => (
                <div key={sent.id} className="flex items-center gap-3 py-2.5">
                  {sent.status === "sent" ? (
                    <CheckCircle2
                      className={cn(
                        "h-4 w-4 shrink-0",
                        sent.simulated
                          ? "text-amber-500"
                          : "text-green-500"
                      )}
                    />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                      {sent.subject}
                    </p>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {sent.campaignName} → {sent.to}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        sent.status === "failed"
                          ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                          : sent.simulated
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
                            : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                      )}
                    >
                      {sent.status === "failed"
                        ? "Failed"
                        : sent.simulated
                          ? "Simulated"
                          : "Sent"}
                    </span>
                    <p className="mt-0.5 text-[11px] text-gray-400 dark:text-gray-500">
                      {new Date(sent.sentAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
        </>
      )}
    </div>

      {/* ── Send test modal ── */}
      {sendModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => !sending && setSendModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Send Test Email
                </h3>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                  {sendModal.name} — from{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    dropai-a17893ea@ctomail.io
                  </span>
                </p>
              </div>
              <button
                onClick={() => setSendModal(null)}
                disabled={sending}
                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:text-gray-600 disabled:opacity-40 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Recipient Email
            </label>
            <input
              type="email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !sending) handleSendTest();
              }}
              placeholder="you@example.com"
              autoFocus
              className="mb-4 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
            />

            <div className="mb-5 rounded-lg bg-gray-50 p-3 text-xs text-gray-500 dark:bg-gray-700/50 dark:text-gray-400">
              <p className="font-medium text-gray-700 dark:text-gray-300">
                Subject: {sendModal.subject}
              </p>
              <p className="mt-1">
                Template placeholders are filled with sample values for the test
                send.
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSendModal(null)}
                disabled={sending}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-40 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSendTest}
                disabled={sending || !recipient.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
              >
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {sending ? "Sending..." : "Send Test"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-lg dark:bg-gray-700">
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-green-400" />
          ) : toast.type === "error" ? (
            <AlertTriangle className="h-4 w-4 text-red-400" />
          ) : (
            <Inbox className="h-4 w-4 text-amber-400" />
          )}
          {toast.message}
        </div>
      )}
    </>
  );
}
