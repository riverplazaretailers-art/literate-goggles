// ── DropAI Prompt Library ──
// Mock AI response generators that simulate real LLM output.
// When an OpenAI key is provided later, these can be replaced with real
// streaming calls without touching the frontend.

// ── Shared mock data for realistic responses ──

const trendingProductPool = [
  {
    name: "NovaCharge MagSafe Power Bank 10,000mAh",
    category: "tech",
    cost: 14.8,
    sellPrice: 39.99,
    margin: 63,
    trend: "+340% this month",
    saturation: "Low — only 120 competing listings",
    angle: "Position as the 'iPhone user's best friend'. Create UGC videos showing it snapping onto the back of an iPhone mid-call. TikTok hashtags: #MagSafeHack #iPhoneEssentials #ChargeAndGo",
  },
  {
    name: "GlowLens Blue Light Reading Glasses",
    category: "tech",
    cost: 6.2,
    sellPrice: 24.99,
    margin: 75,
    trend: "+210% this month",
    saturation: "Medium — 340 competing listings but high demand growth",
    angle: "Target remote workers and students. Run Facebook carousel ads showing before/after eye strain. Bundle 2-pack with a microfiber pouch for higher AOV.",
  },
  {
    name: "PosturePal Smart Posture Trainer",
    category: "health",
    cost: 11.4,
    sellPrice: 34.99,
    margin: 67,
    trend: "+180% this month",
    saturation: "Low — under 90 competing listings",
    angle: "Great for desk workers. Demo video: device vibrates gently when you slouch. Bundle with an ergonomic guide PDF as a free bonus. TikTok organic is crushing this niche.",
  },
  {
    name: "HydroCore Collapsible Water Bottle 24oz",
    category: "health",
    cost: 5.9,
    sellPrice: 19.99,
    margin: 70,
    trend: "+155% this month",
    saturation: "Medium — becoming competitive but still room",
    angle: "Travel and gym crossover. Show it rolling up to pocket size. Run 'pack with me' TikToks. Great impulse-buy price point under $20.",
  },
  {
    name: "AuraGlow Sunset Projection Lamp",
    category: "home",
    cost: 9.8,
    sellPrice: 29.99,
    margin: 67,
    trend: "+290% this month",
    saturation: "Low — aesthetic niche with passionate buyers",
    angle: "Bedroom makeover content on TikTok/Instagram Reels. Show the lamp transforming a plain room into a cozy vibe. Bundle with a phone tripod so customers create their own content.",
  },
  {
    name: "CubeSpace Magnetic Cable Organizer Set",
    category: "tech",
    cost: 4.5,
    sellPrice: 14.99,
    margin: 70,
    trend: "+125% this month",
    saturation: "Medium — 400+ listings but differentiated by design",
    angle: "Desk setup aesthetic. 'Cable management is self-care' angle. 6-pack creates perceived value. Great add-to-cart upsell for desk accessories.",
  },
  {
    name: "ZenFlow Aromatherapy Shower Steamers 6-Pack",
    category: "health",
    cost: 7.2,
    sellPrice: 22.99,
    margin: 69,
    trend: "+195% this month",
    saturation: "Low — self-care niche, high repeat purchase rate",
    angle: "Self-care / spa-at-home content. Instagram Reels showing the steamers dissolving in a shower. 'Transform your morning routine' messaging. Subscription play possible.",
  },
  {
    name: "MiniWarm Desktop Heater 500W",
    category: "home",
    cost: 13.5,
    sellPrice: 35.99,
    margin: 63,
    trend: "+160% this month",
    saturation: "Low — seasonal but under-served",
    angle: "Q4 winter positioning. 'Stay warm without heating the whole house'. Office worker angle. Create comparison videos: 'Why I switched from a space heater to this'.",
  },
  {
    name: "FlexFit Adjustable Ankle Weights Set (2×5lb)",
    category: "health",
    cost: 10.3,
    sellPrice: 29.99,
    margin: 66,
    trend: "+140% this month",
    saturation: "Low — fitness niche, loyal audience",
    angle: "Home workout cross-selling with resistance bands. 'Pilates at home' angle. YouTube shorts showing 5-min ankle weight routines. High engagement on fitness content.",
  },
  {
    name: "SmartSnap Reusable Food Storage Bags 10-Pack",
    category: "home",
    cost: 8.1,
    sellPrice: 22.99,
    margin: 65,
    trend: "+205% this month",
    saturation: "Medium — eco-friendly crossover",
    angle: "Eco-conscious mom demographic on Facebook. 'Save $200/year on Ziploc bags' angle. Comparison video: single-use vs reusable. Kitchen organization content.",
  },
];

const adFormats = {
  tiktok: {
    structure: "Hook → Problem → Solution → CTA",
    timing: "15–30 seconds (optimal: 21s)",
    tone: "Fast-paced, casual, authentic, trending audio",
  },
  facebook: {
    structure: "Headline → Pain Point → Product → Benefit → CTA",
    timing: "30–60 seconds or carousel (5 cards)",
    tone: "Conversational, benefit-driven, social proof heavy",
  },
  google: {
    structure: "Headline (30 chars) → Description (90 chars) → Extensions",
    timing: "Text ad, no video constraint",
    tone: "Direct, keyword-rich, benefit-focused, urgency",
  },
};

