/**
 * IRS Uniform Lifetime Table (Simplified RMD Distribution Factors for Age 72-100)
 */
export const IRS_RMD_FACTORS = {
  72: 27.4, 73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0,
  79: 21.1, 80: 20.2, 81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0,
  86: 15.2, 87: 14.4, 88: 13.7, 89: 12.9, 90: 12.2, 91: 11.5, 92: 10.8,
  93: 10.1, 94: 9.5, 95: 8.9, 96: 8.4, 97: 7.8, 98: 7.3, 99: 6.8, 100: 6.4
};

/**
 * 2026 Federal Tax Brackets (Standard Deduction accounted for)
 */
export const TAX_BRACKETS_2026 = {
  single: [
    { min: 0, max: 11925, rate: 0.10 },
    { min: 11925, max: 48475, rate: 0.12 },
    { min: 48475, max: 103350, rate: 0.22 },
    { min: 103350, max: 197300, rate: 0.24 },
    { min: 197300, max: 250525, rate: 0.32 },
    { min: 250525, max: 626350, rate: 0.35 },
    { min: 626350, max: Infinity, rate: 0.37 },
  ],
  married: [
    { min: 0, max: 23850, rate: 0.10 },
    { min: 23850, max: 96950, rate: 0.12 },
    { min: 96950, max: 206700, rate: 0.22 },
    { min: 206700, max: 394600, rate: 0.24 },
    { min: 394600, max: 501050, rate: 0.32 },
    { min: 501050, max: 751600, rate: 0.35 },
    { min: 751600, max: Infinity, rate: 0.37 },
  ]
};

export const STANDARD_DEDUCTION_2026 = {
  single: 15000,
  married: 30000
};

/**
 * US State Tax Rate Presets
 */
export const STATE_TAX_RATES = [
  { code: 'NO_STATE', name: 'No State Income Tax (FL, TX, NV, WA, etc.)', rate: 0.00 },
  { code: 'CA', name: 'California (CA) - ~8.0%', rate: 0.08 },
  { code: 'NY', name: 'New York (NY) - ~6.5%', rate: 0.065 },
  { code: 'IL', name: 'Illinois (IL) - 4.95%', rate: 0.0495 },
  { code: 'PA', name: 'Pennsylvania (PA) - 3.07%', rate: 0.0307 },
  { code: 'MA', name: 'Massachusetts (MA) - 5.0%', rate: 0.05 },
  { code: 'NJ', name: 'New Jersey (NJ) - ~6.37%', rate: 0.0637 },
  { code: 'NC', name: 'North Carolina (NC) - 4.5%', rate: 0.045 },
  { code: 'GA', name: 'Georgia (GA) - 4.75%', rate: 0.0475 },
  { code: 'VA', name: 'Virginia (VA) - 5.75%', rate: 0.0575 },
  { code: 'OH', name: 'Ohio (OH) - 2.75%', rate: 0.0275 },
  { code: 'MI', name: 'Michigan (MI) - 4.25%', rate: 0.0425 },
  { code: 'AZ', name: 'Arizona (AZ) - 2.5%', rate: 0.025 },
  { code: 'CO', name: 'Colorado (CO) - 4.4%', rate: 0.044 },
  { code: 'MN', name: 'Minnesota (MN) - 7.05%', rate: 0.0705 },
  { code: 'OR', name: 'Oregon (OR) - 8.75%', rate: 0.0875 },
  { code: 'MD', name: 'Maryland (MD) - 5.75%', rate: 0.0575 },
  { code: 'WI', name: 'Wisconsin (WI) - 5.3%', rate: 0.053 },
  { code: 'CT', name: 'Connecticut (CT) - 5.5%', rate: 0.055 },
  { code: 'CUSTOM', name: 'Custom State Rate...', rate: 0.05 }
];

/**
 * Determines exact SECURE Act 2.0 RMD Starting Age based on birth year
 * - Born 1950 or earlier: RMD Age 72
 * - Born 1951 - 1959: RMD Age 73
 * - Born 1960 or later: RMD Age 75
 */
export function getRmdStartAge(birthYear) {
  if (birthYear <= 1950) return 72;
  if (birthYear >= 1951 && birthYear <= 1959) return 73;
  return 75;
}

/**
 * Evaluates High Earner tax caution and Backdoor Roth IRA eligibility
 */
export function evaluateHighEarnerAndBackdoor(annualIncome, filingStatus = 'married', tradIraBalance = 0) {
  const isSingle = filingStatus === 'single';
  
  // Direct Roth IRA Income Limits (Phaseout starts ~$146k Single / $230k Married)
  const directRothLimit = isSingle ? 161000 : 240000;
  const isDirectRothRestricted = annualIncome >= directRothLimit;

  // High Marginal Tax Bracket Thresholds (32%+ Bracket)
  const highBracketLimit = isSingle ? 197300 : 394600;
  const isHighEarnerTaxBracket = annualIncome >= highBracketLimit;

  const hasProRataRisk = tradIraBalance > 0;

  return {
    isDirectRothRestricted,
    isHighEarnerTaxBracket,
    directRothLimit,
    highBracketLimit,
    hasProRataRisk,
  };
}

