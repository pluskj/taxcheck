import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/tax";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-amber-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">세금체크(TaxCheck) 소개</h1>
        <p>
          세금체크는 {CURRENT_YEAR}년 최신 4대보험 요율과 소득세 구간을 반영해 직장인 연봉 실수령액,
          프리랜서 3.3% 종합소득세 환급액, 퇴직금을 로그인 없이 즉시 계산할 수 있는 무료 세무·급여
          시뮬레이터입니다.
        </p>
      </div>
    </article>
  );
}