// ── Helper: pick random items from array ──
function pick<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// ── Helper: extract product name from message ──
function extractProductName(message: string): string {
  // Try to find quoted product names or known patterns
  const quoteMatch = message.match(/"([^"]+)"/) || message.match(/'([^']+)'/);
  if (quoteMatch) return quoteMatch[1];

  // Remove common prefixes and use the remaining text
  const cleaned = message
    .replace(
      /^(?:describe|write a (?:product )?description for|create a (?:product )?description for|write about|tell me about)\s+/i,
      "",
    )
    .replace(/\s*$/, "");

  if (cleaned.length > 3) return cleaned;
  return "this product";
}

// ── Helper: detect platform ──
function detectPlatform(message: string): "tiktok" | "facebook" | "google" {
  const lower = message.toLowerCase();
  if (lower.includes("tiktok")) return "tiktok";
  if (lower.includes("facebook") || lower.includes("fb")) return "facebook";
  if (lower.includes("google")) return "google";
  return "tiktok"; // default
}

// ── Helper: detect category ──
function detectCategory(message: string): "tech" | "health" | "home" | undefined {
  const lower = message.toLowerCase();
  if (lower.includes("tech") || lower.includes("electronic") || lower.includes("gadget") || lower.includes("phone") || lower.includes("charger")) return "tech";
  if (lower.includes("health") || lower.includes("fitness") || lower.includes("wellness") || lower.includes("yoga") || lower.includes("gym")) return "health";
  if (lower.includes("home") || lower.includes("kitchen") || lower.includes("decor") || lower.includes("living")) return "home";
  return undefined;
}

// ── Helper: detect analytics metric ──
function detectMetric(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("conversion")) return "conversionRate";
  if (lower.includes("revenue")) return "revenue";
  if (lower.includes("profit") || lower.includes("margin")) return "profit";
  if (lower.includes("return")) return "returnRate";
  if (lower.includes("aov") || lower.includes("average order")) return "averageOrderValue";
  if (lower.includes("traffic")) return "trafficChannel";
  return "general";
}

// ═══════════════════════════════════════════════════════════
// Public API
// ═══════════════════════════════════════════════════════════

export function getProductDescription(
  productName?: string,
  category?: string,
  features?: string,
): string {
  const name = productName || "this product";
  const cat = category || "general";

  const descriptions: Record<string, string[]> = {
    tech: [
      `**${name} — Product Description**

**Headline:** Upgrade Your Tech Game with the ${name}

**Short Description (for product cards):**
Experience next-level performance with the ${name} — designed for modern users who demand reliability, speed, and style in one sleek package.

**Full Description:**
Say goodbye to slow, outdated accessories. The ${name} combines cutting-edge technology with a premium build that feels as good as it looks. Whether you're working from home, commuting, or hitting the gym, this device keeps you powered and connected all day long.

**Key Features:**
- Advanced chipset for seamless performance
- Premium materials — built to last, not to landfill
- Universal compatibility with all major devices
- Compact, travel-friendly design
- 12-month warranty for peace of mind

**Why Customers Love It:**
"Finally, a product that actually delivers what it promises. I've tried 4 different brands and this is the one I'm sticking with." — verified buyer

**Price Anchor:** Compare at $XX. Retailers charge $XX+. Get it here for just $XX.XX.

**Upsell Opportunity:** Bundle with a matching protective case for +$9.99. Average order value increases 40% when bundled.

**SEO Keywords:** ${name}, best tech accessories 2026, premium ${cat} gear, must-have gadgets, top-rated ${cat} products`,
    ],
    health: [
      `**${name} — Product Description**

**Headline:** Transform Your Wellness Journey with the ${name}

**Short Description (for product cards):**
Elevate your daily routine with the ${name} — the wellness essential that fitness enthusiasts and beginners alike are adding to their regimen.

**Full Description:**
Your health is your greatest asset. The ${name} makes it easy to stay consistent with your wellness goals, whether you're crushing a morning workout or winding down after a long day. Ergonomically designed and built with premium materials, it's the upgrade your routine deserves.

**Key Features:**
- Ergonomic design for maximum comfort and effectiveness
- Lightweight and portable — take it anywhere
- Easy to clean and maintain
- Suitable for all fitness levels
- Backed by 2,000+ 5-star reviews

**Why Customers Love It:**
"I was skeptical at first, but after 3 weeks of consistent use, I'm seeing real results. My recovery time has improved and I actually look forward to my sessions now." — verified buyer

**Price Anchor:** Similar products retail for $XX.XX. Get premium quality at an accessible price: $XX.XX.

**Upsell Opportunity:** Pair with our resistance band set for a complete home workout package.

**SEO Keywords:** ${name}, best wellness products 2026, fitness essentials, home gym must-haves, top-rated health gear`,
    ],
    home: [
      `**${name} — Product Description**

**Headline:** Make Every Room Feel Like Home with the ${name}

**Short Description (for product cards):**
The ${name} brings style, function, and that cozy feeling together — the home upgrade you didn't know you needed.

**Full Description:**
Your home should be your sanctuary. The ${name} combines thoughtful design with everyday practicality, turning ordinary spaces into spaces you'll love spending time in. From morning routines to evening wind-downs, it's the subtle touch that makes a big difference.

**Key Features:**
- Premium, eco-friendly materials
- Versatile design fits any décor style
- Easy setup — ready to use in under 5 minutes
- Space-saving form factor
- Makes a perfect housewarming gift

**Why Customers Love It:**
"This completely changed the vibe of my living room. My friends keep asking where I got it. Definitely ordering another for the bedroom!" — verified buyer

**Price Anchor:** Interior designers charge hundreds for this look. Get it for $XX.XX.

**Upsell Opportunity:** Customers who buy this also purchase matching accessories. Recommend the full set for +$14.99.

**SEO Keywords:** ${name}, best home goods 2026, home décor trends, must-have home items, affordable home upgrades`,
    ],
    general: [
      `**${name} — Product Description**

**Headline:** Discover Why Everyone's Talking About the ${name}

**Short Description:**
The ${name} delivers exactly what you need — no gimmicks, just quality. See why it's one of our fastest-selling products.

**Full Description:**
We searched for a product that actually lives up to the hype, and this is it. The ${name} is built for people who value quality, functionality, and getting real value for their money. Simple to use, built to last, and priced fairly.

**Key Features:**
- Thoughtfully designed for everyday use
- High-quality materials and construction
- Easy to use right out of the box
- Excellent customer reviews
- Fast shipping from our trusted suppliers

**Why It's a Best-Seller:**
Consistently rated 4.5+ stars across all platforms. Customers keep coming back for more — and telling their friends.

**Perfect For:**
- Everyday use
- Gift-giving
- First-time buyers in this category

**SEO Keywords:** ${name}, trending products 2026, best-selling items, top-rated products, viral products`,
    ],
  };

  const categoryKey = cat in descriptions ? cat : "general";
  const options = descriptions[categoryKey];
  return options[Math.floor(Math.random() * options.length)];
}