/**
 * Calculates federal progressive income tax for a given taxable income.
 */
export function calculateTax(taxableIncome, status = 'married') {
  if (taxableIncome <= 0) return 0;
  const brackets = TAX_BRACKETS_2026[status] || TAX_BRACKETS_2026.married;
  let totalTax = 0;

  for (const bracket of brackets) {
    if (taxableIncome > bracket.min) {
      const taxableChunk = Math.min(taxableIncome, bracket.max) - bracket.min;
      totalTax += taxableChunk * bracket.rate;
    }
  }
  return totalTax;
}

/**
 * Calculates effective marginal tax rate (Federal + State) for an added conversion amount.
 */
export function calculateMarginalTaxForConversion(baseIncome, conversionAmount, status = 'married', stateRate = 0) {
  const stdDeduction = STANDARD_DEDUCTION_2026[status] || 30000;
  const netBaseTaxable = Math.max(0, baseIncome - stdDeduction);
  const netTotalTaxable = Math.max(0, baseIncome + conversionAmount - stdDeduction);

  const baseFedTax = calculateTax(netBaseTaxable, status);
  const totalFedTax = calculateTax(netTotalTaxable, status);

  const addedFedTax = totalFedTax - baseFedTax;
  const addedStateTax = conversionAmount * stateRate;

  const addedTax = addedFedTax + addedStateTax;
  const marginalRate = conversionAmount > 0 ? addedTax / conversionAmount : 0;

  return { addedTax, addedFedTax, addedStateTax, marginalRate };
}

/**
 * Find maximum conversion amount to stay within a target tax bracket ceiling.
 */
export function getMaxConversionForBracketCeiling(baseIncome, targetRate = 0.24, status = 'married') {
  const brackets = TAX_BRACKETS_2026[status] || TAX_BRACKETS_2026.married;
  const stdDeduction = STANDARD_DEDUCTION_2026[status] || 30000;
  const netBaseTaxable = Math.max(0, baseIncome - stdDeduction);

  const targetBracket = brackets.find(b => b.rate === targetRate) || brackets[brackets.length - 1];
  const maxTaxable = targetBracket.max;

  const maxConversion = Math.max(0, maxTaxable - netBaseTaxable);
  return maxConversion;
}

/**
 * Comprehensive Year-by-Year Roth Conversion Simulation Engine
 */
