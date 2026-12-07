import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SALARY_PRESETS, calcSalaryNet, formatKRW, SITE_URL, CURRENT_YEAR } from "@/lib/tax";
import { SalaryCalculator } from "@/components/TaxCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return SALARY_PRESETS.map((v) => ({ amount: String(v) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ amount: string }>;
}): Promise<Metadata> {
  const { amount } = await params;
  const val = Number(amount);
  if (!SALARY_PRESETS.includes(val as (typeof SALARY_PRESETS)[number])) return {};
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  const r = calcSalaryNet(val);
  return {
    title: `${CURRENT_YEAR} 연봉 ${label} 실수령액 (${formatKRW(r.netMonthly)}) — 4대보험·세금 공제표`,
    description: `연봉 ${label} 직장인의 ${CURRENT_YEAR}년 예상 월 실수령액은 ${formatKRW(r.netMonthly)}입니다. 국민연금·건강보험·소득세 상세 공제 내역을 확인하세요.`,
    alternates: { canonical: `${SITE_URL}/salary/${amount}/` },
  };
}

export default async function SalaryDetailPage({
  params,
}: {
  params: Promise<{ amount: string }>;
}) {
  const { amount } = await params;
  const val = Number(amount);
  if (!SALARY_PRESETS.includes(val as (typeof SALARY_PRESETS)[number])) notFound();
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  const r = calcSalaryNet(val);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-amber-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        세금체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} 연봉 {label} 월 실수령액 및 공제 내역
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-amber-50 p-4">
            <div className="text-xs font-semibold text-amber-800">예상 월 실수령액</div>
            <div className="mt-1 text-2xl font-extrabold text-amber-900">{formatKRW(r.netMonthly)}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">월 세전 급여</div>
            <div className="mt-1 text-xl font-bold text-slate-900">{formatKRW(r.monthlyGross)}</div>
          </div>
          <div className="rounded-2xl bg-rose-50 p-4">
            <div className="text-xs font-semibold text-rose-700">월 공제액 합계</div>
            <div className="mt-1 text-xl font-bold text-rose-800">-{formatKRW(r.totalDeduction)}</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`tax-salary-${amount}`} />
      <SalaryCalculator initialAnnual={val} />
    </div>
  );
}