export function getAdScript(productName?: string, platform?: string): string {
  const name = productName || "this product";
  const plat = (platform || "tiktok") as "tiktok" | "facebook" | "google";
  const fmt = adFormats[plat] || adFormats.tiktok;

  const scripts: Record<string, string[]> = {
    tiktok: [
      `**TikTok Ad Script for "${name}"** 🎬

**Format:** ${fmt.structure}
**Duration:** ${fmt.timing}
**Tone:** ${fmt.tone}

---

**[HOOK — 0:00–0:03]**
_(Direct-to-camera, bold text overlay: "STOP scrolling. This changes everything.")_
"Wait. Before you scroll past — have you ever wished you had something that just... works?"

**[PROBLEM — 0:03–0:08]**
_(Cut to b-roll of common frustration — messy situation the product solves. Text overlay: "Sound familiar?")_
"You know that feeling when [pain point]? Yeah. We've all been there."

**[SOLUTION — 0:08–0:18]**
_(Quick cuts of product in action: unboxing → setup → result. Upbeat trending audio underneath.)_
"Meet the ${name}. Literally [main benefit in 3 words]. Watch this..."

**[DEMO MOMENT — 0:18–0:23]**
_(Tight close-up of the product's best feature. Text overlay: "No editing. Real results.")_
"See that? One [action] and it's done. No setup. No hassle. Just [benefit]."

**[CTA — 0:23–0:28]**
_(Back to camera. Text overlay: "Link in bio 🔗")_
"Link's in our bio. Grab yours before they're gone — last restock sold out in 4 days."

**Pro Tips:**
- Use trending audio from the TikTok sounds library (filter by "TikTok Viral")
- Film in natural light for authenticity
- Keep the first 2 seconds visually unexpected to stop the scroll
- Add captions — 70% of TikTok users watch without sound initially

**Hashtags:** #TikTokMadeMeBuyIt #${name.replace(/\s+/g, "")} #MustHaves #AmazonFinds #ViralProducts`,
    ],
    facebook: [
      `**Facebook Ad Script for "${name}"** 📘

**Format:** ${fmt.structure}
**Duration:** ${fmt.timing}
**Tone:** ${fmt.tone}

---

**Primary Text (the main ad copy):**

Ever notice how [pain point] eats up your time and energy every single day?

You're not alone. Thousands of people deal with this exact frustration — and most of them just accept it.

But not you. You're here because you're ready for something better.

That's where the ${name} comes in.

Unlike [competitor/alternative], the ${name} was designed from the ground up to [main benefit]. No complicated setup. No learning curve. Just [outcome] from day one.

Here's what you get:
✅ [Feature 1 with benefit]
✅ [Feature 2 with benefit]
✅ [Feature 3 with benefit]
✅ 30-day money-back guarantee — love it or return it

Over 2,000 customers have already made the switch. Their average rating? 4.7 stars.

Don't settle for mediocrity. Click below and see what the hype is about.

👉 [Shop Now — Limited Stock]

---

**Headline (the bold text above the image):**
Finally, a ${name.split(" ").slice(0, 3).join(" ")} That Actually Works

**Description (below headline):**
Premium quality. Zero hassle. Ships free on orders over $50.

**Carousel Card Sequence (if using carousel format):**
Card 1: The problem this product solves
Card 2: Product hero shot on white background
Card 3: Feature highlight — the #1 thing customers love
Card 4: Lifestyle shot — product in use
Card 5: Review screenshot + "Shop Now" CTA

**Targeting Suggestions:**
- Interest: [relevant interests based on product category]
- Lookalike audience: 3% of your past purchasers
- Age: 22–45
- Placement: Feed + Stories (avoid Right Column)`,
    ],
    google: [
      `**Google Ads Copy for "${name}"** 🔍

**Format:** ${fmt.structure}
**Tone:** ${fmt.tone}

---

**Responsive Search Ad (15 headlines, 4 descriptions):**

*Headlines (max 30 characters each):*
1. ${name.split(" ").slice(0, 3).join(" ")} — Shop Now
2. Best ${name.split(" ").slice(0, 3).join(" ")} 2026
3. ${name.split(" ").slice(0, 4).join(" ")}
4. Top-Rated ${catLabel(name)} Online
5. Free Shipping on ${name.split(" ").slice(0, 3).join(" ")}
6. Premium ${catLabel(name)} — On Sale
7. ${name.split(" ").slice(0, 3).join(" ")} | 30-Day Guarantee
8. Buy ${name.split(" ").slice(0, 3).join(" ")} Today
9. Limited Stock — Order Now
10. #1 ${catLabel(name)} of 2026
11. Shop ${name.split(" ").slice(0, 3).join(" ")}
12. Award-Winning ${catLabel(name)}
13. ${name.split(" ").slice(0, 4).join(" ")} | Best Price
14. Official Store — ${name.split(" ").slice(0, 3).join(" ")}
15. Don't Miss Out — Shop ${name.split(" ").slice(0, 3).join(" ")}

*Descriptions (max 90 characters each):*
1. Premium quality ${catLabel(name).toLowerCase()} with free shipping. Thousands of 5-star reviews. Shop the official store now.
2. Why pay more? Get the best ${name.split(" ").slice(0, 3).join(" ")} at the best price. 30-day money-back guarantee included.
3. Looking for a reliable ${name.split(" ").slice(0, 3).join(" ")}? We've got you covered. Fast delivery, hassle-free returns.
4. Join 2,000+ happy customers. The ${name.split(" ").slice(0, 4).join(" ")} delivers exactly what you need. Order today.

**Sitelink Extensions:**
- Best Sellers
- Free Shipping Over $50
- Customer Reviews
- 30-Day Returns

**Callout Extensions:**
- Free Shipping
- 24/7 Support
- Secure Checkout
- Money-Back Guarantee

**Keyword Strategy:**
- Broad match: +${name.replace(/\s+/g, " +").toLowerCase()}
- Phrase match: "${name.toLowerCase()}" "${catLabel(name).toLowerCase()} online"
- Exact match: [${name.toLowerCase()}] [buy ${name.toLowerCase()}]

**Negative Keywords:** free, cheap, DIY, second hand, used, rental`,
    ],
  };

  const options = scripts[plat] || scripts.tiktok;
  return options[Math.floor(Math.random() * options.length)];
}

