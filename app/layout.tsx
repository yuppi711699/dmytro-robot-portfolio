import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Header from "@/components/Header";
import MotionProvider from "@/components/MotionProvider";
import { GlassDefs } from "@/components/GlassShape";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.headline}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Embedded and robotics portfolio: ESP32, STM32 and ATmega firmware, robots, IoT devices with secure cloud links, and the backends behind them.",
  // The share picture comes from app/opengraph-image.tsx (name, title and portrait).
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — ${profile.tagline}`,
    description:
      "Robots, embedded firmware and connected devices — from the 3D-printed body to the cloud.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <div aria-hidden className="ambient fixed inset-0 -z-10 pointer-events-none" />
        <GlassDefs />
        <MotionProvider>
          <Header />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
