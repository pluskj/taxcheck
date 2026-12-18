export const CURRENT_YEAR = new Date(
  Date.now() + 9 * 60 * 60 * 1000
).getUTCFullYear();

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://tax.mpluskj.com"
).replace(/\/$/, "");

export const SALARY_PRESETS = [
  2400, 2600, 2800, 3000, 3200, 3400, 3500, 3600, 3800, 4000,
  4200, 4400, 4500, 4600, 4800, 5000, 5200, 5400, 5500, 5600,
  5800, 6000, 6200, 6500, 6800, 7000, 7200, 7500, 7800, 8000,
  8500, 9000, 9500, 10000, 11000, 12000, 13000, 14000, 15000, 20000,
] as const;

export const FREELANCER_PRESETS = [
  1200, 1800, 2400, 3000, 3600, 4000, 4800, 5000, 6000,
  7000, 8000, 9000, 10000, 12000, 15000, 20000, 25000, 30000,
] as const;

/**
 * 2026 직장인 월 실수령액 및 4대보험·소득세 계산 (비과세 식대 20만 원 기본 반영)
 */
export function calcSalaryNet(annualManwon: number, nonTaxMonthly = 200_000) {
  const monthlyGross = Math.round((annualManwon * 10_000) / 12);
  const taxableMonthly = Math.max(0, monthlyGross - nonTaxMonthly);

  // 2026 4대보험 근로자 부담분 근사치
  const pensionBase = Math.min(Math.max(taxableMonthly, 390_000), 6_170_000);
  const nationalPension = Math.round(pensionBase * 0.045);
  const healthInsurance = Math.round(taxableMonthly * 0.03545);
  const longTermCare = Math.round(healthInsurance * 0.1295);
  const employmentInsurance = Math.round(taxableMonthly * 0.009);

  // 간이세액표 근사치 (1인 가구 기준)
  const annualTaxable = Math.max(0, taxableMonthly * 12 - 15_000_000);
  let annualIncomeTax = 0;
  if (annualTaxable <= 14_000_000) {
    annualIncomeTax = annualTaxable * 0.06;
  } else if (annualTaxable <= 50_000_000) {
    annualIncomeTax = 840_000 + (annualTaxable - 14_000_000) * 0.15;
  } else if (annualTaxable <= 88_000_000) {
    annualIncomeTax = 6_240_000 + (annualTaxable - 50_000_000) * 0.24;
  } else if (annualTaxable <= 150_000_000) {
    annualIncomeTax = 15_360_000 + (annualTaxable - 88_000_000) * 0.35;
  } else {
    annualIncomeTax = 37_060_000 + (annualTaxable - 150_000_000) * 0.38;
  }
  const incomeTax = Math.round(Math.max(0, annualIncomeTax) / 12);
  const localTax = Math.round(incomeTax * 0.1);

  const totalDeduction =
    nationalPension +
    healthInsurance +
    longTermCare +
    employmentInsurance +
    incomeTax +
    localTax;
  const netMonthly = monthlyGross - totalDeduction;

  return {
    monthlyGross,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localTax,
    totalDeduction,
    netMonthly,
    netAnnual: netMonthly * 12,
  };
}

/**
 * 프리랜서 3.3% 원천징수 vs 종합소득세(단순경비율/필요경비 반영) 환급·납부 시뮬레이션
 */
export function calcFreelancerTax(annualManwon: number, expenseRatePct = 60) {
  const gross = annualManwon * 10_000;
  const prepaid33 = Math.round(gross * 0.033);
  const netIncome = Math.round(gross * (1 - expenseRatePct / 100));
  const taxBase = Math.max(0, netIncome - 1_500_000); // 기본공제 150만 원

  let calcTax = 0;
  if (taxBase <= 14_000_000) calcTax = taxBase * 0.06;
  else if (taxBase <= 50_000_000) calcTax = 840_000 + (taxBase - 14_000_000) * 0.15;
  else if (taxBase <= 88_000_000) calcTax = 6_240_000 + (taxBase - 50_000_000) * 0.24;
  else if (taxBase <= 150_000_000) calcTax = 15_360_000 + (taxBase - 88_000_000) * 0.35;
  else calcTax = 37_060_000 + (taxBase - 150_000_000) * 0.38;

  const finalTax = Math.round(Math.max(0, calcTax - 70_000) * 1.1); // 지방소득세 포함
  const diff = prepaid33 - finalTax; // 양수면 환급, 음수면 추가 납부

  return { gross, prepaid33, netIncome, taxBase, finalTax, diff };
}

export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString("ko-KR")}원`;
}