function catLabel(name: string): string {
  return "Product";
}

export function getTrendingProducts(category?: string): string {
  const filtered = category
    ? trendingProductPool.filter((p) => p.category === category)
    : trendingProductPool;
  const selected = pick(filtered.length >= 3 ? filtered : trendingProductPool, 4);

  let response = `**🔥 Trending Products${category ? ` in ${category.charAt(0).toUpperCase() + category.slice(1)}` : ""} — ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}**\n\n`;

  response +=
    "I've analyzed current market data across AliExpress, TikTok, and Google Trends. Here are the products gaining serious traction right now:\n\n";

  selected.forEach((p, i) => {
    response += `### ${i + 1}. ${p.name}\n`;
    response += `- **Category:** ${p.category.charAt(0).toUpperCase() + p.category.slice(1)}\n`;
    response += `- **Supplier Cost:** $${p.cost.toFixed(2)} | **Sell Price:** $${p.sellPrice} | **Margin:** ${p.margin}%\n`;
    response += `- **Trend:** ${p.trend}\n`;
    response += `- **Competition:** ${p.saturation}\n`;
    response += `- **Marketing Angle:** ${p.angle}\n\n`;
  });

  response += "---\n\n";
  response += "**💡 Quick Recommendation:** ";
  response += `Start with **${selected[0].name}** — it has the strongest trend signal and lowest competition of the group. `;
  response +=
    "Order a sample first, film authentic UGC content, and test with a $20/day TikTok ad budget. Scale the winners, kill the losers.\n\n";
  response +=
    "Want me to write a product description or ad script for any of these? Just ask!";

  return response;
}

