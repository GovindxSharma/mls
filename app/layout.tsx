import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MLSPortal – Canada Real Estate Platform",
    template: "%s | MLSPortal",
  },
  description:
    "Find, buy, rent and list properties across Canada using our professional MLS platform.",
  keywords: [
    "MLS Canada",
    "real estate Canada",
    "buy home Canada",
    "rent property Canada",
    "list property Canada",
  ],
  authors: [{ name: "MLSPortal" }],
  robots: "index, follow",

  openGraph: {
    title: "MLSPortal – Canada Real Estate Platform",
    description:
      "Search verified MLS listings across Canada. Buy, sell or rent properties easily.",
    type: "website",
    locale: "en_CA",
    url: "https://yourdomain.com",
    siteName: "MLSPortal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
          min-h-screen
          flex
          flex-col
          bg-[var(--background)]
          text-[var(--foreground)]
        `}
      >
        {/* GLOBAL NAVIGATION */}
        <Navbar />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 w-full">
          {children}
        </main>

        {/* PROFESSIONAL FOOTER */}
        <footer className="border-t border-[var(--border)] bg-[var(--card)] py-6">
          <div className="max-w-7xl mx-auto px-6 text-center text-sm text-[var(--muted)]">
            <p>
              © {new Date().getFullYear()} MLSPortal. All rights reserved.
            </p>

            <p className="mt-2">
              Listings and services comply with Canadian real estate guidelines.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
