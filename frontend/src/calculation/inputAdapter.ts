// Adapter: UserInputSnapshot -> Berechnungs-Engine-Inputs.
//
// Reine Mapping-Funktionen, kein Vue-State. Wird von useCalculation konsumiert
// und ist per Design synchron + ohne Seiteneffekte (gut für Tests).
//
// Annahmen:
// - State-Code ('RP', 'BY', …) wird durchgereicht - die Engine benutzt das Feld nicht.
// - SV-Pflicht wird nur bei 'statutoryMandatory' oder 'employeeOnly' aktiv;
//   'private', 'voluntaryStatutory', 'notMandatory', 'employerOnly' setzen die
//   AN-Beiträge auf 0.
// - KV-Voll-Satz = allgemeiner Beitragssatz (14,60 %) + Zusatzbeitrag (User-Eingabe in %).
// - Single-Modus (withSpouse=false) wird über 'nullSpouseProfile' + Null-Income abgebildet,
//   sodass die Engine unverändert mit zwei Personen rechnen kann.

import type { EmployeeSocialInsuranceContributions, PersonProfile, PersonIncomeData } from '../calculation/types';
import { ALLGEMEINER_KV_RATE, TAX_PARAMETER_YEAR } from '../calculation/constants';
import type { InsuranceKind, SocialInsuranceKind, UserInputSnapshot } from '../composables/useUserInput';

function isSvSubject(v: SocialInsuranceKind): boolean {
  return v === 'statutoryMandatory' || v === 'employeeOnly';
}

/** PKV nur bei expliziter Wahl 'private'. 'voluntaryStatutory' bleibt GKV-Pfad. */
function isPkv(v: InsuranceKind): boolean {
  return v === 'private';
}

function fullKvRate(zusatzPercent: number): number {
  return ALLGEMEINER_KV_RATE + zusatzPercent / 100;
}

function parseTaxClass(s: string): number {
  // Sonderwert '4-factor' -> Klasse IV (Faktor selbst beeinflusst nur die LSt-Vorauszahlung,
  // nicht die Jahres-ESt). Ohne diesen Strip lieferte parseInt('4-factor') zwar 4,
  // aber wir entkoppeln die Logik bewusst von parseInt-Implementierungsdetails.
  const stripped = s.replace(/-factor$/i, '');
  const n = Number.parseInt(stripped, 10);
  return Number.isFinite(n) && n >= 1 && n <= 6 ? n : 1;
}

/** § 147 SGB III: Anspruchsdauer ALG I aus Alter und Versicherungsmonaten ableiten. */
function deriveAlgDurationMonths(age: number, insuranceMonthsLast5Years: number): number {
  const months = Math.max(0, Math.min(60, Math.floor(insuranceMonthsLast5Years)));
  if (age >= 58 && months >= 48) return 24;
  if (age >= 55 && months >= 36) return 18;
  if (age >= 50 && months >= 30) return 15;
  if (months >= 24) return 12;
  if (months >= 20) return 10;
  if (months >= 16) return 8;
  if (months >= 12) return 6;
  return 0;
}

function addCalendarDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Nur für die Migration alter Monats-Snapshots. */
function addCalendarMonths(date: Date, months: number): Date {
  const targetMonthStart = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const targetMonthEnd = new Date(targetMonthStart.getFullYear(), targetMonthStart.getMonth() + 1, 0);
  return new Date(targetMonthStart.getFullYear(), targetMonthStart.getMonth(), Math.min(date.getDate(), targetMonthEnd.getDate()));
}

/**
 * § 148 Abs. 1 Nr. 4 SGB III:
 * Bei der für dieses Produkt typischen 12-Wochen-Sperrzeit wegen Arbeitsaufgabe
 * mindert sich die Anspruchsdauer mindestens um ein Viertel. Bruchteile von Tagen
 * werden zugunsten der arbeitslosen Person abgerundet (FW § 148).
 */
function deriveSperrzeitReductionDays(fullDurationDays: number, sperrzeitDays: number): number {
  const days = Math.max(0, Math.floor(sperrzeitDays));
  if (days === 84) return Math.max(days, Math.floor(fullDurationDays / 4));
  return days;
}

