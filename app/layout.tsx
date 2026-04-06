import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SiteBot — Automating Field Updates into Actionable Insights",
  description:
    "SiteBot gives construction project managers a fleet of six AI agents that handle daily reporting, compliance, planning, and submissions automatically. Built for MENA teams.",
  openGraph: {
    title: "SiteBot — Automating Field Updates into Actionable Insights",
    description:
      "Daily reports drafted before you arrive. Compliance monitored continuously. Contracts parsed in minutes. Your agents work — you approve.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
