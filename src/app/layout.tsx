import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const siteTitle = "DropAI — AI-Powered Dropshipping. Sell Without Inventory.";
const siteDescription =
  "Start a real online business with zero inventory. DropAI uses AI to find winning products, write ad copy, and recover lost sales. Suppliers ship directly to your customers.";
const siteUrl = "https://dropai.app";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | DropAI",
  },
  description: siteDescription,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "DropAI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}