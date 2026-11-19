import type { Metadata } from "next";
import { Noto_Serif_KR, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SITE } from "@/site.config";

const serif = Noto_Serif_KR({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-serif",
});

const display = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: `${SITE.name} | 블랙 & 골드 플라워 부티크 · 전국 당일배송`,
  description: `한 송이에도 격을 담습니다. ${SITE.name}의 축하화환·근조화환·꽃다발·꽃바구니·관엽화분·동서양란을 전국 당일 정성껏 전해드립니다. 전화 상담 ${SITE.phone}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`h-full antialiased ${serif.variable} ${display.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
