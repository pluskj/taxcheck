"use client";

import { useMemo, useState } from "react";
import { Wallet, Briefcase, Coins } from "lucide-react";
import { calcSalaryNet, calcFreelancerTax, formatKRW, CURRENT_YEAR } from "@/lib/tax";

export function SalaryCalculator({ initialAnnual = 5000 }: { initialAnnual?: number }) {
  const [annual, setAnnual] = useState(initialAnnual);
  const [nonTax, setNonTax] = useState(200_000);

  const r = useMemo(() => calcSalaryNet(annual, nonTax), [annual, nonTax]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        <Wallet className="h-3.5 w-3.5" />
        {CURRENT_YEAR} 연봉 실수령액 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">직장인 월 실수령액 · 4대보험 공제 내역</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">연봉 (만 원)</label>
          <input
            type="number"
            min={1000}
            step={100}
            value={annual}
            onChange={(e) => setAnnual(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[3500, 5000, 7000, 10000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAnnual(v)}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-amber-50 hover:text-amber-700"
              >
                {v === 10000 ? "1억" : `${v}만`}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">월 비과세액 (식대 등, 원)</label>
          <input
            type="number"
            min={0}
            step={50_000}
            value={nonTax}
            onChange={(e) => setNonTax(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold text-amber-800">예상 월 실수령액</div>
          <div className="mt-1 text-3xl font-extrabold text-amber-900">{formatKRW(r.netMonthly)}</div>
          <div className="mt-1 text-xs text-slate-600">월 세전 {formatKRW(r.monthlyGross)} · 공제 합계 -{formatKRW(r.totalDeduction)}</div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700">
          <span>국민연금: {formatKRW(r.nationalPension)}</span>
          <span>건강보험: {formatKRW(r.healthInsurance)}</span>
          <span>장기요양: {formatKRW(r.longTermCare)}</span>
          <span>고용보험: {formatKRW(r.employmentInsurance)}</span>
          <span>소득세: {formatKRW(r.incomeTax)}</span>
          <span>지방소득세: {formatKRW(r.localTax)}</span>
        </div>
      </div>
    </section>
  );
}

export function FreelancerTaxCalculator({ initialAnnual = 4800 }: { initialAnnual?: number }) {
  const [annual, setAnnual] = useState(initialAnnual);
  const [expensePct, setExpensePct] = useState(60);

  const r = useMemo(() => calcFreelancerTax(annual, expensePct), [annual, expensePct]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <Briefcase className="h-3.5 w-3.5" />
        프리랜서 3.3% 환급 · 종소세 시뮬레이터
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">프리랜서 종합소득세 환급액 미리 계산</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">연간 총 수입 (만 원)</label>
          <input
            type="number"
            min={500}
            step={200}
            value={annual}
            onChange={(e) => setAnnual(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>적용 경비율 (단순경비율/필요경비)</span>
            <span className="text-emerald-700">{expensePct}%</span>
          </label>
          <input
            type="range"
            min={20}
            max={80}
            value={expensePct}
            onChange={(e) => setExpensePct(Number(e.target.value))}
            className="mt-3 w-full accent-emerald-600"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">기납부 3.3% 세금</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.prepaid33)}</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">예상 결정세액 (지방세 포함)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.finalTax)}</div>
        </div>
        <div className={`rounded-2xl p-4 ${r.diff >= 0 ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
          <div className="text-xs font-semibold">{r.diff >= 0 ? "예상 환급액" : "예상 추가 납부액"}</div>
          <div className="mt-1 text-xl font-extrabold">
            {r.diff >= 0 ? `+${formatKRW(r.diff)}` : formatKRW(Math.abs(r.diff))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeveranceCalculator() {
  const [monthlyAvg, setMonthlyAvg] = useState(4_000_000);
  const [years, setYears] = useState(3);
  const severance = Math.round(monthlyAvg * years);

  return (
    <section id="severance" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
        <Coins className="h-3.5 w-3.5" />
        퇴직금 간편 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">근속연수별 예상 세전 퇴직금</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">최근 3개월 월 평균 급여 (원)</label>
          <input
            type="number"
            step={100_000}
            value={monthlyAvg}
            onChange={(e) => setMonthlyAvg(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">근속 연수 (년)</label>
          <input
            type="number"
            min={1}
            max={40}
            step={0.5}
            value={years}
            onChange={(e) => setYears(Math.max(1, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="text-xs text-slate-300">예상 세전 퇴직금 (IRP 계좌 의무 이전 대상)</div>
        <div className="text-2xl font-extrabold text-amber-400">{formatKRW(severance)}</div>
      </div>
    </section>
  );
}
