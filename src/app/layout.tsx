import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "0RootSec — Offensive Security. Measurable Resilience.",
    template: "%s | 0RootSec",
  },
  description: siteConfig.description,
  keywords: [
    "VAPT",
    "Penetration Testing",
    "Vulnerability Assessment",
    "Offensive Security",
    "Web Application Security",
    "API Security Testing",
    "Cloud Security Assessment",
    "Red Team",
    "0RootSec",
  ],
  authors: [{ name: "0RootSec" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "0RootSec — Offensive Security. Measurable Resilience.",
    description: siteConfig.description,
    images: [
      {
        url: "/images/0rootsec-architecture.jpg",
        width: 1200,
        height: 630,
        alt: "0RootSec — Offensive Security. Measurable Resilience.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "0RootSec — Offensive Security. Measurable Resilience.",
    description: siteConfig.description,
    images: ["/images/0rootsec-architecture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080B0A] text-[#F1F5F2] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#B5FF45] focus:text-[#080B0A] focus:font-semibold focus:rounded-sm"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
