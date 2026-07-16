import { describe, expect, it } from 'vitest';

import { deriveNewJobStartOptions, inputToIncomeSpouse, inputToIncomeUser } from '../../src/calculation/inputAdapter';
import type { UserInputSnapshot } from '../../src/composables/useUserInput';

describe('deriveNewJobStartOptions', () => {
  it('uses the exact unemployment date first and full calendar months afterwards', () => {
    const options = deriveNewJobStartOptions({
      hasNewJob: false,
      unemploymentDate: '2026-08-05'
    } as UserInputSnapshot);

    expect(options[0]).toEqual(new Date(2026, 7, 5));
    expect(options[1]).toEqual(new Date(2026, 8, 1));
    expect(options[2]).toEqual(new Date(2026, 9, 1));
    expect(options[16]).toEqual(new Date(2027, 11, 1));
  });

  it('preserves the exact fixed start date entered by the user', () => {
    const options = deriveNewJobStartOptions({
      hasNewJob: true,
      newJobStartDate: '2026-09-15',
      unemploymentDate: '2026-08-05'
    } as UserInputSnapshot);

    expect(options).toEqual([new Date(2026, 8, 15)]);
  });

  it('starts all later chart scenarios on the first day of the month even after a month-end unemployment date', () => {
    const options = deriveNewJobStartOptions({
      hasNewJob: false,
      unemploymentDate: '2026-08-31'
    } as UserInputSnapshot);

    expect(options[0]).toEqual(new Date(2026, 7, 31));
    expect(options[1]).toEqual(new Date(2026, 8, 1));
    expect(options[6]).toEqual(new Date(2027, 1, 1));
  });
});

describe('social-insurance input mapping', () => {
  it('uses actual SV days through the day before unemployment and maps cumulative employee contributions', () => {
    const income = inputToIncomeUser({
      unemploymentDate: '2026-08-08',
      oldEmployerIncomeCurrentYear: 35000,
      lastMonthlyGrossBeforeUnemployment: 0,
      useActualOldJobSocialInsurance: true,
      oldJobHealthInsuranceEmployeeAnnual: 2800,
      oldJobCareInsuranceEmployeeAnnual: 650,
      oldJobPensionInsuranceEmployeeAnnual: 3255,
      oldJobUnemploymentInsuranceEmployeeAnnual: 455,
      healthInsurance: 'statutoryMandatory',
      withSpouse: false,
      sharedIncomeUserShare: 50,
      sharedDonationUserShare: 50,
      rentalIncomeYearly: 0,
      otherIncomeYearly: 0,
      donationYearly: 0,
      unemploymentBenefitPaymentStartDate: '2026-08-08',
      hasBenefitReductionPeriod: false,
      benefitReductionStartDate: null,
      benefitReductionEndDate: null,
      age: 47,
      alvInsuranceMonthsLast5Years: 60,
      unemploymentInsurance: 'statutoryMandatory',
      unemploymentBenefitDaily: 0,
      severanceGross: 0,
      childBenefitMonthlyPerChild: 259
    } as UserInputSnapshot);

    expect(income.oldJobGrossAnnual).toBe(35000);
    expect(income.oldJobSvDaysAnnual).toBe(217);
    expect(income.monthlyGrossOldJob).toBeCloseTo(35000 / (217 / 30), 10);
    expect(income.actualOldJobEmployeeContributions).toEqual({
      kv: 2800,
      pv: 650,
      rv: 3255,
      alv: 455
    });
  });

  it('maps spouse annual contributions but ignores the exact switch for private health insurance', () => {
    const statutory = inputToIncomeSpouse({
      withSpouse: true,
      spouseGrossIncomeYearly: 60000,
      useActualSpouseSocialInsurance: true,
      spouseHealthInsurance: 'statutoryMandatory',
      spouseHealthInsuranceEmployeeAnnual: 4800,
      spouseCareInsuranceEmployeeAnnual: 1100,
      spousePensionInsuranceEmployeeAnnual: 5580,
      spouseUnemploymentInsuranceEmployeeAnnual: 780,
      sharedIncomeUserShare: 50,
      sharedDonationUserShare: 50,
      rentalIncomeYearly: 0,
      otherIncomeYearly: 0,
      donationYearly: 0,
      childBenefitMonthlyPerChild: 259
    } as UserInputSnapshot);

    expect(statutory.oldJobGrossAnnual).toBe(60000);
    expect(statutory.oldJobSvDaysAnnual).toBe(360);
    expect(statutory.actualOldJobEmployeeContributions?.rv).toBe(5580);

    const privateIncome = inputToIncomeSpouse({
      withSpouse: true,
      spouseGrossIncomeYearly: 60000,
      useActualSpouseSocialInsurance: true,
      spouseHealthInsurance: 'private',
      spouseHealthInsuranceEmployeeAnnual: 4800,
      spouseCareInsuranceEmployeeAnnual: 1100,
      spousePensionInsuranceEmployeeAnnual: 5580,
      spouseUnemploymentInsuranceEmployeeAnnual: 780,
      sharedIncomeUserShare: 50,
      sharedDonationUserShare: 50,
      rentalIncomeYearly: 0,
      otherIncomeYearly: 0,
      donationYearly: 0,
      childBenefitMonthlyPerChild: 259
    } as UserInputSnapshot);

    expect(privateIncome.actualOldJobEmployeeContributions).toBeUndefined();
  });
});