function calendarDaysBetween(start: Date, end: Date): number {
  const startUtc = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const endUtc = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((endUtc - startUtc) / 86_400_000);
}

function inclusiveCalendarDays(start: Date | null, end: Date | null): number {
  if (!start || !end || end < start) return 0;
  return calendarDaysBetween(start, end) + 1;
}

function laterDate(...dates: Array<Date | null>): Date | null {
  const present = dates.filter((date): date is Date => date !== null);
  if (present.length === 0) return null;
  return new Date(Math.max(...present.map((date) => date.getTime())));
}

function migrateLegacyPaymentStartDate(s: UserInputSnapshot, unemploymentDate: Date | null): Date | null {
  if (!unemploymentDate) return null;

  const storedSperrzeitWeeks = s.benefitReductionWeeks ?? (s.benefitReductionMonths ?? 0) * 4;
  const legacySperrzeitPaymentStart =
    s.hasBenefitReductionPeriod && storedSperrzeitWeeks > 0 ? addCalendarDays(unemploymentDate, Math.floor(storedSperrzeitWeeks) * 7) : null;
  const explicitRuhezeitEnd = parseIso(s.benefitSuspensionRangeEndDate ?? null);
  let legacyRuhezeitPaymentStart: Date | null = null;
  if (s.hasBenefitSuspensionPeriod) {
    legacyRuhezeitPaymentStart =
      (explicitRuhezeitEnd ? addCalendarDays(explicitRuhezeitEnd, 1) : parseIso(s.benefitSuspensionStartDate ?? null)) ??
      (typeof s.benefitSuspensionMonths === 'number'
        ? addCalendarMonths(unemploymentDate, Math.max(0, s.benefitSuspensionMonths))
        : null);
  }

  return laterDate(unemploymentDate, legacySperrzeitPaymentStart, legacyRuhezeitPaymentStart);
}

function migrateLegacySperrzeitPeriod(s: UserInputSnapshot, unemploymentDate: Date | null): { start: Date | null; end: Date | null } {
  if (!s.hasBenefitReductionPeriod || !unemploymentDate) return { start: null, end: null };
  const storedWeeks = s.benefitReductionWeeks ?? (s.benefitReductionMonths ?? 0) * 4;
  const days = Math.max(0, Math.floor(storedWeeks)) * 7;
  if (days === 0) return { start: null, end: null };
  return {
    start: unemploymentDate,
    end: addCalendarDays(unemploymentDate, days - 1)
  };
}

function migrateLegacyRuhezeitPeriod(s: UserInputSnapshot, unemploymentDate: Date | null): { start: Date | null; end: Date | null } {
  if (!s.hasBenefitSuspensionPeriod || !unemploymentDate) return { start: null, end: null };

  const explicitStart = parseIso(s.benefitSuspensionRangeStartDate ?? null);
  const explicitEnd = parseIso(s.benefitSuspensionRangeEndDate ?? null);
  if (explicitStart || explicitEnd) return { start: explicitStart, end: explicitEnd };

  // Alte Snapshots speicherten nur den ersten Zahlungstag bzw. ganze Monate.
  const legacyPaymentStart =
    parseIso(s.benefitSuspensionStartDate ?? null) ??
    (typeof s.benefitSuspensionMonths === 'number'
      ? addCalendarMonths(unemploymentDate, Math.max(0, s.benefitSuspensionMonths))
      : null);
  if (!legacyPaymentStart || legacyPaymentStart <= unemploymentDate) return { start: null, end: null };
  return {
    start: unemploymentDate,
    end: addCalendarDays(legacyPaymentStart, -1)
  };
}

