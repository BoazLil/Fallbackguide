import Script from "next/script";
import "./local-fonts.css";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bodyFont = {variable: "font-body"};

const displayFont = {variable: "font-display"};

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "FallbackGuide — Offline Survival AI",
  description:
    "FallbackGuide keeps practical survival guidance, maps, and offline answers available on your own device when the signal drops.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/icon.svg",
    apple: "/assets/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
        {children}
        <Script src="/site-analytics.js" strategy="afterInteractive" />
        <Analytics />
      </body>
    </html>
  );
}
