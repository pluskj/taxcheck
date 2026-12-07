import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FREELANCER_PRESETS, calcFreelancerTax, formatKRW, SITE_URL, CURRENT_YEAR } from "@/lib/tax";
import { FreelancerTaxCalculator } from "@/components/TaxCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return FREELANCER_PRESETS.map((v) => ({ amount: String(v) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ amount: string }>;
}): Promise<Metadata> {
  const { amount } = await params;
  const val = Number(amount);
  if (!FREELANCER_PRESETS.includes(val as (typeof FREELANCER_PRESETS)[number])) return {};
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  return {
    title: `${CURRENT_YEAR} 프리랜서 연수입 ${label} 3.3% 종합소득세 환급액 계산`,
    description: `연수입 ${label} 프리랜서의 3.3% 원천징수 기납부세액과 5월 종합소득세 예상 환급·납부액을 경비율별로 계산하세요.`,
    alternates: { canonical: `${SITE_URL}/freelancer/${amount}/` },
  };
}

export default async function FreelancerDetailPage({
  params,
}: {
  params: Promise<{ amount: string }>;
}) {
  const { amount } = await params;
  const val = Number(amount);
  if (!FREELANCER_PRESETS.includes(val as (typeof FREELANCER_PRESETS)[number])) notFound();
  const label = val >= 10000 ? `${val / 10000}억 원` : `${val.toLocaleString()}만 원`;
  const r = calcFreelancerTax(val, 60);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        세금체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} 프리랜서 연수입 {label} 종합소득세 환급 시뮬레이션
        </h1>
        <p className="text-xs text-slate-500">필요경비율 60% 가정 기준 (아래 슬라이더로 본인 경비율 조정 가능)</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">기납부 3.3% 세금</div>
            <div className="mt-1 text-xl font-bold text-slate-900">{formatKRW(r.prepaid33)}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-xs text-slate-500">예상 결정세액</div>
            <div className="mt-1 text-xl font-bold text-slate-900">{formatKRW(r.finalTax)}</div>
          </div>
          <div className={`rounded-2xl p-4 ${r.diff >= 0 ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
            <div className="text-xs font-semibold">{r.diff >= 0 ? "예상 환급액" : "예상 추가 납부"}</div>
            <div className="mt-1 text-2xl font-extrabold">
              {r.diff >= 0 ? `+${formatKRW(r.diff)}` : formatKRW(Math.abs(r.diff))}
            </div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`tax-freelancer-${amount}`} />
      <FreelancerTaxCalculator initialAnnual={val} />
    </div>
  );
}
