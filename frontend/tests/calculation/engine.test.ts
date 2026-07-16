import { describe, expect, it } from 'vitest';

import { calcPersonCashflow, calcPersonIncome, calcSvAnteil, computePersonTax, computePersonYear } from '../../src/calculation/engine';
import { calcBkkFirmusVoluntaryMonthly } from '../../src/calculation/voluntaryHealthInsurance';
import type { PersonIncomeData, PersonProfile, ScenarioOverride } from '../../src/calculation/types';

const basePerson: PersonIncomeData = {
  personKey: 'user',
  monthlyGrossOldJob: 6000,
  lastMonthlyGrossBeforeUnemployment: 6000,
  ordinaryEmployerNoticePeriodObserved: true,
  otherContributoryHealthInsuranceIncomeMonthly: 0,
  potentialFamilyInsurance: true,
  unemployed: true,
  unemploymentDate: new Date(2026, 2, 1),
  algStartDate: new Date(2026, 2, 1),
  dailyUnemploymentBenefit: 2200 / 30,
  unemploymentBenefitDurationDays: 90,
  severance: 24000,
  rentalIncome: 1200,
  annualDonation: 0
};

const baseScenario: ScenarioOverride = {
  newJobStartDate: null,
  monthlyGrossNewJob: 7000,
  severancePaymentDate: new Date(2026, 2, 15)
};

const baseProfile: PersonProfile = {
  personKey: 'user',
  age: 47,
  taxClass: 1,
  churchTax: false,
  state: 'RP',
  healthInsuranceRate: 0.1678,
  kvKind: 'gkv',
  pensionInsurance: true,
  unemploymentInsurance: true,
  activeTaxSubject: true,
  hasChildren: true,
  childrenUnder25: 1,
  singleParentReliefEligible: false
};

describe('BKK firmus voluntary GKV/PV 2026', () => {
  it('uses the statutory minimum assessment when there is no current income', () => {
    const result = calcBkkFirmusVoluntaryMonthly(0, baseProfile);

    expect(result.monthlyAssessment).toBe(1318.33);
    expect(result.kvRate).toBe(0.1618);
    expect(result.pvRate).toBe(0.036);
    expect(result.total).toBeCloseTo(260.77, 2);
  });

  it('caps the assessment at the KV/PV contribution ceiling', () => {
    const result = calcBkkFirmusVoluntaryMonthly(9000, {
      age: 47,
      hasChildren: false,
      childrenUnder25: 0
    });

    expect(result.monthlyAssessment).toBe(5812.5);
    expect(result.pvRate).toBe(0.042);
  });
});

