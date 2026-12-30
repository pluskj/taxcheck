import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/tax";
import { FamilyBar } from "@/components/FamilyBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `세금체크 — ${CURRENT_YEAR} 연봉 실수령액 · 프리랜서 3.3% 환급 · 퇴직금 계산기`,
    template: "%s | 세금체크",
  },
  description: `${CURRENT_YEAR} 최신 4대보험 요율 기준 직장인 연봉 실수령액, 프리랜서 3.3% 종합소득세 환급액, 퇴직금·실업급여를 로그인 없이 10초 만에 계산하세요.`,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "세금체크",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "세금체크" }],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION ||
        "2f21f31145dd95ef2eb6935dae98f54586e587d4",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white shadow-xs">
                <Calculator className="h-5 w-5" />
              </span>
              <span className="text-lg">세금체크</span>
              <span className="hidden rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>

            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/salary/5000/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-amber-700">
                연봉 실수령액
              </Link>
              <Link href="/freelancer/4800/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-amber-700">
                프리랜서 3.3%
              </Link>
              <Link href="/#severance" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-amber-700">
                퇴직금
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <FamilyBar current="tax" />

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 space-y-4">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <Calculator className="h-4 w-4 text-amber-600" />
                <span>세금체크 (TaxCheck)</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/salary/5000/" className="hover:text-slate-900">연봉 5,000 실수령액</Link>
                <Link href="/freelancer/4800/" className="hover:text-slate-900">프리랜서 4,800 환급</Link>
                <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
                <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
                <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              본 서비스는 {CURRENT_YEAR}년 4대보험 요율 및 소득세율 구간을 기준으로 참고용 시뮬레이션 결과를
              제공합니다. 정확한 세액 신고 및 공제 적용은 국세청 홈택스 또는 세무 전문가와 확인하세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