describe('rental-income input mapping', () => {
  it('preserves negative V&V and other tax results and allocates them between spouses', () => {
    const snapshot = {
      withSpouse: true,
      sharedIncomeUserShare: 60,
      sharedDonationUserShare: 50,
      rentalIncomeYearly: -10000,
      otherIncomeYearly: -5000,
      donationYearly: 0,
      unemploymentDate: '2026-08-08',
      unemploymentBenefitPaymentStartDate: '2026-08-08',
      oldEmployerIncomeCurrentYear: 0,
      lastMonthlyGrossBeforeUnemployment: 0,
      useActualOldJobSocialInsurance: false,
      healthInsurance: 'statutoryMandatory',
      hasBenefitReductionPeriod: false,
      benefitReductionStartDate: null,
      benefitReductionEndDate: null,
      age: 47,
      alvInsuranceMonthsLast5Years: 60,
      unemploymentInsurance: 'statutoryMandatory',
      unemploymentBenefitDaily: 0,
      severanceGross: 0,
      childBenefitMonthlyPerChild: 259,
      spouseGrossIncomeYearly: 0,
      useActualSpouseSocialInsurance: false,
      spouseHealthInsurance: 'statutoryMandatory'
    } as UserInputSnapshot;

    expect(inputToIncomeUser(snapshot).rentalIncome).toBe(-6000);
    expect(inputToIncomeSpouse(snapshot).rentalIncome).toBe(-4000);
    expect(inputToIncomeUser(snapshot).otherIncome).toBe(-3000);
    expect(inputToIncomeSpouse(snapshot).otherIncome).toBe(-2000);
  });
});

describe('Sperrzeit input mapping', () => {
  const snapshot = {
    unemploymentDate: '2026-08-01',
    oldEmployerIncomeCurrentYear: 0,
    lastMonthlyGrossBeforeUnemployment: 0,
    useActualOldJobSocialInsurance: false,
    healthInsurance: 'statutoryMandatory',
    withSpouse: false,
    sharedIncomeUserShare: 50,
    sharedDonationUserShare: 50,
    rentalIncomeYearly: 0,
    otherIncomeYearly: 0,
    donationYearly: 0,
    unemploymentBenefitPaymentStartDate: '2026-10-24',
    hasBenefitReductionPeriod: true,
    benefitReductionStartDate: '2026-08-01',
    benefitReductionEndDate: '2026-10-23',
    age: 47,
    alvInsuranceMonthsLast5Years: 60,
    unemploymentInsurance: 'statutoryMandatory',
    unemploymentBenefitDaily: 75,
    severanceGross: 0,
    childBenefitMonthlyPerChild: 259
  } as UserInputSnapshot;

  it('uses the explicit payment start and applies the quarter reduction for an inclusive 84-day period', () => {
    const income = inputToIncomeUser(snapshot);

    expect(income.algStartDate).toEqual(new Date(2026, 9, 24));
    expect(income.unemploymentBenefitDurationDays).toBe(270);
  });

  it('reduces the duration by the exact inclusive Sperrzeit days for other periods', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      unemploymentBenefitPaymentStartDate: '2026-09-12',
      benefitReductionEndDate: '2026-09-11'
    });

    expect(income.algStartDate).toEqual(new Date(2026, 8, 12));
    expect(income.unemploymentBenefitDurationDays).toBe(318);
  });

  it('uses at least one quarter for a 24-month entitlement', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      age: 58,
      alvInsuranceMonthsLast5Years: 48
    });

    expect(income.unemploymentBenefitDurationDays).toBe(540);
  });

  it('does not derive or overwrite a later payment start from the Sperrzeit period', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      unemploymentBenefitPaymentStartDate: '2026-11-01'
    });

    expect(income.algStartDate).toEqual(new Date(2026, 10, 1));
    expect(income.unemploymentBenefitDurationDays).toBe(270);
  });
});