function parseIso(s: string | null): Date | null {
  if (!s) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]) - 1;
    const day = Number(dateOnly[3]);
    const d = new Date(year, month, day);
    if (d.getFullYear() === year && d.getMonth() === month && d.getDate() === day) return d;
    return null;
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** 1. Januar bis zum Tag vor dem Ende: volle Monate = 30 SV-Tage, Teilmonat = tatsächliche Tage. */
function svDaysFromYearStart(endExclusive: Date | null): number {
  if (!endExclusive) return 360;
  return Math.max(0, Math.min(360, endExclusive.getMonth() * 30 + endExclusive.getDate() - 1));
}

function actualEmployeeContributions(
  enabled: boolean,
  isPrivate: boolean,
  kv: number,
  pv: number,
  rv: number,
  alv: number
): EmployeeSocialInsuranceContributions | undefined {
  if (!enabled || isPrivate) return undefined;
  return {
    kv: Math.max(0, kv),
    pv: Math.max(0, pv),
    rv: Math.max(0, rv),
    alv: Math.max(0, alv)
  };
}

export function inputToProfileUser(s: UserInputSnapshot): PersonProfile {
  // Hinweis zu `s.childAllowance` (KFB-Zähler 0 / 0,5 / 1,0 / 1,5 / 2,0):
  // Dieser Wert wird bewusst NICHT an die Engine übergeben. Die Engine verteilt
  // den Kinderfreibetrag und das Kindergeld immer hälftig pro Elternteil
  // (Einzelveranlagung) bzw. zieht den vollen KFB einmal bei Zusammenveranlagung;
  // asymmetrische Übertragungen (§ 32 Abs. 6 EStG) sind aktuell nicht modelliert;
  // `childAllowance` bleibt daher rein informatorisch (siehe Tooltip in
  // `i18n/de.ts` -> `form.childAllowanceInfoTooltip`).
  return {
    personKey: 'user',
    age: s.age,
    taxClass: parseTaxClass(s.taxClass),
    churchTax: s.paysChurchTax,
    state: s.federalState ?? '',
    healthInsuranceRate: fullKvRate(s.healthInsuranceAdditionalRate),
    kvKind: isPkv(s.healthInsurance) ? 'pkv' : 'gkv',
    privateAnnualKV: s.privateHealthInsuranceAnnual,
    privateAnnualPV: s.privateCareInsuranceAnnual,
    pensionInsurance: isSvSubject(s.pensionInsurance),
    unemploymentInsurance: isSvSubject(s.unemploymentInsurance),
    activeTaxSubject: true,
    hasChildren: s.hasChildren,
    childrenUnder25: s.childrenUnder25,
    singleParentReliefEligible: !s.withSpouse && s.hasChildren && s.childrenUnder25 > 0 && s.isAlleinerziehend
  };
}

/**
 * Single-Modus (withSpouse=false): liefert ein neutrales Spouse-Profil mit
 * 0 €-Finanzwerten. Ergebnis: die Engine berechnet für Spouse 0 € SV / 0 € ESt /
 * 0 € Netto - mathematisch äquivalent zu „kein Ehepartner“ für das User-Resultat.
 * Engine bleibt unangetastet (calculation/* ist eingefroren); UI blendet die
 * Spouse-Spalte separat aus.
 */
function nullSpouseProfile(s: UserInputSnapshot): PersonProfile {
  return {
    personKey: 'spouse',
    age: 0,
    taxClass: 1,
    churchTax: false,
    state: s.federalState ?? '',
    healthInsuranceRate: ALLGEMEINER_KV_RATE,
    pensionInsurance: false,
    unemploymentInsurance: false,
    activeTaxSubject: false,
    hasChildren: s.hasChildren,
    childrenUnder25: s.childrenUnder25,
    singleParentReliefEligible: false
  };
}