describe('calcPersonIncome', () => {
  it('splits old job, unemployment benefit, severance, and self-paid health insurance into the tax year', () => {
    const result = calcPersonIncome(basePerson, baseScenario, 2026);

    expect(result.oldJobWage).toBe(12000);
    expect(result.newJobWage).toBe(0);
    // 90 Anspruchstage ab 01.03. enden am 29.05.:
    // März + April als volle Monate je 30 Leistungstage, Mai als 29 tatsächliche Tage.
    expect(result.unemploymentBenefit).toBeCloseTo(89 * (2200 / 30), 10);
    expect(result.severance).toBe(24000);
    expect(result.rentalIncome).toBe(1200);
    expect(result.svSegments).toEqual([
      {
        kind: 'oldJob',
        gross: 12000,
        kvPvAssessmentLimit: 11625,
        rvAlvAssessmentLimit: 16900,
        fullMonths: 2,
        svDays: 60
      }
    ]);
    expect(result.selfPaidHealthInsuranceSegments).toEqual([
      {
        kind: 'uninsuredUnemployed',
        phase: 'postAlg',
        monthlyIncomeBeforeLimits: 100,
        monthlyAssessment: 1318.33,
        contributionDays: 61
      }
    ]);
  });

  it('uses the new job start date to end unemployment benefit and start new wages', () => {
    const result = calcPersonIncome(
      basePerson,
      {
        ...baseScenario,
        newJobStartDate: new Date(2026, 4, 1)
      },
      2026
    );

    expect(result.newJobWage).toBe(56000);
    expect(result.unemploymentBenefit).toBe(4400);
    expect(result.svSegments).toEqual([
      {
        kind: 'oldJob',
        gross: 12000,
        kvPvAssessmentLimit: 11625,
        rvAlvAssessmentLimit: 16900,
        fullMonths: 2,
        svDays: 60
      },
      {
        kind: 'newJob',
        gross: 56000,
        kvPvAssessmentLimit: 46500,
        rvAlvAssessmentLimit: 67600,
        fullMonths: 8,
        svDays: 240
      }
    ]);
    expect(result.selfPaidHealthInsuranceSegments).toEqual([]);
  });

  it('ignores scenario-only severance and new job data for the spouse', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        personKey: 'spouse',
        unemploymentDate: null,
        algStartDate: null,
        unemploymentBenefitDurationDays: 0,
        severance: 24000
      },
      baseScenario,
      2026
    );

    expect(result.oldJobWage).toBe(72000);
    expect(result.newJobWage).toBe(0);
    expect(result.unemploymentBenefit).toBe(0);
    expect(result.severance).toBe(0);
    expect(result.selfPaidHealthInsuranceSegments).toEqual([]);
  });

  it('uses the unemployment date as ALG coverage end when no benefit duration exists', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        dailyUnemploymentBenefit: 0,
        unemploymentBenefitDurationDays: 0
      },
      baseScenario,
      2026
    );

    expect(result.unemploymentBenefit).toBe(0);
    expect(result.selfPaidHealthInsuranceSegments).toEqual([
      {
        kind: 'uninsuredUnemployed',
        phase: 'postAlg',
        monthlyIncomeBeforeLimits: 100,
        monthlyAssessment: 1318.33,
        contributionDays: 149
      }
    ]);
  });

  it('continues self-paid GKV/PV after ALG I for a person without potential family insurance', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        severance: 0,
        rentalIncome: 0,
        potentialFamilyInsurance: false,
        unemploymentDate: new Date(2026, 0, 1),
        algStartDate: new Date(2026, 0, 1),
        unemploymentBenefitDurationDays: 30
      },
      baseScenario,
      2026
    );

    expect(result.selfPaidHealthInsuranceSegments).toHaveLength(1);
    expect(result.selfPaidHealthInsuranceSegments[0]).toMatchObject({
      phase: 'postAlg',
      monthlyIncomeBeforeLimits: 0,
      monthlyAssessment: 1318.33
    });
    expect(result.selfPaidHealthInsuranceSegments[0]!.contributionDays).toBeGreaterThan(0);
  });

  it('adds exact GKV/PV self-pay days for a § 158 Ruhezeit and stops them when a new job starts', () => {
    const person = {
      ...basePerson,
      unemploymentDate: new Date(2026, 7, 5),
      algStartDate: new Date(2026, 8, 1),
      benefitSuspensionStartDate: new Date(2026, 7, 5),
      benefitSuspensionEndDate: new Date(2026, 7, 31),
      ordinaryEmployerNoticePeriodObserved: false,
      unemploymentBenefitDurationDays: 360
    };

    const withoutNewJob = calcPersonIncome(
      person,
      {
        ...baseScenario,
        severancePaymentDate: new Date(2027, 0, 15)
      },
      2026
    );
    expect(withoutNewJob.selfPaidHealthInsuranceSegments).toEqual([
      {
        kind: 'uninsuredUnemployed',
        phase: 'ruhezeit',
        monthlyIncomeBeforeLimits: 6100,
        monthlyAssessment: 5812.5,
        contributionDays: 27
      }
    ]);

    const withNewJob = calcPersonIncome(
      person,
      {
        ...baseScenario,
        newJobStartDate: new Date(2026, 7, 20),
        severancePaymentDate: new Date(2027, 0, 15)
      },
      2026
    );
    expect(withNewJob.selfPaidHealthInsuranceSegments[0]?.contributionDays).toBe(15);

    const sv = calcSvAnteil(baseProfile, [], withoutNewJob.selfPaidHealthInsuranceSegments);
    expect(sv.selfPaidHealthInsuranceDays).toBe(27);
    expect(sv.kvSelfPaidUnemployed).toBeCloseTo(940.46 * (27 / 30), 10);
    expect(sv.pvSelfPaidUnemployed).toBeCloseTo(209.25 * (27 / 30), 10);
  });

  it('uses 30 benefit days for a complete calendar month', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate: new Date(2026, 9, 1),
        algStartDate: new Date(2026, 9, 1),
        dailyUnemploymentBenefit: 74.8,
        unemploymentBenefitDurationDays: 30
      },
      baseScenario,
      2026
    );

    expect(result.unemploymentBenefit).toBe(2244);
  });

  it('uses actual calendar days for a partial first month', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate: new Date(2026, 7, 5),
        algStartDate: new Date(2026, 7, 5),
        dailyUnemploymentBenefit: 74.8,
        unemploymentBenefitDurationDays: 360
      },
      {
        ...baseScenario,
        newJobStartDate: new Date(2026, 8, 1)
      },
      2026
    );

    expect(result.unemploymentBenefit).toBeCloseTo(27 * 74.8, 10);
  });

  it('stops ALG I on the day a new job starts', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate: new Date(2026, 7, 5),
        algStartDate: new Date(2026, 7, 5),
        dailyUnemploymentBenefit: 74.8,
        unemploymentBenefitDurationDays: 360
      },
      {
        ...baseScenario,
        newJobStartDate: new Date(2026, 7, 5)
      },
      2026
    );

    expect(result.unemploymentBenefit).toBe(0);
  });

  it('gives the first chart scenario zero ALG when work starts on the unemployment date', () => {
    const unemploymentDate = new Date(2026, 7, 15);
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate,
        algStartDate: unemploymentDate,
        dailyUnemploymentBenefit: 74.8,
        unemploymentBenefitDurationDays: 360
      },
      {
        ...baseScenario,
        newJobStartDate: unemploymentDate
      },
      2026
    );

    expect(result.unemploymentBenefit).toBe(0);
  });

  it('prorates a mid-month new job by calendar days and applies pro-rata SV ceilings', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate: new Date(2026, 5, 22),
        algStartDate: new Date(2026, 5, 22),
        dailyUnemploymentBenefit: 74.8,
        unemploymentBenefitDurationDays: 360
      },
      {
        ...baseScenario,
        newJobStartDate: new Date(2026, 5, 22),
        monthlyGrossNewJob: 6000
      },
      2026
    );

    expect(result.unemploymentBenefit).toBe(0);
    expect(result.newJobWage).toBe(37800);
    expect(result.svSegments.slice(-2)).toEqual([
      {
        kind: 'newJob',
        gross: 1800,
        kvPvAssessmentLimit: 1743.75,
        rvAlvAssessmentLimit: 2535,
        fullMonths: 0,
        svDays: 9
      },
      {
        kind: 'newJob',
        gross: 36000,
        kvPvAssessmentLimit: 34875,
        rvAlvAssessmentLimit: 50700,
        fullMonths: 6,
        svDays: 180
      }
    ]);

    const sv = calcSvAnteil(
      baseProfile,
      result.svSegments.filter((segment) => segment.kind === 'newJob')
    );
    expect(sv.kv).toBeCloseTo((1743.75 + 34875) * (0.1678 / 2), 10);
    expect(sv.pv).toBeCloseTo((1743.75 + 34875) * 0.018, 10);
    expect(sv.rv).toBeCloseTo(37800 * 0.093, 10);
    expect(sv.alv).toBeCloseTo(37800 * 0.013, 10);
  });

  it('keeps the entered old-job gross, uses exact SV days, and applies cumulative employee contributions when provided', () => {
    const result = calcPersonIncome(
      {
        ...basePerson,
        unemploymentDate: new Date(2026, 7, 8),
        algStartDate: new Date(2026, 7, 8),
        oldJobGrossAnnual: 35000,
        oldJobSvDaysAnnual: 217,
        actualOldJobEmployeeContributions: {
          kv: 2800,
          pv: 650,
          rv: 3255,
          alv: 455
        }
      },
      baseScenario,
      2026
    );

    expect(result.oldJobWage).toBe(35000);
    expect(result.svSegments[0]).toEqual({
      kind: 'oldJob',
      gross: 35000,
      kvPvAssessmentLimit: 5812.5 * 12 * (217 / 360),
      rvAlvAssessmentLimit: 8450 * 12 * (217 / 360),
      fullMonths: 7,
      svDays: 217,
      actualEmployeeContributions: {
        kv: 2800,
        pv: 650,
        rv: 3255,
        alv: 455
      }
    });

    const sv = calcSvAnteil(baseProfile, result.svSegments);
    expect(sv.kv).toBe(2800);
    expect(sv.pv).toBe(650);
    expect(sv.rv).toBe(3255);
    expect(sv.alv).toBe(455);
  });

  it('allows a negative V&V result to reduce total income and taxable income', () => {
    const withoutRentalLoss = computePersonYear(baseProfile, { ...basePerson, rentalIncome: 0 }, baseScenario, 2026);
    const withRentalLoss = computePersonYear(baseProfile, { ...basePerson, rentalIncome: -10000 }, baseScenario, 2026);

    expect(withRentalLoss.rentalIncomeNet).toBe(-10000);
    expect(withRentalLoss.totalIncome).toBe(withoutRentalLoss.totalIncome - 10000);
    expect(withRentalLoss.zvEwithoutKFB).toBe(withoutRentalLoss.zvEwithoutKFB - 10000);
  });

  it('carries further taxable income or losses into taxable income and the shared cashflow calculation', () => {
    const withoutOther = computePersonYear(baseProfile, { ...basePerson, otherIncome: 0 }, baseScenario, 2026);
    const withOtherLoss = computePersonYear(baseProfile, { ...basePerson, otherIncome: -5000 }, baseScenario, 2026);

    expect(withOtherLoss.otherIncomeNet).toBe(-5000);
    expect(withOtherLoss.totalIncome).toBe(withoutOther.totalIncome - 5000);
    expect(withOtherLoss.zvEwithoutKFB).toBe(withoutOther.zvEwithoutKFB - 5000);

    const tax = computePersonTax(baseProfile, withOtherLoss, { ...basePerson, otherIncome: -5000 }, 1);
    const cashflow = calcPersonCashflow(withOtherLoss, tax);
    expect(cashflow.other).toBe(-5000);
    expect(cashflow.netto).toBe(
      cashflow.brutto +
        cashflow.abfindung +
        cashflow.alg +
        cashflow.vuv +
        cashflow.other +
        cashflow.kindergeld -
        cashflow.sv -
        cashflow.steuer -
        cashflow.spenden
    );
  });
});
