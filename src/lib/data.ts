// ── Product ──
export interface Product {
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

// ── Order ──
export interface OrderItem {
  productName: string;
  productId: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Order {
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

// ── Supplier ──
export interface Supplier {
  id: string;
  name: string;
  platform: string;
  products: number;
  rating: number;
  status: "connected" | "disconnected";
  joinedAt: string;
}

// ── Analytics ──
export interface AnalyticsSummary {
  totalRevenue: number;
  totalProfit: number;
  totalOrders: number;
  conversionRate: number;
  averageOrderValue: number;
  returnRate: number;
  topTrafficChannel: string;
  dailyRevenue: { date: string; revenue: number; profit: number; orders: number }[];
  trafficSources: { source: string; percentage: number; color: string }[];
}

// ── Email Campaign ──
export interface EmailCampaign {
  id: string;
  name: string;
  type: "welcome" | "order_confirmation" | "shipping" | "abandoned_cart" | "supplier";
  subject: string;
  status: "active" | "paused" | "draft";
  sentCount: number;
  openRate: number;
  clickRate: number;
  lastSent: string;
  body: string;
}

// ── Mock Data ──
// 30 real products from the content plan (10 tech, 10 health, 10 home).
// Margin is computed from cost/price: Math.round(((price - cost) / price) * 100).
export const mockProducts: Product[] = [
  // ── Tech Accessories (1-10) ──
  { id: "prod-001", name: "AeroShield Shockproof Phone Case", category: "tech", cost: 7.5, price: 24.99, margin: Math.round(((24.99 - 7.5) / 24.99) * 100), stock: 156, image: "/placeholder.svg", supplier: "Printful", status: "active", createdAt: "2026-06-14T09:30:00.000Z" },
  { id: "prod-002", name: "NovaBuds Pro Wireless Earbuds", category: "tech", cost: 12.0, price: 39.99, margin: Math.round(((39.99 - 12.0) / 39.99) * 100), stock: 87, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-06-02T11:15:00.000Z" },
  { id: "prod-003", name: "VoltEdge 65W GaN Fast Charger", category: "tech", cost: 9.8, price: 29.99, margin: Math.round(((29.99 - 9.8) / 29.99) * 100), stock: 143, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-05-28T14:45:00.000Z" },
  { id: "prod-004", name: "FlexView Adjustable Phone Stand", category: "tech", cost: 5.2, price: 16.99, margin: Math.round(((16.99 - 5.2) / 16.99) * 100), stock: 42, image: "/placeholder.svg", supplier: "Spocket", status: "active", createdAt: "2026-05-19T08:00:00.000Z" },
  { id: "prod-005", name: "TitanShield 9H Screen Protector 3-Pack", category: "tech", cost: 5.0, price: 14.99, margin: Math.round(((14.99 - 5.0) / 14.99) * 100), stock: 198, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-05-10T16:20:00.000Z" },
  { id: "prod-006", name: "StreamCore 10\" Ring Light + Tripod", category: "tech", cost: 14.5, price: 42.99, margin: Math.round(((42.99 - 14.5) / 42.99) * 100), stock: 25, image: "/placeholder.svg", supplier: "CJDropshipping", status: "draft", createdAt: "2026-07-20T10:05:00.000Z" },
  { id: "prod-007", name: "CordZero Braided USB-C Cable 3-Pack", category: "tech", cost: 6.0, price: 18.99, margin: Math.round(((18.99 - 6.0) / 18.99) * 100), stock: 176, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-05-05T12:30:00.000Z" },
  { id: "prod-008", name: "AeroCharge 15W Wireless Charging Pad", category: "tech", cost: 10.5, price: 32.99, margin: Math.round(((32.99 - 10.5) / 32.99) * 100), stock: 64, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-06-25T09:00:00.000Z" },
  { id: "prod-009", name: "MiniPod Waterproof Bluetooth Speaker", category: "tech", cost: 13.8, price: 39.99, margin: Math.round(((39.99 - 13.8) / 39.99) * 100), stock: 51, image: "/placeholder.svg", supplier: "Spocket", status: "active", createdAt: "2026-04-30T15:40:00.000Z" },
  { id: "prod-010", name: "GlideMouse Ergonomic Vertical Mouse", category: "tech", cost: 8.9, price: 27.99, margin: Math.round(((27.99 - 8.9) / 27.99) * 100), stock: 112, image: "/placeholder.svg", supplier: "CJDropshipping", status: "active", createdAt: "2026-04-22T13:10:00.000Z" },

  // ── Health & Wellness (11-20) ──
  { id: "prod-011", name: "FlexStrong Resistance Bands 5-Level Set", category: "health", cost: 8.4, price: 25.99, margin: Math.round(((25.99 - 8.4) / 25.99) * 100), stock: 133, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-05-15T08:45:00.000Z" },
  { id: "prod-012", name: "ZenGrip Non-Slip Yoga Mat", category: "health", cost: 11.2, price: 34.99, margin: Math.round(((34.99 - 11.2) / 34.99) * 100), stock: 17, image: "/placeholder.svg", supplier: "Spocket", status: "draft", createdAt: "2026-07-18T11:25:00.000Z" },
  { id: "prod-013", name: "HydroFlow 32oz Insulated Water Bottle", category: "health", cost: 9.6, price: 27.99, margin: Math.round(((27.99 - 9.6) / 27.99) * 100), stock: 158, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-04-18T10:00:00.000Z" },
  { id: "prod-014", name: "PosturePro Adjustable Posture Corrector", category: "health", cost: 6.8, price: 19.99, margin: Math.round(((19.99 - 6.8) / 19.99) * 100), stock: 94, image: "/placeholder.svg", supplier: "CJDropshipping", status: "active", createdAt: "2026-06-08T14:30:00.000Z" },
  { id: "prod-015", name: "DeepRelief Mini Massage Gun", category: "health", cost: 19.9, price: 59.99, margin: Math.round(((59.99 - 19.9) / 59.99) * 100), stock: 38, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-05-22T09:55:00.000Z" },
  { id: "prod-016", name: "CoreRoller High-Density Foam Roller", category: "health", cost: 13.5, price: 39.99, margin: Math.round(((39.99 - 13.5) / 39.99) * 100), stock: 71, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-04-12T16:15:00.000Z" },
  { id: "prod-017", name: "FlexFit Compression Socks 3-Pair", category: "health", cost: 6.4, price: 19.99, margin: Math.round(((19.99 - 6.4) / 19.99) * 100), stock: 121, image: "/placeholder.svg", supplier: "CJDropshipping", status: "active", createdAt: "2026-05-30T12:40:00.000Z" },
  { id: "prod-018", name: "CalmAir Essential Oil Diffuser", category: "health", cost: 10.9, price: 32.99, margin: Math.round(((32.99 - 10.9) / 32.99) * 100), stock: 29, image: "/placeholder.svg", supplier: "Spocket", status: "draft", createdAt: "2026-07-22T09:10:00.000Z" },
  { id: "prod-019", name: "DreamSilk Cooling Sleep Mask", category: "health", cost: 5.1, price: 15.99, margin: Math.round(((15.99 - 5.1) / 15.99) * 100), stock: 165, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-04-08T13:50:00.000Z" },
  { id: "prod-020", name: "FlexMotivate Custom Workout Tank", category: "health", cost: 9.5, price: 29.99, margin: Math.round(((29.99 - 9.5) / 29.99) * 100), stock: 58, image: "/placeholder.svg", supplier: "Printful", status: "active", createdAt: "2026-06-20T15:35:00.000Z" },

  // ── Home Goods (21-30) ──
  { id: "prod-021", name: "AuraGlow LED Strip Lights 16ft", category: "home", cost: 8.9, price: 24.99, margin: Math.round(((24.99 - 8.9) / 24.99) * 100), stock: 149, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-04-02T10:25:00.000Z" },
  { id: "prod-022", name: "PlugSmart WiFi Smart Plug 2-Pack", category: "home", cost: 7.4, price: 21.99, margin: Math.round(((21.99 - 7.4) / 21.99) * 100), stock: 107, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-05-08T11:05:00.000Z" },
  { id: "prod-023", name: "CubeSpace Bamboo Desk Organizer", category: "home", cost: 12.6, price: 37.99, margin: Math.round(((37.99 - 12.6) / 37.99) * 100), stock: 46, image: "/placeholder.svg", supplier: "CJDropshipping", status: "active", createdAt: "2026-06-05T14:20:00.000Z" },
  { id: "prod-024", name: "ScentNest Soy Candle Trio", category: "home", cost: 9.2, price: 27.99, margin: Math.round(((27.99 - 9.2) / 27.99) * 100), stock: 23, image: "/placeholder.svg", supplier: "Printful", status: "draft", createdAt: "2026-07-25T08:40:00.000Z" },
  { id: "prod-025", name: "TidyDrawer Adjustable Drawer Dividers", category: "home", cost: 6.9, price: 19.99, margin: Math.round(((19.99 - 6.9) / 19.99) * 100), stock: 134, image: "/placeholder.svg", supplier: "Spocket", status: "active", createdAt: "2026-04-25T12:15:00.000Z" },
  { id: "prod-026", name: "MagnetSpice Magnetic Spice Rack", category: "home", cost: 7.8, price: 22.99, margin: Math.round(((22.99 - 7.8) / 22.99) * 100), stock: 88, image: "/placeholder.svg", supplier: "AliExpress", status: "active", createdAt: "2026-05-25T09:50:00.000Z" },
  { id: "prod-027", name: "BreezeMini Cordless Handheld Vacuum", category: "home", cost: 23.5, price: 69.99, margin: Math.round(((69.99 - 23.5) / 69.99) * 100), stock: 31, image: "/placeholder.svg", supplier: "CJDropshipping", status: "active", createdAt: "2026-06-18T15:00:00.000Z" },
  { id: "prod-028", name: "LuminaGlow Under-Cabinet Motion Lights", category: "home", cost: 10.2, price: 29.99, margin: Math.round(((29.99 - 10.2) / 29.99) * 100), stock: 77, image: "/placeholder.svg", supplier: "Zendrop", status: "active", createdAt: "2026-04-15T13:35:00.000Z" },
  { id: "prod-029", name: "GalleryWall Framed Canvas Art Print", category: "home", cost: 16.4, price: 49.99, margin: Math.round(((49.99 - 16.4) / 49.99) * 100), stock: 19, image: "/placeholder.svg", supplier: "Printful", status: "active", createdAt: "2026-07-02T10:55:00.000Z" },
  { id: "prod-030", name: "BrewMate 1L Cold Brew Coffee Maker", category: "home", cost: 13.9, price: 39.99, margin: Math.round(((39.99 - 13.9) / 39.99) * 100), stock: 62, image: "/placeholder.svg", supplier: "Spocket", status: "draft", createdAt: "2026-07-28T16:45:00.000Z" },
];

const FIRST_NAMES = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Henry", "Ivy", "Jack", "Karen", "Leo", "Mia", "Noah", "Olivia", "Paul", "Quinn", "Rose", "Sam", "Tina"];
const LAST_NAMES = ["Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Anderson", "Taylor", "Thomas", "Jackson", "White", "Harris", "Martin", "Thompson", "Moore", "Allen", "Clark"];

const CITIES = [
  { city: "New York", state: "NY", zip: "10001" },
  { city: "Los Angeles", state: "CA", zip: "90001" },
  { city: "Chicago", state: "IL", zip: "60601" },
  { city: "Houston", state: "TX", zip: "77001" },
  { city: "Phoenix", state: "AZ", zip: "85001" },
  { city: "Philadelphia", state: "PA", zip: "19101" },
  { city: "San Antonio", state: "TX", zip: "78201" },
  { city: "San Diego", state: "CA", zip: "92101" },
  { city: "Dallas", state: "TX", zip: "75201" },
  { city: "Miami", state: "FL", zip: "33101" },
];

const STREETS = ["123 Main St", "456 Oak Ave", "789 Elm St", "321 Pine Rd", "654 Maple Dr", "987 Cedar Ln", "147 Birch Blvd", "258 Walnut Way", "369 Cherry Ct", "741 Spruce Pl"];

export const mockOrders: Order[] = Array.from({ length: 50 }, (_, i) => {
  const product = mockProducts[i % 30];
  const statuses: Order["status"][] = ["pending", "processing", "shipped", "delivered", "delivered", "delivered", "cancelled"];
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
  const lastName = LAST_NAMES[i % LAST_NAMES.length];
  const fullName = `${firstName} ${lastName}`;
  const loc = CITIES[i % CITIES.length];
  const street = STREETS[i % STREETS.length];
  const qty = 1 + (i % 3);
  const itemPrice = product.price;
  const subtotal = Math.round(itemPrice * qty * 100) / 100;
  const shippingCost = i % 4 === 0 ? 0 : 4.99;
  return {
    id: `ord-${String(i + 1).padStart(4, "0")}`,
    customer: fullName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    product: product.name,
    productId: product.id,
    amount: Math.round((subtotal + shippingCost) * 100) / 100,
    profit: Math.round((product.price - product.cost) * qty * 100) / 100,
    status: statuses[i % statuses.length],
    createdAt: new Date(Date.now() - Math.random() * 30 * 86400000).toISOString(),
    items: [{ productName: product.name, productId: product.id, quantity: qty, price: itemPrice }],
    subtotal,
    shippingCost,
    address: {
      name: fullName,
      street,
      city: loc.city,
      state: loc.state,
      zip: loc.zip,
      country: "United States",
    },
  };
});

export const mockSuppliers: Supplier[] = [
  { id: "sup-001", name: "AliExpress", platform: "AliExpress", products: 12, rating: 4.2, status: "connected", joinedAt: "2026-01-15" },
  { id: "sup-002", name: "CJDropshipping", platform: "CJDropshipping", products: 8, rating: 4.5, status: "connected", joinedAt: "2026-02-01" },
  { id: "sup-003", name: "Spocket", platform: "Spocket", products: 5, rating: 4.7, status: "connected", joinedAt: "2026-03-10" },
  { id: "sup-004", name: "Zendrop", platform: "Zendrop", products: 3, rating: 4.3, status: "connected", joinedAt: "2026-04-20" },
  { id: "sup-005", name: "Printful", platform: "Printful", products: 2, rating: 4.8, status: "connected", joinedAt: "2026-05-05" },
];

const last7Days = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (6 - i));
  return d.toISOString().slice(0, 10);
});

export const mockAnalytics: AnalyticsSummary = {
  totalRevenue: 48250.75,
  totalProfit: 14475.22,
  totalOrders: 384,
  conversionRate: 3.2,
  averageOrderValue: 125.65,
  returnRate: 2.1,
  topTrafficChannel: "TikTok Organic",
  dailyRevenue: last7Days.map((date) => ({
    date,
    revenue: Math.round((500 + Math.random() * 2000) * 100) / 100,
    profit: Math.round((150 + Math.random() * 600) * 100) / 100,
    orders: Math.round(10 + Math.random() * 40),
  })),
  trafficSources: [
    { source: "Social", percentage: 38, color: "#2563eb" },
    { source: "Search", percentage: 28, color: "#7c3aed" },
    { source: "Direct", percentage: 18, color: "#06b6d4" },
    { source: "Email", percentage: 10, color: "#10b981" },
    { source: "Referral", percentage: 6, color: "#f59e0b" },
  ],
};

export const mockEmailCampaigns: EmailCampaign[] = [
  {
    id: "em-001",
    name: "Welcome Series",
    type: "welcome",
    subject: "Welcome to DropAI, {{customer_name}}! 🚀",
    status: "active",
    sentCount: 1240,
    openRate: 71.9,
    clickRate: 18.9,
    lastSent: "2026-07-28",
    body: `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
    <tr>
      <td style="background: linear-gradient(135deg, #2563eb, #3b82f6); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Welcome to DropAI, {{customer_name}}! 🚀</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Hey <strong>{{customer_name}}</strong>,
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Welcome to the DropAI family! We're thrilled to have you on board. Your account is all set up and you're ready to start building your dropshipping empire — <strong>zero inventory, zero risk</strong>.
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Here's what you can do right now:
        </p>
        <ul style="font-size: 16px; color: #374151; line-height: 2;">
          <li>🎯 Use our <strong>AI Product Finder</strong> to discover trending winning products</li>
          <li>📦 Browse our catalog of <strong>30+ vetted products</strong> across tech, health & home</li>
          <li>🤖 Let <strong>AI generate product descriptions</strong> and ad copy in seconds</li>
          <li>📊 Monitor your store performance from the <strong>analytics dashboard</strong></li>
        </ul>
        <div style="text-align: center; margin: 30px 0;">
          <a href="{{dashboard_url}}" style="display: inline-block; background: #2563eb; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 16px;">Go to Your Dashboard →</a>
        </div>
        <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">
          If you have any questions, just reply to this email — a real human (not AI!) will get back to you. Or use the AI Assistant in your dashboard for instant help.
        </p>
        <p style="font-size: 14px; color: #9ca3af;">
          Happy selling,<br/><strong>The DropAI Team</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="background: #f3f4f6; padding: 20px 30px; text-align: center;">
        <p style="font-size: 12px; color: #9ca3af; margin: 0;">
          DropAI Inc. • 123 Commerce St, San Francisco, CA 94102<br/>
          <a href="{{unsubscribe_url}}" style="color: #9ca3af;">Unsubscribe</a> • <a href="{{preferences_url}}" style="color: #9ca3af;">Email Preferences</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: "em-002",
    name: "Order Confirmation",
    type: "order_confirmation",
    subject: "Order #{{order_id}} Confirmed — Thanks, {{customer_name}}!",
    status: "active",
    sentCount: 384,
    openRate: 89.1,
    clickRate: 25.5,
    lastSent: "2026-07-15",
    body: `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
    <tr>
      <td style="background: linear-gradient(135deg, #10b981, #059669); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Order Confirmed! ✅</h1>
        <p style="color: #d1fae5; font-size: 16px; margin: 8px 0 0;">Order #{{order_id}}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Hi <strong>{{customer_name}}</strong>,
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Great news — your order has been <strong>confirmed</strong> and is being processed. Here's a summary:
        </p>

        <table width="100%" cellpadding="12" style="background: #f9fafb; border-radius: 8px; margin: 20px 0;">
          <tr>
            <td style="font-weight: 600; color: #374151; width: 50%;">Order Number</td>
            <td style="color: #2563eb; font-weight: 600;">#{{order_id}}</td>
          </tr>
          <tr>
            <td style="font-weight: 600; color: #374151;">Product</td>
            <td style="color: #374151;">{{product_name}}</td>
          </tr>
          <tr>
            <td style="font-weight: 600; color: #374151;">Quantity</td>
            <td style="color: #374151;">{{quantity}}</td>
          </tr>
          <tr>
            <td style="font-weight: 600; color: #374151;">Total</td>
            <td style="color: #374151; font-weight: 600;">{{order_total}}</td>
          </tr>
          <tr>
            <td style="font-weight: 600; color: #374151;">Shipping Address</td>
            <td style="color: #374151;">{{shipping_address}}</td>
          </tr>
        </table>

        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          <strong>What happens next?</strong><br/>
          We're preparing your order now. You'll receive a shipping notification with tracking info once it's on the way — typically within 2-3 business days.
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a href="{{order_status_url}}" style="display: inline-block; background: #10b981; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 16px;">Track Your Order →</a>
        </div>

        <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">
          Need to make changes? Reply to this email within 1 hour of placing your order and we'll do our best to help.
        </p>
        <p style="font-size: 14px; color: #9ca3af;">
          Thanks for shopping with us,<br/><strong>The DropAI Team</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="background: #f3f4f6; padding: 20px 30px; text-align: center;">
        <p style="font-size: 12px; color: #9ca3af; margin: 0;">
          DropAI Inc. • 123 Commerce St, San Francisco, CA 94102<br/>
          <a href="{{unsubscribe_url}}" style="color: #9ca3af;">Unsubscribe</a> • <a href="{{order_status_url}}" style="color: #9ca3af;">Order Status</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: "em-003",
    name: "Shipping Notification",
    type: "shipping",
    subject: "🚚 Your Order #{{order_id}} Is On the Way!",
    status: "active",
    sentCount: 310,
    openRate: 92.6,
    clickRate: 50.3,
    lastSent: "2026-07-20",
    body: `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
    <tr>
      <td style="background: linear-gradient(135deg, #7c3aed, #8b5cf6); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">It's On the Way! 🚚</h1>
        <p style="color: #ede9fe; font-size: 16px; margin: 8px 0 0;">Order #{{order_id}}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Great news, <strong>{{customer_name}}</strong>!
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Your <strong>{{product_name}}</strong> has been shipped and is on its way to you.
        </p>

        <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <p style="font-size: 15px; color: #374151; margin: 0 0 12px;">
            <strong>📦 Tracking Number:</strong><br/>
            <span style="font-size: 20px; color: #7c3aed; font-weight: 700;">{{tracking_number}}</span>
          </p>
          <p style="font-size: 15px; color: #374151; margin: 0 0 12px;">
            <strong>🚛 Carrier:</strong> {{carrier_name}}
          </p>
          <p style="font-size: 15px; color: #374151; margin: 0;">
            <strong>📅 Estimated Delivery:</strong> {{estimated_delivery}}
          </p>
        </div>

        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Shipping to:<br/>
          <strong>{{shipping_address}}</strong>
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a href="{{tracking_url}}" style="display: inline-block; background: #7c3aed; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 16px;">Track Your Package →</a>
        </div>

        <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">
          Please allow up to 24 hours for tracking information to update after receiving this email. If you have any questions about your delivery, just reply to this email.
        </p>
        <p style="font-size: 14px; color: #9ca3af;">
          Happy unboxing,<br/><strong>The DropAI Team</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="background: #f3f4f6; padding: 20px 30px; text-align: center;">
        <p style="font-size: 12px; color: #9ca3af; margin: 0;">
          DropAI Inc. • 123 Commerce St, San Francisco, CA 94102<br/>
          <a href="{{unsubscribe_url}}" style="color: #9ca3af;">Unsubscribe</a> • <a href="{{order_status_url}}" style="color: #9ca3af;">Order Status</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: "em-004",
    name: "Abandoned Cart Recovery",
    type: "abandoned_cart",
    subject: "Don't Miss Out, {{customer_name}}! Your Cart Is Waiting 🛒",
    status: "active",
    sentCount: 560,
    openRate: 39.8,
    clickRate: 15.9,
    lastSent: "2026-07-25",
    body: `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
    <tr>
      <td style="background: linear-gradient(135deg, #f59e0b, #f97316); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Your Cart Is Waiting! 🛒</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Hey <strong>{{customer_name}}</strong>,
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          We noticed you left something behind. Your cart contains a great find — and it might not last long!
        </p>

        <table width="100%" cellpadding="12" style="background: #fffbeb; border: 2px solid #fde68a; border-radius: 8px; margin: 20px 0;">
          <tr>
            <td style="width: 80px;">
              <div style="width: 64px; height: 64px; background: #f3f4f6; border-radius: 8px; text-align: center; line-height: 64px; font-size: 32px;">📦</div>
            </td>
            <td>
              <p style="font-size: 16px; font-weight: 600; color: #374151; margin: 0;">{{product_name}}</p>
              <p style="font-size: 14px; color: #6b7280; margin: 4px 0;">Qty: {{quantity}} • {{item_price}}</p>
            </td>
          </tr>
        </table>

        <p style="font-size: 18px; font-weight: 700; color: #374151; text-align: right; margin: 10px 0;">
          Cart Total: <span style="color: #f59e0b;">{{cart_total}}</span>
        </p>

        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          <strong>Why complete your order now?</strong>
        </p>
        <ul style="font-size: 16px; color: #374151; line-height: 2;">
          <li>⚡ <strong>Low stock alert</strong> — this item is popular and selling fast</li>
          <li>🚚 <strong>Free shipping</strong> on orders over {{free_shipping_threshold}}</li>
          <li>🔒 <strong>Secure checkout</strong> with buyer protection</li>
          <li>↩️ <strong>30-day hassle-free returns</strong></li>
        </ul>

        <div style="text-align: center; margin: 30px 0;">
          <a href="{{cart_url}}" style="display: inline-block; background: #f59e0b; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 16px;">Return to Your Cart →</a>
        </div>

        <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">
          Your cart will be saved for the next 48 hours, but items may sell out. Have questions? We're here to help — just reply to this email.
        </p>
        <p style="font-size: 14px; color: #9ca3af;">
          See you at checkout,<br/><strong>The DropAI Team</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="background: #f3f4f6; padding: 20px 30px; text-align: center;">
        <p style="font-size: 12px; color: #9ca3af; margin: 0;">
          DropAI Inc. • 123 Commerce St, San Francisco, CA 94102<br/>
          <a href="{{unsubscribe_url}}" style="color: #9ca3af;">Unsubscribe</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: "em-005",
    name: "Supplier Outreach",
    type: "supplier",
    subject: "Partnership Inquiry — DropAI Wants to Work with {{supplier_name}}",
    status: "draft",
    sentCount: 0,
    openRate: 0,
    clickRate: 0,
    lastSent: "—",
    body: `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #f9fafb; padding: 40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
    <tr>
      <td style="background: linear-gradient(135deg, #6b7280, #4b5563); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Partnership Inquiry 🤝</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          Hello <strong>{{supplier_contact_name}}</strong>,
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          My name is <strong>{{your_name}}</strong>, founder of <strong>DropAI</strong> — an AI-powered dropshipping platform that connects curated products with online store owners. We've been following <strong>{{supplier_name}}</strong> and are impressed by your product catalog and fulfillment capabilities.
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          <strong>Why partner with DropAI?</strong>
        </p>
        <ul style="font-size: 16px; color: #374151; line-height: 2;">
          <li>📈 Access to <strong>500+ active sellers</strong> on our platform</li>
          <li>🤖 <strong>AI-driven product matching</strong> that automatically recommends your products to the right stores</li>
          <li>📊 Real-time analytics so you can optimize your catalog for our sellers</li>
          <li>💳 Automated payments — no chasing invoices</li>
          <li>🌍 Join 4 other trusted suppliers already serving our network</li>
        </ul>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          We're looking to expand our supplier network in the <strong>{{product_category}}</strong> space and believe {{supplier_name}} would be a perfect fit. Our sellers are actively seeking high-quality products with reliable fulfillment — exactly what you provide.
        </p>
        <p style="font-size: 16px; color: #374151; line-height: 1.6;">
          <strong>Next steps:</strong> I'd love to schedule a 15-minute call to discuss how we can work together. No commitment required — just an exploratory conversation.
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="{{calendar_url}}" style="display: inline-block; background: #4b5563; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 16px;">Schedule a Call →</a>
        </div>
        <p style="font-size: 14px; color: #9ca3af; line-height: 1.6;">
          If now isn't the right time, no worries — we'd still love to stay in touch. You can also browse our platform at {{platform_url}} to learn more.
        </p>
        <p style="font-size: 14px; color: #9ca3af;">
          Looking forward to hearing from you,<br/><strong>{{your_name}}</strong><br/>Founder, DropAI
        </p>
      </td>
    </tr>
    <tr>
      <td style="background: #f3f4f6; padding: 20px 30px; text-align: center;">
        <p style="font-size: 12px; color: #9ca3af; margin: 0;">
          DropAI Inc. • 123 Commerce St, San Francisco, CA 94102<br/>
          <a href="{{platform_url}}" style="color: #9ca3af;">Learn more about DropAI</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
];

// ── Sent email history ──
// Sent emails are appended at runtime (see src/app/api/emails/route.ts).
// `mockSentEmails` seeds the in-memory history and is also persisted to a
// JSON file (data/sent-emails.json) so sends survive server restarts.
export interface SentEmail {
  id: string;
  campaignId: string;
  campaignName: string;
  to: string;
  subject: string;
  sentAt: string; // ISO timestamp
  status: "sent" | "failed";
  simulated?: boolean;
  messageId?: string;
  error?: string;
}

export const mockSentEmails: SentEmail[] = [];
