import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { CursorCrema } from "@/components/layout/CursorCrema";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Kind — Roastery & Brew Room",
  description:
    "Specialty coffee, food, and a kinder place to gather. Three rooms across Bengaluru.",
  openGraph: {
    title: "The Kind — Roastery & Brew Room",
    description: "Specialty coffee, food, and a kinder place to gather.",
    type: "website",
    locale: "en_IN",
  },
  other: {
    "color-scheme": "light",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <LenisProvider>
          <ScrollRail />
          <main id="main">{children}</main>
        </LenisProvider>
        <GrainOverlay />
        <CursorCrema />
      </body>
    </html>
  );
}
