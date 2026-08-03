import Link from "next/link";
import { ArrowRight, Bot, CheckCircle, ChevronDown, Package, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* ── Header / Navigation ── */}
      <header className="fixed top-0 z-50 w-full border-b border-gray-100/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white shadow-sm">
              D
            </div>
            DropAI
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-gray-600 sm:flex">
            <a href="#features" className="transition-colors hover:text-gray-900">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-gray-900">
              How It Works
            </a>
            <Link
              href="/dashboard"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:pt-36 sm:pb-28">
          {/* Background gradient decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-purple-500/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700">
              <Bot className="h-3.5 w-3.5" />
              AI-Powered Dropshipping Platform
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Sell online without inventory.
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Let AI find your winners.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              DropAI lets anyone start a real online business — no warehouse, no staff, no inventory risk.
              Our AI finds trending products, writes ad copy, and recovers lost sales while suppliers ship
              directly to your customers.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl"
              >
                Start Selling Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-50"
              >
                See How It Works
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ── Social Proof Bar ── */}
        <section className="border-y border-gray-100 bg-gray-50/80 px-6 py-8">
          <div className="mx-auto max-w-6xl">
            <p className="mb-6 text-center text-sm font-medium text-gray-500">
              Trusted by dropshippers across 30+ countries
            </p>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: "30+", label: "Products" },
                { value: "5", label: "Suppliers" },
                { value: "AI", label: "Powered" },
                { value: "0", label: "Inventory Needed" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-gray-900 sm:text-3xl">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features Section ── */}
        <section id="features" className="px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                The AI-powered dropshipping platform that does the heavy lifting.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {/* Feature 1: AI Product Research */}
              <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">AI Product Research</h3>
                <p className="mt-3 leading-relaxed text-gray-600">
                  Stop guessing what to sell. Our AI scans thousands of trends, analyzes competitor data,
                  and surfaces winning products with high margins and proven demand — so you can stock
                  what&apos;s already selling.
                </p>
              </div>

              {/* Feature 2: Zero Inventory */}
              <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Zero Inventory, Zero Risk</h3>
                <p className="mt-3 leading-relaxed text-gray-600">
                  No warehouse. No storage. No unsold stock. When a customer orders, your supplier ships
                  directly to them. You pocket the margin — typically 60–70% — without ever touching a box.
                </p>
              </div>

              {/* Feature 3: AI That Sells For You */}
              <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">AI That Sells For You</h3>
                <p className="mt-3 leading-relaxed text-gray-600">
                  From product descriptions to ad scripts to abandoned cart recovery — our AI generates
                  conversion-optimized copy in seconds. The analytics dashboard shows you what&apos;s working
                  so you can scale what works.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── How It Works Section ── */}
        <section id="how-it-works" className="bg-gray-50 px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                How it works
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Three simple steps to start your dropshipping business.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {/* Step 1 */}
              <div className="relative text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md">
                  1
                </div>
                <div className="hidden sm:absolute sm:left-[60%] sm:top-7 sm:block">
                  <svg width="100%" height="2" viewBox="0 0 100 2" className="w-full fill-current text-gray-300">
                    <line x1="0" y1="1" x2="100" y2="1" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
                  </svg>
                </div>
                <div className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">AI finds winning products</h3>
                <p className="mt-2 leading-relaxed text-gray-600">
                  Our AI scans market trends, competitor data, and supplier catalogs to find products with
                  proven demand and high margins — curated across tech, health, and home categories.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md">
                  2
                </div>
                <div className="hidden sm:absolute sm:left-[60%] sm:top-7 sm:block">
                  <svg width="100%" height="2" viewBox="0 0 100 2" className="w-full fill-current text-gray-300">
                    <line x1="0" y1="1" x2="100" y2="1" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
                  </svg>
                </div>
                <div className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">You list and sell</h3>
                <p className="mt-2 leading-relaxed text-gray-600">
                  Import products with one click. Our AI writes product descriptions and ad copy.
                  Set your prices, promote your store, and start taking orders — all from the dashboard.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md">
                  3
                </div>
                <div className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">Supplier ships directly</h3>
                <p className="mt-2 leading-relaxed text-gray-600">
                  Your customer orders, your supplier fulfills it. We track every shipment in real time.
                  You collect the profit — typically 60–70% margins — without ever touching inventory.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── What You Get (Additional value props) ── */}
        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Your complete dropshipping toolkit
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Everything you need to start, run, and grow your online store.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Real-time analytics dashboard with revenue, profit, and conversion tracking",
                "AI-powered product descriptions and ad copy generation",
                "Automated abandoned cart recovery emails",
                "5 integrated suppliers with 30+ curated products",
                "Order tracking from payment to delivery",
                "Smart insights on returns, trends, and traffic sources",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <span className="text-sm leading-relaxed text-gray-700 sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA Section ── */}
        <section className="relative overflow-hidden px-6 py-20 sm:py-28">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800" />
            <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-purple-400/20 blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to start your dropshipping business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              No inventory. No staff. No risk. Just a real online business powered by AI.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-blue-700 shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl"
              >
                Start Selling Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-300 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-blue-500/30"
              >
                Explore Features
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-gray-50 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div>
              <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-gray-900">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                  D
                </div>
                DropAI
              </Link>
              <p className="mt-2 max-w-xs text-sm text-gray-500">
                AI-powered dropshipping. Sell online without inventory.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
              <a href="#features" className="transition-colors hover:text-gray-900">
                Features
              </a>
              <a href="#how-it-works" className="transition-colors hover:text-gray-900">
                How It Works
              </a>
              <Link href="/dashboard" className="transition-colors hover:text-gray-900">
                Dashboard
              </Link>
            </div>
          </div>
          <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} DropAI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}