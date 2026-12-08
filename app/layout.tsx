import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const saira = localFont({
  src: [{ path: "./fonts/saira.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-saira",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

const malayalam = localFont({
  src: [{ path: "./fonts/noto-malayalam.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-malayalam",
  display: "swap",
  fallback: ["sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Archevix — Crafted in Code | IT Solutions for Growing Businesses",
  description:
    "Archevix builds fast websites, e-commerce stores, WhatsApp automation, custom software and mobile apps for growing businesses across Kerala.",
  icons: { icon: "/archevix-mark.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${saira.variable} ${malayalam.variable}`}>
      <body>
        <LanguageProvider persist={false}>
          <SmoothScroll />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
