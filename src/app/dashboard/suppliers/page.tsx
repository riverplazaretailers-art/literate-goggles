"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { Product, Supplier } from "@/lib/data";
import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  Link2,
  Package,
  Star,
  Truck,
  X,
  XCircle,
} from "lucide-react";

type Filter = "all" | "connected" | "disconnected";
type SupplierWithShipping = Supplier & { avgShippingDays: number; originCountry: string };

// Shipping metadata is kept alongside the MVP supplier fixtures until the data model exposes these fields.
const SHIPPING: Record<string, { days: number; country: string }> = {
  AliExpress: { days: 12, country: "China" },
  CJDropshipping: { days: 9, country: "China" },
  Spocket: { days: 5, country: "United States" },
  Zendrop: { days: 6, country: "United States" },
  Printful: { days: 7, country: "United States" },
};

const LOGO_COLORS = ["bg-blue-600", "bg-violet-600", "bg-emerald-600", "bg-orange-500", "bg-pink-600"];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={cn("h-4 w-4", index < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-gray-600")} />
      ))}
    </span>
  );
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<SupplierWithShipping[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({ total: 0, connected: 0, disconnected: 0, totalProducts: 0 });
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<SupplierWithShipping | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetch("/api/suppliers"), fetch("/api/products")])
      .then(async ([suppliersRes, productsRes]) => {
        if (!suppliersRes.ok) throw new Error(`Suppliers API responded with ${suppliersRes.status}`);
        if (!productsRes.ok) throw new Error(`Products API responded with ${productsRes.status}`);
        const [suppliersData, productsData] = await Promise.all([
          suppliersRes.json(),
          productsRes.json(),
        ]);
        return { suppliersData, productsData };
      })
      .then(({ suppliersData, productsData }) => {
        const enriched = (suppliersData.suppliers ?? []).map((supplier: Supplier) => ({
          ...supplier,
          avgShippingDays: SHIPPING[supplier.name]?.days ?? 7,
          originCountry: SHIPPING[supplier.name]?.country ?? "United States",
        }));
        setSuppliers(enriched);
        setProducts(productsData.products ?? []);
        setStats(suppliersData.stats ?? { total: 0, connected: 0, disconnected: 0, totalProducts: 0 });
      })
      .catch((error) => {
        console.error("Failed to load suppliers data:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  const visibleSuppliers = useMemo(
    () => suppliers.filter((supplier) => filter === "all" || supplier.status === filter),
    [filter, suppliers],
  );

  const toggleStatus = (supplier: SupplierWithShipping) => {
    const status: Supplier["status"] = supplier.status === "connected" ? "disconnected" : "connected";
    const next: SupplierWithShipping[] = suppliers.map((item) => item.id === supplier.id ? { ...item, status: status as Supplier["status"] } : item);
    setSuppliers(next);
    setSelected({ ...supplier, status });
    setStats((current) => ({ ...current, connected: next.filter((item) => item.status === "connected").length, disconnected: next.filter((item) => item.status === "disconnected").length }));
  };

  const statCards = [
    { label: "Total Suppliers", value: stats.total, icon: Truck, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/40" },
    { label: "Connected", value: stats.connected, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100 dark:bg-emerald-900/40" },
    { label: "Disconnected", value: stats.disconnected, icon: XCircle, color: "text-gray-500", bg: "bg-gray-100 dark:bg-gray-700" },
    { label: "Total Products Across All", value: stats.totalProducts, icon: Package, color: "text-purple-600", bg: "bg-purple-100 dark:bg-purple-900/40" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Suppliers</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your fulfillment partners and product sourcing connections.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}><CardContent className="flex items-center gap-3 p-5"><div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", bg)}><Icon className={cn("h-5 w-5", color)} /></div><div><p className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p><p className="text-xl font-bold text-gray-900 dark:text-gray-100">{value}</p></div></CardContent></Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700">
        {(["all", "connected", "disconnected"] as Filter[]).map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={cn("border-b-2 px-4 py-3 text-sm font-medium capitalize transition-colors", filter === item ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200")}>
            {item} <span className="ml-1 text-xs">({item === "all" ? stats.total : stats[item]})</span>
          </button>
        ))}
      </div>

      {loading ? <div className="py-16 text-center text-sm text-gray-500">Loading suppliers...</div> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSuppliers.map((supplier, index) => (
            <Card key={supplier.id} className="group overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <button onClick={() => setSelected(supplier)} className="flex min-w-0 items-center gap-3 text-left">
                    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white", LOGO_COLORS[index % LOGO_COLORS.length])}>{supplier.name[0]}</span>
                    <span className="min-w-0"><span className="block truncate font-semibold text-gray-900 dark:text-gray-100">{supplier.name}</span><span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">{supplier.platform}</span></span>
                  </button>
                  <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium", supplier.status === "connected" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300")}>{supplier.status === "connected" ? "Connected" : "Disconnected"}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 border-y border-gray-100 py-4 text-sm dark:border-gray-700"><div><p className="text-xs text-gray-500 dark:text-gray-400">Products</p><p className="mt-1 font-semibold text-gray-900 dark:text-gray-100">{supplier.products}</p></div><div><p className="text-xs text-gray-500 dark:text-gray-400">Avg. shipping</p><p className="mt-1 font-semibold text-gray-900 dark:text-gray-100">{supplier.avgShippingDays} days</p></div></div>
                <div className="mt-4 flex items-center justify-between"><div className="flex items-center gap-2"><Stars rating={supplier.rating} /><span className="text-sm font-medium text-gray-600 dark:text-gray-300">{supplier.rating.toFixed(1)}</span></div><Link href={`/dashboard/products?supplier=${encodeURIComponent(supplier.name)}`} className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">View Products <ChevronRight className="h-4 w-4" /></Link></div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <div role="dialog" aria-modal="true" aria-label={`${selected.name} supplier details`} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-gray-800">
          <div className="flex items-start justify-between border-b border-gray-100 p-6 dark:border-gray-700"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">{selected.name[0]}</span><div><h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{selected.name}</h2><span className={cn("mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-medium", selected.status === "connected" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600")}>{selected.status === "connected" ? "Connected" : "Disconnected"}</span></div></div><button onClick={() => setSelected(null)} aria-label="Close details" className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"><X className="h-5 w-5" /></button></div>
          <div className="space-y-6 p-6"><div className="flex items-center gap-2"><Stars rating={selected.rating} /><span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{selected.rating.toFixed(1)} / 5</span></div><div className="grid grid-cols-2 gap-4"><div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900"><Package className="h-4 w-4 text-blue-600" /><p className="mt-2 text-xs text-gray-500">Products</p><p className="font-semibold text-gray-900 dark:text-gray-100">{selected.products}</p></div><div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900"><Clock3 className="h-4 w-4 text-blue-600" /><p className="mt-2 text-xs text-gray-500">Shipping</p><p className="font-semibold text-gray-900 dark:text-gray-100">{selected.avgShippingDays} days avg.</p><p className="text-xs text-gray-500">From {selected.originCountry}</p></div></div><div><h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">Products from {selected.name}</h3><div className="space-y-2">{products.length === 0 ? <p className="rounded-lg border border-gray-100 px-3 py-2 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">Loading products...</p> : products.filter((product) => product.supplier === selected.name).map((product: Product) => <Link key={product.id} href={`/dashboard/products/${product.id}`} onClick={() => setSelected(null)} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2 text-sm text-gray-700 transition-colors hover:border-blue-200 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-800"><span className="truncate">{product.name}</span><ChevronRight className="h-4 w-4 shrink-0" /></Link>)}</div></div><button onClick={() => toggleStatus(selected)} className={cn("inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors", selected.status === "connected" ? "border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30" : "bg-blue-600 text-white hover:bg-blue-700")}><Link2 className="h-4 w-4" />{selected.status === "connected" ? "Disconnect" : "Connect"}</button></div>
        </div>
      </div>}
    </div>
  );
}