export function inputToProfileSpouse(s: UserInputSnapshot): PersonProfile {
  if (!s.withSpouse) return nullSpouseProfile(s);
  return {
    personKey: 'spouse',
    age: s.spouseAge,
    taxClass: parseTaxClass(s.spouseTaxClass),
    // Produktannahme: Familie modelliert keinen gemischten Kirchensteuerstatus.
    // Der gemeinsame Schalter beim User gilt fuer beide Ehegatten.
    churchTax: s.paysChurchTax,
    state: s.federalState ?? '',
    healthInsuranceRate: fullKvRate(s.spouseHealthInsuranceAdditionalRate),
    kvKind: isPkv(s.spouseHealthInsurance) ? 'pkv' : 'gkv',
    privateAnnualKV: s.spousePrivateHealthInsuranceAnnual,
    privateAnnualPV: s.spousePrivateCareInsuranceAnnual,
    pensionInsurance: isSvSubject(s.spousePensionInsurance),
    unemploymentInsurance: isSvSubject(s.spouseUnemploymentInsurance),
    activeTaxSubject: true,
    hasChildren: s.hasChildren,
    childrenUnder25: s.childrenUnder25,
    singleParentReliefEligible: false
  };
}

export function inputToIncomeUser(s: UserInputSnapshot): PersonIncomeData {
  const unemploymentDate = parseIso(s.unemploymentDate);
  // Bruttolohn alter Job = tatsächliche Jahressumme bis zum Tag vor Arbeitslosigkeit.
  // Für die Fallback-Schätzung werden die SV-Tage exakt berücksichtigt:
  // z. B. arbeitslos ab 08.08. -> 7 × 30 + 7 = 217 SV-Tage.
  const oldJobSvDaysAnnual = svDaysFromYearStart(unemploymentDate);
  const equivalentSvMonths = oldJobSvDaysAnnual / 30;
  const monthlyGrossOldJob = equivalentSvMonths > 0 ? s.oldEmployerIncomeCurrentYear / equivalentSvMonths : 0;
  const lastMonthlyGrossBeforeUnemployment = s.lastMonthlyGrossBeforeUnemployment > 0 ? s.lastMonthlyGrossBeforeUnemployment : monthlyGrossOldJob;
  const actualOldJobEmployeeContributions = actualEmployeeContributions(
    s.useActualOldJobSocialInsurance,
    isPkv(s.healthInsurance),
    s.oldJobHealthInsuranceEmployeeAnnual,
    s.oldJobCareInsuranceEmployeeAnnual,
    s.oldJobPensionInsuranceEmployeeAnnual,
    s.oldJobUnemploymentInsuranceEmployeeAnnual
  );

  const userIncomeShare = s.withSpouse ? s.sharedIncomeUserShare / 100 : 1;
  const userDonationShare = s.withSpouse ? s.sharedDonationUserShare / 100 : 1;

  // Der Nutzer übernimmt den ersten ALG-I-Zahlungstag direkt aus dem BA-Bescheid.
  // Sperrzeit/Ruhezeit beeinflussen diesen Termin nicht nochmals in der App.
  const algStartDate = parseIso(s.unemploymentBenefitPaymentStartDate ?? null) ?? migrateLegacyPaymentStartDate(s, unemploymentDate);

  const migratedSperrzeit = migrateLegacySperrzeitPeriod(s, unemploymentDate);
  const sperrzeitStartDate = parseIso(s.benefitReductionStartDate ?? null) ?? migratedSperrzeit.start;
  const sperrzeitEndDate = parseIso(s.benefitReductionEndDate ?? null) ?? migratedSperrzeit.end;
  const sperrzeitDays = s.hasBenefitReductionPeriod ? inclusiveCalendarDays(sperrzeitStartDate, sperrzeitEndDate) : 0;
  const migratedRuhezeit = migrateLegacyRuhezeitPeriod(s, unemploymentDate);
  const benefitSuspensionStartDate = s.hasBenefitSuspensionPeriod ? migratedRuhezeit.start : null;
  const benefitSuspensionEndDate = s.hasBenefitSuspensionPeriod ? migratedRuhezeit.end : null;

  const fullDuration = deriveAlgDurationMonths(s.age, s.alvInsuranceMonthsLast5Years);
  const fullDurationDays = fullDuration * 30;
  const sperrzeitReductionDays = deriveSperrzeitReductionDays(fullDurationDays, sperrzeitDays);
  // Der Nutzer bestätigt seinen erwarteten ALG-I-Anspruch durch Eingabe des Tagessatzes.
  // 'notMandatory' (z.B. Beamte, Selbstständige) und 'employerOnly' bedeuten hier
  // weiterhin keinen AN-Beitrag und setzen die ALG-Werte auf 0.
  // Wir setzen Tagesbetrag UND Anspruchsdauer gemeinsam auf 0, damit das Engine-Ergebnis konsistent bleibt
  // (kein „Cash-Loch“ mit Sperrzeit auf 0-Anspruch, keine Inkonsistenz „kein ALV gezahlt,
  // aber ALG kassiert“).
  const isAlvSubject = isSvSubject(s.unemploymentInsurance);
  const dailyUnemploymentBenefit = isAlvSubject ? s.unemploymentBenefitDaily : 0;
  const unemploymentBenefitDurationDays = isAlvSubject ? Math.max(0, fullDurationDays - sperrzeitReductionDays) : 0;

  return {
    personKey: 'user',
    monthlyGrossOldJob,
    oldJobGrossAnnual: Math.max(0, s.oldEmployerIncomeCurrentYear),
    oldJobSvDaysAnnual,
    actualOldJobEmployeeContributions,
    lastMonthlyGrossBeforeUnemployment,
    ordinaryEmployerNoticePeriodObserved: s.ordinaryEmployerNoticePeriodObserved ?? !s.hasBenefitSuspensionPeriod,
    otherContributoryHealthInsuranceIncomeMonthly: Math.max(0, s.otherContributoryHealthInsuranceIncomeMonthly ?? 0),
    potentialFamilyInsurance: s.withSpouse && !isPkv(s.spouseHealthInsurance),
    unemployed: !!unemploymentDate,
    unemploymentDate,
    algStartDate,
    benefitSuspensionStartDate,
    benefitSuspensionEndDate,
    dailyUnemploymentBenefit,
    unemploymentBenefitDurationDays,
    severance: s.severanceGross,
    rentalIncome: s.rentalIncomeYearly * userIncomeShare,
    otherIncome: s.withSpouse ? s.otherIncomeYearly * userIncomeShare : s.otherIncomeYearly,
    annualDonation: s.donationYearly * userDonationShare,
    childBenefitMonthlyPerChild: s.childBenefitMonthlyPerChild
  };
}