describe('ALG payment-start input and legacy migration', () => {
  const snapshot = {
    unemploymentDate: '2026-08-01',
    oldEmployerIncomeCurrentYear: 0,
    lastMonthlyGrossBeforeUnemployment: 0,
    useActualOldJobSocialInsurance: false,
    healthInsurance: 'statutoryMandatory',
    withSpouse: false,
    sharedIncomeUserShare: 50,
    sharedDonationUserShare: 50,
    rentalIncomeYearly: 0,
    otherIncomeYearly: 0,
    donationYearly: 0,
    unemploymentBenefitPaymentStartDate: '2026-11-01',
    hasBenefitReductionPeriod: false,
    benefitReductionStartDate: null,
    benefitReductionEndDate: null,
    age: 47,
    alvInsuranceMonthsLast5Years: 60,
    unemploymentInsurance: 'statutoryMandatory',
    unemploymentBenefitDaily: 75,
    severanceGross: 0,
    childBenefitMonthlyPerChild: 259
  } as UserInputSnapshot;

  it('uses the BA payment-start date without reducing the entitlement duration', () => {
    const income = inputToIncomeUser(snapshot);

    expect(income.algStartDate).toEqual(new Date(2026, 10, 1));
    expect(income.unemploymentBenefitDurationDays).toBe(360);
  });

  it('uses the payment start independently from an overlapping Sperrzeit period', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      hasBenefitReductionPeriod: true,
      benefitReductionStartDate: '2026-08-01',
      benefitReductionEndDate: '2026-10-23'
    });

    expect(income.algStartDate).toEqual(new Date(2026, 10, 1));
    expect(income.unemploymentBenefitDurationDays).toBe(270);
  });

  it('maps an overlapping Ruhezeit range without adding it after the Sperrzeit or reducing entitlement days', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      hasBenefitReductionPeriod: true,
      benefitReductionStartDate: '2026-08-01',
      benefitReductionEndDate: '2026-10-23',
      hasBenefitSuspensionPeriod: true,
      benefitSuspensionRangeStartDate: '2026-08-01',
      benefitSuspensionRangeEndDate: '2026-10-31'
    });

    expect(income.algStartDate).toEqual(new Date(2026, 10, 1));
    expect(income.benefitSuspensionStartDate).toEqual(new Date(2026, 7, 1));
    expect(income.benefitSuspensionEndDate).toEqual(new Date(2026, 9, 31));
    expect(income.unemploymentBenefitDurationDays).toBe(270);
  });

  it('migrates old Sperrzeit and Ruhezeit fields to their previously effective later payment start', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      unemploymentBenefitPaymentStartDate: undefined,
      benefitReductionStartDate: undefined,
      benefitReductionEndDate: undefined,
      hasBenefitReductionPeriod: true,
      benefitReductionWeeks: 12,
      hasBenefitSuspensionPeriod: true,
      benefitSuspensionStartDate: '2026-11-01'
    } as unknown as UserInputSnapshot);

    expect(income.algStartDate).toEqual(new Date(2026, 10, 1));
    expect(income.benefitSuspensionEndDate).toEqual(new Date(2026, 9, 31));
    expect(income.unemploymentBenefitDurationDays).toBe(270);
  });

  it('migrates an old whole-month Ruhezeit snapshot', () => {
    const income = inputToIncomeUser({
      ...snapshot,
      unemploymentBenefitPaymentStartDate: undefined,
      hasBenefitSuspensionPeriod: true,
      benefitSuspensionStartDate: undefined,
      benefitSuspensionMonths: 2
    } as unknown as UserInputSnapshot);

    expect(income.algStartDate).toEqual(new Date(2026, 9, 1));
    expect(income.benefitSuspensionEndDate).toEqual(new Date(2026, 8, 30));
    expect(income.unemploymentBenefitDurationDays).toBe(360);
  });
});
