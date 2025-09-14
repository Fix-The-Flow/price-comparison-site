import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PriceScout - Compare Prices Across Top Retailers | Find Best Deals",
  description: "Find the best deals on any product. Compare prices from Amazon, Walmart, Target, and more. Save money with PriceScout's instant price comparison.",
  keywords: "price comparison, deals, shopping, amazon, walmart, target, best prices, save money, product search",
  authors: [{ name: "PriceScout" }],
  openGraph: {
    title: "PriceScout - Compare Prices & Find Best Deals",
    description: "Compare prices across top retailers and save money on every purchase. Instant price comparison for any product.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PriceScout - Compare Prices Across Retailers",
    description: "Find the best deals instantly. Compare prices from Amazon, Walmart, Target and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {/* Affiliate Disclosure Footer */}
        <footer className="bg-gray-100 border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="text-center text-sm text-gray-600">
              <p className="mb-2">
                <strong>Affiliate Disclosure:</strong> PriceScout may earn a commission from qualifying purchases made through our links. 
                This helps us provide our price comparison service for free.
              </p>
              <p className="text-xs text-gray-500">
                Prices and availability are subject to change. Always verify current prices on retailer websites before purchasing.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
