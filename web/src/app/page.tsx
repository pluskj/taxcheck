import Link from "next/link";
import { SALARY_PRESETS, FREELANCER_PRESETS, CURRENT_YEAR } from "@/lib/tax";
import {
  SalaryCalculator,
  FreelancerTaxCalculator,
  SeveranceCalculator,
} from "@/components/TaxCalculators";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          {CURRENT_YEAR} 연봉 실수령액 · 프리랜서 3.3% 환급,
          <br />
          <span className="text-amber-600">내 세금과 월급을 10초 만에 계산</span>
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          최신 4대보험 요율과 소득세율 구간을 반영해 직장인 실수령액, 프리랜서 종합소득세 환급액,
          퇴직금을 로그인 없이 바로 시뮬레이션하세요.
        </p>
      </section>

      <SalaryCalculator />
      <AdSlot slotName="tax-home-mid1" />
      <FreelancerTaxCalculator />
      <SeveranceCalculator />
      <AdSlot slotName="tax-home-mid2" />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">연봉별 {CURRENT_YEAR} 월 실수령액표 바로보기</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {SALARY_PRESETS.map((v) => (
              <Link
                key={v}
                href={`/salary/${v}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
              >
                연봉 {v >= 10000 ? `${v / 10000}억` : `${v.toLocaleString()}만`}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">프리랜서 연수입별 3.3% 환급액</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {FREELANCER_PRESETS.map((v) => (
              <Link
                key={v}
                href={`/freelancer/${v}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
              >
                연 {v >= 10000 ? `${v / 10000}억` : `${v.toLocaleString()}만`} 환급
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
