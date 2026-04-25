import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import AIAssistant from "@/components/AIAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuantWise — Smart Finance for Students",
  description:
    "Track spending, build budgets, and grow your financial literacy with QuantWise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative w-full min-h-screen bg-[#1A1F36] text-white overflow-x-hidden">
        {/* ── Ambient glowing orbs ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Cyan orb — top-right */}
          <div
            className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-cyan opacity-20 blur-3xl animate-float"
          />
          {/* Purple orb — bottom-left */}
          <div
            className="absolute -bottom-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-electric-purple opacity-20 blur-3xl animate-float-delayed"
          />
        </div>

        {/* ── Page content ── */}
        <main className="relative z-10 w-full min-h-screen pb-safe-nav">
          {children}
        </main>

        {/* ── AI Assistant ── */}
        <AIAssistant />

        {/* ── Bottom navigation ── */}
        <BottomNav />
      </body>
    </html>
  );
}
