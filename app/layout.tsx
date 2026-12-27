import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Header from "@/components/Header";
import MotionProvider from "@/components/MotionProvider";
import { GlassDefs } from "@/components/GlassShape";
import { profile } from "@/content/profile";


const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.headline}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Embedded and robotics portfolio: ESP32, STM32 and ATmega firmware, robots, IoT devices with secure cloud links, and the backends behind them.",
  openGraph: {
    title: `${profile.name} — ${profile.tagline}`,
    description:
      "Robots, embedded firmware and connected devices — from the 3D-printed body to the cloud.",
    images: ["/projects/bob-desk-robot/bob-desk-robot-01.jpg"],
  },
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
