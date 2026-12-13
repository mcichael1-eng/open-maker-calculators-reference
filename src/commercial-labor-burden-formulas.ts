/**
 * Commercial Contractor Labor Burden & Markup-vs-Margin Reference Formulas.
 * Reference engine matching https://tradebidhaus.com/tools/contractor-employee-labor-burden-calculator
 * and https://tradebidhaus.com/tools/contractor-markup-vs-margin-quote-calculator
 */

export interface LaborBurdenInput {
  baseHourlyWage: number;
  ficaRate?: number;             // Default 0.0765 (6.2% SS + 1.45% Medicare)
  futaSutaRate?: number;         // Default 0.034 (combined federal + state unemployment)
  workersCompRate?: number;      // e.g. 0.065 (6.5% commercial cleaning / light trade)
  generalLiabilityRate?: number; // e.g. 0.02 (2% payroll-rated GL)
  annualBillableHours?: number;  // Default 1840 (52 wks * 40h - holidays/PTO/unbilled)
  annualBenefitsCost?: number;   // Health, 401k match, vehicle/uniform stipend
}

export interface LaborBurdenResult {
  baseHourlyWage: number;
  burdenDollarsPerHour: number;
  fullyBurdenedHourlyCost: number;
  burdenMultiplier: number;
  burdenPercent: number;
}

export function calculateLaborBurden(input: LaborBurdenInput): LaborBurdenResult {
  const fica = input.ficaRate ?? 0.0765;
  const unemp = input.futaSutaRate ?? 0.034;
  const wc = input.workersCompRate ?? 0.065;
  const gl = input.generalLiabilityRate ?? 0.02;
  const billableHrs = input.annualBillableHours ?? 1840;
  const annualBenefits = input.annualBenefitsCost ?? 0;

  const pctLoad = input.baseHourlyWage * (fica + unemp + wc + gl);
  const benefitsHourly = billableHrs > 0 ? annualBenefits / billableHrs : 0;
  const burdenDollarsPerHour = pctLoad + benefitsHourly;
  const fullyBurdenedHourlyCost = input.baseHourlyWage + burdenDollarsPerHour;
  const burdenMultiplier = fullyBurdenedHourlyCost / input.baseHourlyWage;

  return {
    baseHourlyWage: Number(input.baseHourlyWage.toFixed(2)),
    burdenDollarsPerHour: Number(burdenDollarsPerHour.toFixed(2)),
    fullyBurdenedHourlyCost: Number(fullyBurdenedHourlyCost.toFixed(2)),
    burdenMultiplier: Number(burdenMultiplier.toFixed(3)),
    burdenPercent: Number(((burdenMultiplier - 1) * 100).toFixed(1)),
  };
}

/** Converts target gross profit margin (0..0.99) to exact cost markup & sell price. */
export function priceFromTargetMargin(directCost: number, targetGrossMargin: number) {
  if (targetGrossMargin <= 0 || targetGrossMargin >= 1) {
    throw new Error("targetGrossMargin must be between 0 and 1 (exclusive).");
  }
  const sellPrice = directCost / (1 - targetGrossMargin);
  const grossProfit = sellPrice - directCost;
  const equivalentMarkup = grossProfit / directCost;
  return {
    directCost: Number(directCost.toFixed(2)),
    sellPrice: Number(sellPrice.toFixed(2)),
    grossProfit: Number(grossProfit.toFixed(2)),
    targetGrossMarginPct: Number((targetGrossMargin * 100).toFixed(1)),
    equivalentMarkupPct: Number((equivalentMarkup * 100).toFixed(1)),
  };
}