export function runRothConversionSimulation(params) {
  const {
    currentAge = 50,
    retirementAge = 65,
    targetAge = 85,
    tradIraBalance = 500000,
    annualIncome = 120000,
    filingStatus = 'married',
    selectedState = 'NO_STATE',
    customStateRate = 0.05,
    expectedReturnRate = 0.07,
    retirementTaxRate = 0.22,
    conversionYears = 5,
    annualConversionAmount = 50000,
    payTaxFromOutsideCash = true,
    outsideCashBalance = 150000,
  } = params;

  // Calculate SECURE Act 2.0 RMD age based on birth year
  const currentYear = 2026;
  const birthYear = currentYear - currentAge;
  const rmdStartAge = getRmdStartAge(birthYear);

  // Evaluate High Earner & Backdoor Roth rules
  const highEarnerInfo = evaluateHighEarnerAndBackdoor(annualIncome, filingStatus, tradIraBalance);

  // Resolve effective state tax rate
  let stateTaxRate = 0;
  if (selectedState === 'CUSTOM') {
    stateTaxRate = customStateRate;
  } else {
    const foundState = STATE_TAX_RATES.find(s => s.code === selectedState);
    stateTaxRate = foundState ? foundState.rate : 0;
  }

  const combinedRetirementTaxRate = retirementTaxRate + stateTaxRate;
  const returnRate = expectedReturnRate;
  const totalYears = Math.max(1, targetAge - currentAge);

  let tradBalanceNoConvert = tradIraBalance;
  let taxableCashNoConvert = outsideCashBalance;

  let tradBalanceConvert = tradIraBalance;
  let rothBalanceConvert = 0;
  let taxableCashConvert = outsideCashBalance;

  const yearByYearData = [];
  let totalConversionTaxPaid = 0;
  let totalFedTaxPaid = 0;
  let totalStateTaxPaid = 0;

  let totalRmdsTaxPaidNoConvert = 0;
  let totalRmdsTaxPaidConvert = 0;

  let breakEvenAge = null;

  for (let yr = 0; yr <= totalYears; yr++) {
    const age = currentAge + yr;
    const isRetrieved = age >= retirementAge;
    const isRmdAge = age >= rmdStartAge;

    // --- STRATEGY A: DO NOTHING (KEEP TRADITIONAL IRA) ---
    // 1. Investment Return
    tradBalanceNoConvert *= (1 + returnRate);
    taxableCashNoConvert *= (1 + returnRate * 0.8);

    // 2. RMDs if applicable (SECURE Act 2.0 Age)
    let rmdAmountNoConvert = 0;
    if (isRmdAge) {
      const factor = IRS_RMD_FACTORS[Math.min(100, age)] || 10.0;
      rmdAmountNoConvert = tradBalanceNoConvert / factor;
      const rmdTax = rmdAmountNoConvert * combinedRetirementTaxRate;
      totalRmdsTaxPaidNoConvert += rmdTax;
      tradBalanceNoConvert -= rmdAmountNoConvert;
      taxableCashNoConvert += (rmdAmountNoConvert - rmdTax);
    }

    const netWorthNoConvert = tradBalanceNoConvert * (1 - combinedRetirementTaxRate) + taxableCashNoConvert;

    // --- STRATEGY B: ROTH CONVERSION ---
    // 1. Conversion Execution in Early Years
    let conversionThisYear = 0;
    let taxOnConversionThisYear = 0;
    let fedTaxThisYear = 0;
    let stateTaxThisYear = 0;

    if (yr < conversionYears && tradBalanceConvert > 0) {
      conversionThisYear = Math.min(tradBalanceConvert, annualConversionAmount);
      const taxCalc = calculateMarginalTaxForConversion(
        isRetrieved ? annualIncome * 0.5 : annualIncome,
        conversionThisYear,
        filingStatus,
        stateTaxRate
      );
      taxOnConversionThisYear = taxCalc.addedTax;
      fedTaxThisYear = taxCalc.addedFedTax;
      stateTaxThisYear = taxCalc.addedStateTax;

      totalConversionTaxPaid += taxOnConversionThisYear;
      totalFedTaxPaid += fedTaxThisYear;
      totalStateTaxPaid += stateTaxThisYear;

      tradBalanceConvert -= conversionThisYear;

      if (payTaxFromOutsideCash) {
        rothBalanceConvert += conversionThisYear;
        taxableCashConvert -= taxOnConversionThisYear;
      } else {
        const netConversion = Math.max(0, conversionThisYear - taxOnConversionThisYear);
        rothBalanceConvert += netConversion;
      }
    }

    // 2. Investment Return
    tradBalanceConvert *= (1 + returnRate);
    rothBalanceConvert *= (1 + returnRate);
    taxableCashConvert *= (1 + returnRate * 0.8);

    // 3. RMDs on remaining Trad balance
    let rmdAmountConvert = 0;
    if (isRmdAge && tradBalanceConvert > 0) {
      const factor = IRS_RMD_FACTORS[Math.min(100, age)] || 10.0;
      rmdAmountConvert = tradBalanceConvert / factor;
      const rmdTax = rmdAmountConvert * combinedRetirementTaxRate;
      totalRmdsTaxPaidConvert += rmdTax;
      tradBalanceConvert -= rmdAmountConvert;
      taxableCashConvert += (rmdAmountConvert - rmdTax);
    }

    const netWorthConvert = rothBalanceConvert + tradBalanceConvert * (1 - combinedRetirementTaxRate) + taxableCashConvert;

    const netAdvantage = netWorthConvert - netWorthNoConvert;

    if (breakEvenAge === null && yr > 0 && netAdvantage > 0) {
      breakEvenAge = age;
    }

    yearByYearData.push({
      year: yr,
      age,
      tradNoConvert: Math.round(tradBalanceNoConvert),
      netWorthNoConvert: Math.round(netWorthNoConvert),
      rothConvert: Math.round(rothBalanceConvert),
      tradConvert: Math.round(tradBalanceConvert),
      netWorthConvert: Math.round(netWorthConvert),
      netAdvantage: Math.round(netAdvantage),
      conversionAmount: Math.round(conversionThisYear),
      taxPaidThisYear: Math.round(taxOnConversionThisYear),
      fedTaxThisYear: Math.round(fedTaxThisYear),
      stateTaxThisYear: Math.round(stateTaxThisYear),
      rmdNoConvert: Math.round(rmdAmountNoConvert),
      rmdConvert: Math.round(rmdAmountConvert),
    });
  }

  const finalYear = yearByYearData[yearByYearData.length - 1];
  const totalTaxSavedLifetime = Math.round(
    (totalRmdsTaxPaidNoConvert + (finalYear.tradNoConvert * combinedRetirementTaxRate)) -
    (totalConversionTaxPaid + totalRmdsTaxPaidConvert + (finalYear.tradConvert * combinedRetirementTaxRate))
  );

  return {
    birthYear,
    rmdStartAge,
    highEarnerInfo,
    yearByYearData,
    stateTaxRate,
    finalNetAdvantage: finalYear.netAdvantage,
    finalNetWorthNoConvert: finalYear.netWorthNoConvert,
    finalNetWorthConvert: finalYear.netWorthConvert,
    totalConversionTaxPaid: Math.round(totalConversionTaxPaid),
    totalFedTaxPaid: Math.round(totalFedTaxPaid),
    totalStateTaxPaid: Math.round(totalStateTaxPaid),
    totalRmdsTaxPaidNoConvert: Math.round(totalRmdsTaxPaidNoConvert),
    totalTaxSavedLifetime,
    breakEvenAge: breakEvenAge || 'N/A (> timeline)',
  };
}