export function inputToIncomeSpouse(s: UserInputSnapshot): PersonIncomeData {
  if (!s.withSpouse) {
    return {
      personKey: 'spouse',
      monthlyGrossOldJob: 0,
      oldJobGrossAnnual: 0,
      oldJobSvDaysAnnual: 0,
      lastMonthlyGrossBeforeUnemployment: 0,
      ordinaryEmployerNoticePeriodObserved: true,
      otherContributoryHealthInsuranceIncomeMonthly: 0,
      potentialFamilyInsurance: false,
      unemployed: false,
      unemploymentDate: null,
      algStartDate: null,
      dailyUnemploymentBenefit: 0,
      unemploymentBenefitDurationDays: 0,
      severance: 0,
      rentalIncome: 0,
      otherIncome: 0,
      annualDonation: 0,
      childBenefitMonthlyPerChild: s.childBenefitMonthlyPerChild
    };
  }

  const userIncomeShare = s.sharedIncomeUserShare / 100;
  const userDonationShare = s.sharedDonationUserShare / 100;
  const spouseGrossIncomeYearly = Math.max(0, s.spouseGrossIncomeYearly);
  return {
    personKey: 'spouse',
    monthlyGrossOldJob: spouseGrossIncomeYearly / 12,
    oldJobGrossAnnual: spouseGrossIncomeYearly,
    oldJobSvDaysAnnual: 360,
    actualOldJobEmployeeContributions: actualEmployeeContributions(
      s.useActualSpouseSocialInsurance,
      isPkv(s.spouseHealthInsurance),
      s.spouseHealthInsuranceEmployeeAnnual,
      s.spouseCareInsuranceEmployeeAnnual,
      s.spousePensionInsuranceEmployeeAnnual,
      s.spouseUnemploymentInsuranceEmployeeAnnual
    ),
    lastMonthlyGrossBeforeUnemployment: spouseGrossIncomeYearly / 12,
    ordinaryEmployerNoticePeriodObserved: true,
    otherContributoryHealthInsuranceIncomeMonthly: 0,
    potentialFamilyInsurance: false,
    unemployed: false,
    unemploymentDate: null,
    algStartDate: null,
    dailyUnemploymentBenefit: 0,
    unemploymentBenefitDurationDays: 0,
    severance: 0,
    rentalIncome: s.rentalIncomeYearly * (1 - userIncomeShare),
    otherIncome: s.otherIncomeYearly * (1 - userIncomeShare),
    annualDonation: s.donationYearly * (1 - userDonationShare),
    childBenefitMonthlyPerChild: s.childBenefitMonthlyPerChild
  };
}