export function getAnalyticsInsight(metric?: string): string {
  const m = metric || "general";

  const insights: Record<string, string> = {
    conversionRate: `**📊 Conversion Rate Analysis**

Your current conversion rate is **3.2%** — here's what that means and how to improve it.

**Benchmark Context:**
- Industry average for dropshipping stores: 1.5–2.5%
- Top-performing stores (top 20%): 3.5–5%
- Your store: **3.2%** ✅ (above average — strong position)

**What's Working Well:**
Your conversion rate suggests your product pages and pricing are resonating with visitors. Most dropshippers struggle to break 2%, so you're doing something right — likely your product selection and ad targeting.

**3 Ways to Push to 4%+:**

1. **Add urgency without being pushy.** A simple "🔥 Selling fast — 12 bought today" badge on product pages can lift conversions 8–12%. Real scarcity works; fake scarcity backfires.

2. **Improve your product images.** Stores using 5+ high-quality images (including lifestyle shots and size references) convert 30% better than those with only supplier photos. Order samples and take your own.

3. **Optimize your checkout flow.** Every extra click in checkout costs you ~10% of potential buyers. Enable one-click checkout, auto-fill addresses, and show trust badges (SSL, money-back guarantee) prominently.

**Quick Wins This Week:**
- Add a sticky "Add to Cart" button on mobile product pages (boosts mobile CVR ~18%)
- Test free shipping thresholds ("Free shipping on orders over $40")
- Install an exit-intent popup with a 10% discount code`,
    revenue: `**💰 Revenue Analysis**

**Your Current Revenue: $48,250.75 (last 30 days)**

**Revenue Breakdown:**
- Average daily revenue: ~$1,608
- Top revenue day: ~$2,500 (typically weekends)
- Slowest day: ~$500 (Mondays)

**Benchmark Check:**
- The median dropshipping store does $5,000–$15,000/month
- Stores in the top 25% do $30,000–$80,000/month
- **You're at $48K/month** — solidly in the top tier ✅

**Revenue Growth Levers:**

1. **Increase AOV (Average Order Value).** Currently at $125.65. If you push this to $150 through bundling and cross-sells, that's an extra $9,400/month without spending a dollar more on ads. Recommend: "Frequently bought together" widget + post-purchase upsell ("Add [complementary product] for $X more").

2. **Improve repeat purchase rate.** Acquiring a new customer costs 5–7× more than retaining one. Set up a post-purchase email sequence (Day 3: "How are you liking it?", Day 14: complementary product recommendation).

3. **Expand winning products.** Your tech accessories category is performing well (+23% trend). Double down: test 2 new tech products this week with small ad budgets. Winners get scaled; losers get cut.

**Revenue Forecast (if you implement these):**
- Base case: $52K/month (+8%)
- Optimistic: $58K/month (+20%)`,
    profit: `**💎 Profit & Margin Analysis**

**Current Numbers:**
- Total Revenue: $48,250.75
- Total Profit: $14,475.22
- **Overall Margin: 30.0%**

**Benchmark Context:**
- Average dropshipping margin: 15–25%
- Healthy margin target: 25–35%
- Exceptional margin: 35%+
- **Your margin: 30.0%** ✅ (healthy, room to grow)

**Product Margin Breakdown:**
- Your tech products average 60–70% margin (excellent)
- Health & wellness products average 55–65% (strong)
- Home goods average 60–67% (strong)

**How to Increase Profit Without Raising Prices:**

1. **Negotiate supplier rates.** You're doing consistent volume. Reach out to your top suppliers and ask for a 5–10% bulk discount. Even a $0.50/product reduction on 384 orders/month = $192/month extra profit.

2. **Reduce shipping costs.** Your suppliers may have cheaper shipping options you haven't checked. CJ Dropshipping and Zendrop both offer warehouse-to-warehouse shipping that can cut costs 30%.

3. **Cut low-margin products.** Audit your catalog. Any product under 50% margin should either be re-priced or dropped unless it's a deliberate traffic driver.

4. **Upsell aggressively.** Post-purchase upsells have near-zero cost. Adding a $10 upsell to 20% of orders = $768/month extra pure profit.

**Profit Maximizer Tip:**
Focus on your top 5 products by profit contribution (not revenue). Likely your wireless earbuds, phone cases, and resistance bands are doing the heavy lifting. Give these products the best ad placements and most frequent restocks.`,
    returnRate: `**📦 Return Rate Analysis**

**Your Return Rate: 2.1%**

**Benchmark Context:**
- E-commerce average: 15–20% (including apparel, which skews high)
- Dropshipping average: 3–8%
- Best-in-class dropshippers: under 2%
- **Your rate: 2.1%** ✅ (excellent — near best-in-class)

**Why Your Return Rate Is Low (What's Working):**
- Your product descriptions likely set accurate expectations (misleading descriptions are the #1 cause of returns)
- You're selling relatively low-complexity products (tech accessories and home goods have inherently lower return rates than apparel)
- Your quality suppliers are delivering consistent products

**Keep It Low:**

1. **Add size guides and dimension visuals** to every product page. "Didn't fit" / "Smaller than expected" is the #1 return reason in dropshipping. A simple photo showing the product next to a common object (phone, hand, coin) reduces this by ~40%.

2. **Record unboxing videos** for your top 5 products and add them to product pages. Customers who watch an unboxing video return items 23% less often.

3. **Proactive post-purchase support.** Send a "How's everything?" email 3 days after delivery. Catching issues early turns potential returns into happy customers (offer a partial refund or replacement instead of a full return).

**Watch Out For:**
- If returns spike above 3%, immediately check your top 2 suppliers' quality
- Track return reasons in a simple spreadsheet — patterns will emerge quickly`,
    averageOrderValue: `**🛒 Average Order Value (AOV) Analysis**

**Your AOV: $125.65**

**Benchmark Context:**
- Average dropshipping AOV: $45–$75
- Strong AOV: $80–$120
- Excellent AOV: $120+
- **Your AOV: $125.65** 🔥 (excellent — top 15% of stores)

**What's Driving Your High AOV:**
Your product pricing is well-positioned in the $15–$70 range, and you're likely getting multi-item orders. Your tech accessories ($25–$43 range) create natural bundling opportunities.

**Push AOV to $150+:**

1. **Free shipping threshold.** Set it at $150 (20% above current AOV). This is the single most effective AOV booster in e-commerce. Customers will add $25 more to save $4.99 shipping — it's irrational but proven.

2. **Tiered bundles.** "Buy 2, save 10%. Buy 3, save 15%." Display the savings prominently. This works especially well with your tech accessories.

3. **Post-purchase one-click upsell.** Immediately after checkout (before the thank-you page), offer a complementary product at 20% off. "Customers who bought [X] also added [Y] — want it for $X more?" 5–10% of customers accept.

4. **Product page cross-sells.** Add a "Complete Your Setup" section with 2–3 complementary products. Keep total under $200.

**ROI Check:**
If you move AOV from $125.65 to $150 on the same traffic (384 orders/month), that's an extra $9,350/month in revenue. At 30% margin, that's $2,805/month pure profit from one optimization.`,
    trafficChannel: `**📈 Traffic Channel Analysis**

**Your Top Channel: TikTok Organic**

This is actually a great position to be in. TikTok organic traffic is:
- Free (zero ad spend)
- Highly engaged (users are in discovery mode)
- Viral-capable (one hit video can 10× your traffic overnight)

**Channel Strategy Recommendations:**

**TikTok Organic (Current: #1)** 🔥
- Post 3–5× daily. Yes, daily. The algorithm rewards consistency.
- Repurpose every video concept in 3 formats: unboxing, demo, and review.
- Use trending sounds within 24 hours of them appearing.
- Reply to comments with video replies — this is an underused growth hack.

**Add: TikTok Ads ($20–$50/day test)**
- Your organic success suggests paid TikTok will work well.
- Start with Spark Ads (boost your best organic posts).
- KPI: Aim for $0.30–$0.60 CPC, 1.5%+ CTR.

**Diversify Into:**
- **Pinterest** — Long shelf life for product pins. A pin today can drive traffic for months. Great for home goods and wellness products.
- **Facebook/Instagram** — Run retargeting ads to your TikTok visitors. 70% of first-time visitors won't buy — retargeting brings them back.

**What to Avoid:**
Don't spread yourself thin. Master TikTok → add one channel → master that → repeat. Multi-channel too early dilutes effort.`,
    general: `**📊 Store Analytics Overview**

Here's a snapshot of your store performance based on current data:

| Metric | Your Store | Industry Avg | Status |
|--------|-----------|--------------|--------|
| Revenue (30d) | $48,250.75 | $10,000 | 🔥 Excellent |
| Profit Margin | 30.0% | 20% | ✅ Strong |
| Conversion Rate | 3.2% | 2.0% | ✅ Above Avg |
| Avg Order Value | $125.65 | $65 | 🔥 Excellent |
| Return Rate | 2.1% | 5% | ✅ Very Low |

**Key Takeaway:** Your store is performing well above average across every metric. The foundation is solid. The next phase isn't about fixing problems — it's about scaling what's already working.

**Three Focus Areas for the Next 30 Days:**

1. **Scale winning products.** Identify your top 5 products by profit (not just revenue) and increase ad spend on them by 20% every 3–4 days as long as ROAS stays above 2.0.

2. **Raise your AOV.** At $125.65 you're already strong, but moving to $150 through bundling and cross-sells is the highest-ROI lever available to you right now.

3. **Launch email flows.** You have 384 customers — but are you emailing them? A basic welcome series + abandoned cart flow typically recovers 10–15% of lost sales immediately.

**Want a deeper dive on any specific metric?** Ask me about your conversion rate, revenue, profit, average order value, return rate, or traffic channels. I'll give you benchmarks, diagnosis, and actionable steps.`,
  };

  return insights[m] || insights.general;
}

