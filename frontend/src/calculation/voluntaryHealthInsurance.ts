import {
  BBG_KV_PV_MONTHLY_2026,
  DEFAULT_ZUSATZBEITRAG_RATE,
  ERMAESSIGTER_KV_RATE,
  MINIMUM_VOLUNTARY_KV_ASSESSMENT_MONTHLY_2026,
  PV_CHILD_DISCOUNT_MAX_CHILDREN,
  PV_CHILD_DISCOUNT_RATE,
  PV_CHILDLESS_SURCHARGE_RATE,
  PV_RATE_TOTAL_WITH_CHILD
} from './constants';

export interface VoluntaryHealthInsurancePerson {
  age: number;
  hasChildren: boolean;
  childrenUnder25: number;
}

export interface VoluntaryHealthInsuranceMonthlyResult {
  monthlyRelevantIncome: number;
  monthlyAssessment: number;
  kvRate: number;
  pvRate: number;
  kv: number;
  pv: number;
  total: number;
}

export function calcVoluntaryMonthlyAssessment(monthlyRelevantIncome: number): number {
  return Math.min(
    BBG_KV_PV_MONTHLY_2026,
    Math.max(MINIMUM_VOLUNTARY_KV_ASSESSMENT_MONTHLY_2026, Math.max(0, monthlyRelevantIncome))
  );
}

/** Voller PV-Mitgliedssatz ohne Arbeitgeber- oder Sachsen-Aufteilung. */
export function calcVoluntaryPvMemberRate(person: VoluntaryHealthInsurancePerson): number {
  const hasAnyChildren = person.hasChildren || person.childrenUnder25 > 0;
  if (!hasAnyChildren) {
    return person.age >= 23 ? PV_RATE_TOTAL_WITH_CHILD + PV_CHILDLESS_SURCHARGE_RATE : PV_RATE_TOTAL_WITH_CHILD;
  }

  const relevantChildren = Math.max(0, Math.min(person.childrenUnder25, PV_CHILD_DISCOUNT_MAX_CHILDREN));
  return PV_RATE_TOTAL_WITH_CHILD - Math.max(0, relevantChildren - 1) * PV_CHILD_DISCOUNT_RATE;
}

/**
 * Vereinfachte freiwillige GKV/PV nach der BKK-firmus-Beitragstabelle 2026:
 * ermäßigter KV-Satz 14,0 % + Zusatzbeitrag 2,18 %, gesetzliche PV-Sätze,
 * Mindestbemessungsgrundlage und KV/PV-BBG 2026.
 */
export function calcBkkFirmusVoluntaryMonthly(
  monthlyRelevantIncome: number,
  person: VoluntaryHealthInsurancePerson
): VoluntaryHealthInsuranceMonthlyResult {
  const relevantIncome = Math.max(0, monthlyRelevantIncome);
  const monthlyAssessment = calcVoluntaryMonthlyAssessment(relevantIncome);
  const kvRate = ERMAESSIGTER_KV_RATE + DEFAULT_ZUSATZBEITRAG_RATE;
  const pvRate = calcVoluntaryPvMemberRate(person);
  const kv = Math.round((monthlyAssessment * kvRate + Number.EPSILON) * 100) / 100;
  const pv = Math.round((monthlyAssessment * pvRate + Number.EPSILON) * 100) / 100;

  return {
    monthlyRelevantIncome: relevantIncome,
    monthlyAssessment,
    kvRate,
    pvRate,
    kv,
    pv,
    total: kv + pv
  };
}
