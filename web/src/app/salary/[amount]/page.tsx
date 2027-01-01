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
  const annualNet = r.netMonthly * 12;
  const effectiveDeductionPct = ((r.totalDeduction / r.monthlyGross) * 100).toFixed(1);
  const nonTaxZero = calcSalaryNet(val, 0);
  const mealTaxSavingMonthly = Math.max(0, r.netMonthly - nonTaxZero.netMonthly);

  const curIdx = SALARY_PRESETS.indexOf(val as (typeof SALARY_PRESETS)[number]);
  const nearby = SALARY_PRESETS.slice(Math.max(0, curIdx - 2), Math.min(SALARY_PRESETS.length, curIdx + 3)).filter(
    (v) => v !== val
  );

  const faqs = [
    {
      q: `${CURRENT_YEAR}년 연봉 ${label}의 월 실수령액은 얼마인가요?`,
      a: `비과세 식대 월 20만 원과 1인 가구 기준을 적용하면, 연봉 ${label}(세전 월 ${formatKRW(r.monthlyGross)})의 예상 월 실수령액은 약 ${formatKRW(r.netMonthly)}입니다. 4대보험과 소득세·지방소득세를 합친 월 총 공제액은 ${formatKRW(r.totalDeduction)}(실효 공제율 약 ${effectiveDeductionPct}%)입니다.`,
    },
    {
      q: `연봉 ${label}에서 4대보험과 세금은 각각 얼마나 빠지나요?`,
      a: `국민연금 ${formatKRW(r.nationalPension)}, 건강보험 ${formatKRW(r.healthInsurance)}, 장기요양보험 ${formatKRW(r.longTermCare)}, 고용보험 ${formatKRW(r.employmentInsurance)}, 근로소득세 ${formatKRW(r.incomeTax)}, 지방소득세 ${formatKRW(r.localTax)}가 매월 원천징수됩니다.`,
    },
    {
      q: `연봉 ${label} 직장인이 실수령액을 합법적으로 늘리는 방법은?`,
      a: `비과세 식대(월 20만 원)가 급여에 포함되면 미적용 대비 매월 약 ${formatKRW(mealTaxSavingMonthly)}(연 약 ${formatKRW(mealTaxSavingMonthly * 12)})를 더 받을 수 있습니다. 또한 연말정산에서 연금저축·IRP(연 최대 900만 원 한도)와 월세 세액공제, 체크카드·현금영수증 소득공제를 챙기면 체감 연봉이 크게 올라갑니다.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-amber-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        세금체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} 연봉 {label} 월 실수령액 및 공제 내역
        </h1>
        <p className="text-sm text-slate-600">
          비과세 식대 월 20만 원 · 부양가족 1인 기준 · 연간 실수령액{" "}
          <strong className="text-slate-900">{formatKRW(annualNet)}</strong> (실효 공제율 {effectiveDeductionPct}%)
        </p>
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

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <h2 className="text-lg font-extrabold text-slate-900">
          {CURRENT_YEAR} 연봉 {label} 항목별 공제 상세표 &amp; 절세 팁
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 text-sm">
          {[
            ["국민연금 (4.5%)", r.nationalPension],
            ["건강보험 (3.545%)", r.healthInsurance],
            ["장기요양보험", r.longTermCare],
            ["고용보험 (0.9%)", r.employmentInsurance],
            ["근로소득세", r.incomeTax],
            ["지방소득세 (10%)", r.localTax],
          ].map(([name, fee]) => (
            <div key={String(name)} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5">
              <span className="text-slate-600">{name}</span>
              <span className="font-bold text-slate-900">-{formatKRW(Number(fee))}</span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-amber-50/70 p-4 text-sm text-slate-700 space-y-1.5 leading-relaxed">
          <div className="font-bold text-amber-950">💡 {CURRENT_YEAR} 실수령액·연말정산 절세 포인트 3가지</div>
          <p>1. <strong>비과세 식대(월 20만 원)</strong> 적용 시 미적용 대비 연간 약 <strong>{formatKRW(mealTaxSavingMonthly * 12)}</strong>의 세금·보험료를 절감할 수 있습니다.</p>
          <p>2. <strong>연금저축·IRP</strong>에 연 최대 900만 원 납입 시 총급여 구간에 따라 13.2%~16.5% 세액공제 환급이 가능합니다.</p>
          <p>3. <strong>신용카드(15%) + 체크카드·현금영수증(30%)</strong>을 총급여의 25% 초과분부터 전략적으로 사용하면 환급액을 극대화할 수 있습니다.</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">자주 묻는 질문 (FAQ)</h2>
        <div className="divide-y divide-slate-100">
          {faqs.map((f) => (
            <div key={f.q} className="py-3.5 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">Q. {f.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-sm font-bold text-slate-700">인근 연봉 구간 실수령액 바로 비교</h2>
        <div className="flex flex-wrap gap-2">
          {nearby.map((nv) => {
            const nl = nv >= 10000 ? `${nv / 10000}억 원` : `${nv.toLocaleString()}만 원`;
            return (
              <Link
                key={nv}
                href={`/salary/${nv}/`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-900 transition"
              >
                연봉 {nl} 실수령액 →
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