// ---------- Slider-Konfiguration für CalculationView (NEUE_ARBEIT) ----------

/** Tax-Jahre: Jahr der Arbeitslosigkeit + folgendes Jahr. */
export function deriveTaxYears(s: UserInputSnapshot): readonly number[] {
  const d = parseIso(s.unemploymentDate);
  const y = d ? d.getFullYear() : TAX_PARAMETER_YEAR;
  return [y, y + 1] as const;
}

/**
 * Slider 1: newJobStartDate-Optionen.
 * - hasNewJob=true -> nur DER vom Benutzer eingegebene Termin (kein Sweep, kein Probieren).
 *   Die Berechnung/Diagramm zeigen dann genau diese eine Variante.
 * - hasNewJob=false -> 17 Termine als Sweep-Bereich.
 *   Der erste Punkt ist exakt der Beginn der Arbeitslosigkeit: neue Arbeit am selben
 *   Tag bedeutet 0 Tage ALG I.
 *   Ab dem zweiten Punkt wird jeweils der 1. des Folgemonats verwendet, damit die
 *   weiteren Szenarien mit vollständigen Gehaltsmonaten beginnen.
 */
export function deriveNewJobStartOptions(s: UserInputSnapshot): Date[] {
  if (s.hasNewJob) {
    const fixed = parseIso(s.newJobStartDate);
    if (fixed) return [fixed];
  }
  const start = parseIso(s.unemploymentDate) ?? new Date(TAX_PARAMETER_YEAR, 7, 1);
  const out: Date[] = [start];
  for (let i = 1; i < 17; i++) {
    out.push(new Date(start.getFullYear(), start.getMonth() + i, 1));
  }
  return out;
}

/**
 * Slider 2: monthlyGrossNewJob-Optionen.
 * - hasNewJob=true -> nur DAS vom Benutzer angegebene Monatsbrutto.
 * - hasNewJob=false -> Min..Max in Schrittweite (Sweep über Gehaltsbandbreite).
 */
export function deriveMonthlyGrossOptions(s: UserInputSnapshot): number[] {
  if (s.hasNewJob && s.newJobMonthlySalary > 0) {
    return [s.newJobMonthlySalary];
  }
  const min = s.expectedMonthlySalaryMin;
  const max = s.expectedMonthlySalaryMax;
  const step = Math.max(s.expectedMonthlySalaryStep, 1);
  const out: number[] = [];
  let last: number | undefined;
  for (let v = min; v <= max; v += step) {
    out.push(v);
    last = v;
  }
  if (last !== max) out.push(max);
  return out;
}

/**
 * SelectButton: severancePaymentDate-Optionen.
 * A) 15. des Arbeitslosigkeitsmonats (gleiches Jahr)
 * B) 15.01. des Folgejahres (Fünftelregelung in steuergünstiges Jahr verschieben)
 */
export function deriveSeveranceDateOptions(s: UserInputSnapshot): Date[] {
  const d = parseIso(s.unemploymentDate);
  if (!d) return [new Date(TAX_PARAMETER_YEAR, 7, 15), new Date(TAX_PARAMETER_YEAR + 1, 0, 15)];
  return [new Date(d.getFullYear(), d.getMonth(), 15), new Date(d.getFullYear() + 1, 0, 15)];
}
