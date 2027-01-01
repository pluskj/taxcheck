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
  const rHighExp = calcFreelancerTax(val, 70);

  const curIdx = FREELANCER_PRESETS.indexOf(val as (typeof FREELANCER_PRESETS)[number]);
  const nearby = FREELANCER_PRESETS.slice(
    Math.max(0, curIdx - 2),
    Math.min(FREELANCER_PRESETS.length, curIdx + 3)
  ).filter((v) => v !== val);

  const faqs = [
    {
      q: `${CURRENT_YEAR}년 프리랜서 연수입 ${label}이면 5월 종합소득세 환급을 받나요?`,
      a: `3.3% 원천징수로 미리 낸 기납부세액은 ${formatKRW(r.prepaid33)}입니다. 필요경비율 60%를 적용한 예상 결정세액은 ${formatKRW(r.finalTax)}로, ${
        r.diff >= 0
          ? `약 ${formatKRW(r.diff)} 환급이 예상됩니다.`
          : `약 ${formatKRW(Math.abs(r.diff))} 추가 납부가 예상됩니다.`
      }`,
    },
    {
      q: `경비율이 60%에서 70%로 높아지면 세금이 얼마나 달라지나요?`,
      a: `연수입 ${label} 기준 필요경비율 70%를 인정받으면 결정세액이 ${formatKRW(rHighExp.finalTax)}로 줄어들어, 경비율 60% 대비 약 ${formatKRW(Math.max(0, r.finalTax - rHighExp.finalTax))}의 절세 효과가 발생합니다.`,
    },
    {
      q: `프리랜서 3.3% 종합소득세 절세 필수 항목은 무엇인가요?`,
      a: `업무용 카드·현금영수증(통신비·장비·교통·소프트웨어 구독료) 증빙을 홈택스에 사업용 카드로 등록하고, 노란우산공제 및 연금저축·IRP 세액공제를 활용하면 5월 종합소득세 부담을 크게 줄일 수 있습니다.`,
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
        <h2 className="text-sm font-bold text-slate-700">인근 프리랜서 연수입 구간 바로 비교</h2>
        <div className="flex flex-wrap gap-2">
          {nearby.map((nv) => {
            const nl = nv >= 10000 ? `${nv / 10000}억 원` : `${nv.toLocaleString()}만 원`;
            return (
              <Link
                key={nv}
                href={`/freelancer/${nv}/`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-900 transition"
              >
                연수입 {nl} 환급액 →
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
