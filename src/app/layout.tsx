import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ADSENSE_CLIENT } from "@/lib/ads";
import { SITE } from "@/lib/site";
import "./globals.css";

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: ["축제", "행사", "체험", "여행", "지역축제", "축제일정"],
  openGraph: { title: SITE.name, description: SITE.description, type: "website", locale: "ko_KR" },
  // 검색 등록 소유 확인 (www.jssnm.co.kr) — 구글 서치 콘솔, 네이버 서치어드바이저
  verification: {
    google: "OVWT2bjnejx9k5NZcDfNWwIgfumhz96KPE-1ORDpq2A",
    other: { "naver-site-verification": "5a99c0ee9a0903ffda5bd4a24d37d7fd91e7edf7" },
  },
  // 애드센스 사이트 소유 확인용 메타 태그
  ...(ADSENSE_CLIENT ? { other: { "google-adsense-account": ADSENSE_CLIENT } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
        {/* 구글 애드센스 — ADSENSE_CLIENT가 있을 때만 (자동 광고는 애드센스 관리 화면에서 켜고 끔) */}
        {ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