export function getNicheSuggestions(): string {
  const niches = [
    {
      name: "Smart Home Accessories for Renters",
      why: "60M+ US renters can't do permanent installations. Products like smart plugs, peel-and-stick LED lighting, and over-the-door organizers are perfect. Low competition, high demand, and TikTok loves 'renter-friendly' content.",
      starterProducts: "Smart plugs, under-cabinet motion lights, removable wallpaper panels, over-door hooks",
      margin: "55–70%",
    },
    {
      name: "Desk Setup & Productivity Gear",
      why: "Remote work is permanent for 35% of the workforce. Everyone wants an aesthetic desk setup. Cable management, monitor stands, ergonomic accessories — this niche has passionate buyers and high AOV.",
      starterProducts: "Cable organizers, monitor risers, ergonomic mice, desk mats, magnetic cable clips",
      margin: "60–75%",
    },
    {
      name: "Pet Tech & Accessories",
      why: "Pet spending hit $147B in 2025 and keeps growing. Pet tech (GPS trackers, smart feeders, self-cleaning litter boxes) is under-served in dropshipping. Pet owners are emotionally driven buyers — high conversion, low price sensitivity.",
      starterProducts: "GPS pet trackers, collapsible water bowls, pet camera mounts, interactive treat dispensers",
      margin: "50–70%",
    },
    {
      name: "Eco-Friendly Kitchen Swaps",
      why: "The sustainability trend isn't slowing down. Reusable food storage, beeswax wraps, compostable cleaning tools — millennials and Gen Z pay premium for eco-friendly. Facebook groups for 'zero waste' have millions of members.",
      starterProducts: "Reusable silicone bags, beeswax wraps, bamboo utensil sets, compostable sponges",
      margin: "55–75%",
    },
    {
      name: "Travel Comfort & Organization",
      why: "Travel is back to pre-pandemic levels. Packing cubes, neck pillows, tech organizers, and portable accessories are consistently strong sellers. Peak seasons (summer + holidays) create predictable demand spikes.",
      starterProducts: "Packing cube sets, magnetic cable organizers, airplane footrests, portable door locks",
      margin: "60–80%",
    },
  ];

  const selected = pick(niches, 3);

  let response = `**🎯 Profitable Niche Suggestions — ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}**\n\n`;
  response +=
    "Based on current market trends, competition analysis, and margin potential, here are 3 niches worth exploring:\n\n";

  selected.forEach((n, i) => {
    response += `### ${i + 1}. ${n.name}\n`;
    response += `**Why This Niche:** ${n.why}\n`;
    response += `**Starter Products:** ${n.starterProducts}\n`;
    response += `**Expected Margins:** ${n.margin}\n\n`;
  });

  response += "---\n\n";
  response += "**💡 How to Validate a Niche (Before You Invest):**\n";
  response += "1. Search the niche on TikTok — are there videos with 100K+ views?\n";
  response += "2. Check AliExpress — are there at least 5–10 products with 500+ orders?\n";
  response += "3. Google Trends — is interest growing or stable (not declining)?\n";
  response += "4. Spy on competitors — use the Facebook Ad Library to see who's running ads\n\n";
  response +=
    "Pick the niche that excites you most. Enthusiasm shows in your content, and content is what sells in 2026. Want me to suggest specific products in any of these niches? Just ask!";

  return response;
}

export function getGeneralResponse(message: string): string {
  const lower = message.toLowerCase();

  // Dropshipping fundamentals
  if (lower.includes("dropshipping") && (lower.includes("start") || lower.includes("begin") || lower.includes("how"))) {
    return `**🚀 How to Start Dropshipping — A Quick Guide**

Great question! Here's the no-fluff path to get your first sale:

**Step 1: Pick a Niche (Not a Product)**
Don't build a "general store." Pick a specific audience. Examples: desk setup enthusiasts, home workout beginners, pet owners. A focused store converts 3× better.

**Step 2: Find 5–10 Products**
Use AliExpress, CJ Dropshipping, or Spocket. Look for:
- Products solving a clear problem
- $15–$50 price range (sweet spot for impulse buys)
- 4+ star reviews on the supplier listing
- Shipping time under 14 days

**Step 3: Build a Simple Store**
Keep it clean. Homepage → Collection pages → Product pages. No clutter. Your job is to make the product look irresistible, not to win design awards.

**Step 4: Drive Traffic**
- TikTok organic (free, high reach, but needs consistency)
- TikTok/Facebook ads ($20/day test budget)
- Don't try 5 channels at once. Master one.

**Step 5: Fulfill & Iterate**
First sale? Ship it fast. Customer happy → ask for a review. Customer unhappy → refund immediately. Learn from both.

**The #1 Mistake Beginners Make:**
Waiting until the store is "perfect" to launch. Launch messy. Improve based on real data, not guesses.

Want me to suggest a niche or find trending products? I can help with that!`;
  }

  // Product research
  if (lower.includes("product") && (lower.includes("find") || lower.includes("research") || lower.includes("choose"))) {
    return `**🔍 How to Find Winning Products**

Here's my proven process for finding products that actually sell:

**The "Winning Product" Checklist:**
✅ Solves a clear problem or fulfills a strong desire
✅ Has a "wow" factor (makes people say "I need that")
✅ Priced between $15–$50 (impulse-buy range)
✅ Not available at Walmart/Target/Amazon (or at least not obvious)
✅ Can be demoed well in a 15-second video

**Where to Find Them (In Order of Effectiveness):**

1. **TikTok Creative Center** — Free. See what products are being advertised right now. Filter by your niche.

2. **AliExpress Dropshipping Center** — Free. Sort by "7-day sales growth." Products spiking here often haven't hit saturation yet.

3. **Facebook Ad Library** — Free. Search "free shipping" or "50% off" and filter by active ads. See what competitors are scaling.

4. **Minea / PiPiAds** — Paid but worth it. See exact ad performance data (views, engagement, how long the ad has been running).

**Red Flags to Avoid:**
- Product has 500+ nearly identical listings on AliExpress → saturated
- Shipping takes 30+ days → customers will refund
- Product breaks easily → high return rate kills your margins

Want me to show you what's trending right now? Ask me for trending products in any category!`;
  }

  // Marketing tips
  if (lower.includes("market") || lower.includes("ad") || lower.includes("advertising") || lower.includes("promote")) {
    return `**📣 Marketing Your Dropshipping Store**

The days of "just run Facebook ads and profit" are over. Here's what works in 2026:

**Tier 1: TikTok Organic (Free)**
- Your #1 growth lever. 3–5 posts/day, every day.
- Content formula: Unboxing video → Demo/use case → Customer reaction → "Link in bio"
- Use trending sounds within 24 hours of them appearing
- Reply to every comment with a video reply (algorithm boost)

**Tier 2: Paid Ads (Start Small)**
- **TikTok Spark Ads:** Boost your best organic posts. $20/day test budget. Kill anything over $0.80 CPC after 3 days.
- **Facebook/Instagram:** Carousel ads showing product from multiple angles. Retarget website visitors — they're 3× more likely to convert.
- **Google Shopping:** Only after you have 10+ sales and reviews. Not for brand-new stores.

**Tier 3: Email & SMS (Highest ROI)**
- Welcome series (3 emails): Brand story → Best sellers → First-purchase discount
- Abandoned cart (3 emails): Reminder → Social proof → Urgency
- Post-purchase: "How are you liking it?" → Cross-sell → Review request

**Budget Allocation (Starting at $500/month):**
- 60% TikTok ads (testing new creatives)
- 25% Facebook retargeting
- 15% Email/SMS tools

**The Golden Rule:** Test fast. If an ad has a ROAS under 1.5 after spending $30, kill it. If ROAS is 2.0+, scale it. No emotional attachment to ad creatives.`;
  }

  // Suppliers
  if (lower.includes("supplier") || lower.includes("aliexpress") || lower.includes("fulfill")) {
    return `**📦 Supplier & Fulfillment Guide**

Your store currently has 5 suppliers connected — here's how to get the most from each:

**Your Current Supplier Lineup:**
| Supplier | Specialty | Best For |
|----------|-----------|----------|
| AliExpress | Everything, lowest prices | Testing new products, small orders |
| CJDropshipping | Faster shipping, US warehouses | Scaling winners, US customers |
| Spocket | US/EU suppliers, fast delivery | Premium positioning, low return rates |
| Zendrop | Branded packaging, automation | Building a real brand |
| Printful | Print-on-demand | Custom designs, apparel, home décor |

**Supplier Management Tips:**

1. **Always have a backup supplier.** If your primary supplier runs out of stock (and they will), you need a second source ready. I recommend CJDropshipping as your primary and AliExpress as backup for most products.

2. **Request samples.** Order one unit of every new product before listing it. Check quality, packaging, and actual shipping time. A bad product = returns = lost profit.

3. **Negotiate after 50+ orders.** Suppliers value consistent volume. After 50 orders of the same product, ask for a 5–10% discount. Most will say yes.

4. **Watch shipping times.** Anything over 14 days to the US will hurt your conversion rate. CJDropshipping and Zendrop offer 7–12 day shipping to the US — worth the slightly higher product cost.

Want me to analyze your supplier performance or suggest alternatives for a specific product?`;
  }

  // Pricing
  if (lower.includes("price") || lower.includes("margin") || lower.includes("profit") && lower.includes("how")) {
    return `**💰 Pricing Strategy for Dropshipping**

Pricing is the lever that most directly impacts your profit. Here's how to do it right:

**The Golden Formula:**
**Sell Price = (Supplier Cost × 3) → Round to nearest .99**

Example: Cost $10 → Sell $29.99

This gives you:
- ~67% gross margin before ads
- Room for a 20% discount without losing money
- A price point that signals quality without scaring buyers

**Advanced Pricing Strategy:**

1. **Tier Your Catalog:**
   - **Entry products ($15–$25):** Low margin (50%), high volume. These bring customers in the door.
   - **Core products ($25–$50):** Standard margin (60–70%). Your bread and butter.
   - **Premium products ($50–$100):** High margin (70–80%). Lower volume but higher profit per sale.

2. **Psychological Pricing Tricks:**
   - Use .99 endings (proven 8–12% conversion lift)
   - Show "Compare at" prices: ~~$49.99~~ **$29.99** (anchoring effect)
   - Bundle: "Buy 2, save 15%" lifts AOV by ~20%
   - Free shipping threshold: Set 20% above your current AOV

3. **Never Compete on Price:**
   - If someone sells cheaper, let them. Compete on: better content, better brand, better customer experience.
   - Race-to-the-bottom pricing kills your margins and attracts the worst customers.

Your store currently has strong margins (30% overall). Keep that discipline — your profit numbers prove it works.`;
  }

  // Store optimization
  if (lower.includes("conversion") || lower.includes("optimize") || lower.includes("improve") || lower.includes("store")) {
    return `**🏪 Store Optimization Tips**

Small changes to your store can create big lifts in conversion rate. Here are the highest-impact improvements:

**1. Product Page Optimization (Highest ROI)**
- 5+ high-quality images (supplier photos alone don't convert)
- At least one lifestyle image (product in use, not just white background)
- Size/dimension reference photo (product next to a hand or common object)
- Bullet-point features, not paragraphs (people scan, they don't read)
- Reviews section (import from AliExpress if you don't have your own yet)

**2. Trust Signals**
- Money-back guarantee badge (reduces purchase anxiety)
- SSL certificate (you have this — make sure the padlock icon shows)
- "As seen on" social proof (even if it's just "Trending on TikTok")
- Real-time activity: "12 people are viewing this right now"

**3. Checkout Flow**
- One-page checkout if possible (every extra step loses ~10% of buyers)
- Guest checkout option (don't force account creation)
- Multiple payment methods: card + PayPal + Apple Pay + Google Pay
- Trust badges near the "Place Order" button

**4. Mobile Experience**
- 70%+ of your traffic is likely mobile. Test your store on an actual phone.
- Buttons should be thumb-friendly (44px minimum tap target)
- Images should load fast (compress to under 200KB)
- Sticky "Add to Cart" button on mobile product pages

**Quick Wins This Week:**
Add 2 lifestyle images to your top 3 products and watch conversion rate. It's the simplest, highest-ROI change you can make.`;
  }

  // Default — helpful, general response
  const generalResponses = [
    `**👋 Hey there!**\n\nGreat question! Here's what I can help you with:\n\n- 🔥 **Trending products** — Ask me "What's trending in tech/health/home?"\n- ✍️ **Product descriptions** — "Write a description for [product name]"\n- 🎬 **Ad scripts** — "Create a TikTok ad for [product name]"\n- 📊 **Analytics** — "Analyze my conversion rate" or "How's my revenue doing?"\n- 🎯 **Niche research** — "Suggest a profitable niche"\n- 💰 **Pricing help** — "How should I price my products?"\n- 🚀 **Getting started** — "How do I start dropshipping?"\n\nJust ask me anything about your store, and I'll give you actionable, specific advice backed by real data. What would you like to explore?`,

    `**💬 I'm here to help with your dropshipping business!**\n\nBased on your store's current performance ($48K/month revenue, 3.2% conversion rate, 30% margin), you're in a strong position. Here are the top things I can assist with:\n\n- 📈 **Analytics deep dives** — I can break down any metric and give you benchmarks and action plans\n- 🔍 **Product research** — I'll surface trending products before they saturate\n- ✍️ **Copywriting** — Product descriptions, ad scripts, email copy — I do it all\n- 🎯 **Strategy** — Niche selection, pricing, scaling — ask me anything\n\nWhat's on your mind today?`,

    `**🤖 DropAI Assistant at Your Service**\n\nI've analyzed your store data and I'm ready to help. You're running 30 products across tech, health, and home categories, with 5 suppliers and growing revenue.\n\n**Popular things to ask me:**\n- "Find trending products in tech accessories"\n- "Write a TikTok ad for my wireless earbuds"\n- "How can I improve my conversion rate?"\n- "What's a good niche to get into?"\n- "How do I negotiate better supplier pricing?"\n\nPick any of these or ask your own question — I'm all ears! 👂`,
  ];

  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}
