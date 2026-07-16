// 计算引擎：从原始输入计算到 zvE_ohneKFB 的全部纯函数。
// 完全独立、无副作用、可单元测试；不依赖任何 Vue 或现有 composable。

import {
  ARBEITNEHMER_PAUSCHBETRAG,
  BBG_KV_PV_MONTHLY_2026,
  BBG_RV_ALV_MONTHLY_2026,
  FAMILY_INSURANCE_INCOME_LIMIT_MONTHLY_2026,
  PV_RATE_AN_WITH_CHILD,
  PV_RATE_AN_WITH_CHILD_SACHSEN,
  PV_CHILDLESS_SURCHARGE_RATE,
  PV_CHILD_DISCOUNT_RATE,
  PV_CHILD_DISCOUNT_MAX_CHILDREN,
  RV_RATE_AN,
  ALV_RATE_AN,
  VORSORGE_KV_KRANKENGELD_ABSCHLAG,
  VORSORGE_BASIS_HOECHSTBETRAG_2026,
  SPENDEN_HOECHSTGRENZE_RATE,
  SONDERAUSGABEN_PAUSCHBETRAG_SINGLE,
  GRUNDFREIBETRAG_2026,
  TARIF_ZONE2_END_2026,
  TARIF_ZONE3_END_2026,
  TARIF_ZONE4_END_2026,
  TARIF_ZONE2_A_2026,
  TARIF_ZONE2_B_2026,
  TARIF_ZONE3_A_2026,
  TARIF_ZONE3_B_2026,
  TARIF_ZONE3_C_2026,
  TARIF_ZONE4_RATE_2026,
  TARIF_ZONE4_C_2026,
  TARIF_ZONE5_RATE_2026,
  TARIF_ZONE5_C_2026,
  KFB_HALF_PER_CHILD_2026,
  KFB_FULL_PER_CHILD_2026,
  KINDERGELD_PER_MONTH_PER_CHILD_2026,
  ENTLASTUNGSBETRAG_ALLEINERZIEHENDE_BASE_2026,
  ENTLASTUNGSBETRAG_ALLEINERZIEHENDE_ADDITIONAL_CHILD_2026,
  SOLI_FREIGRENZE_SINGLE_2026,
  SOLI_FREIGRENZE_JOINT_2026,
  SOLI_RATE,
  SOLI_MILDERUNGSZONE_RATE,
  kirchensteuerRate
} from './constants';
import { calcBkkFirmusVoluntaryMonthly, calcVoluntaryMonthlyAssessment } from './voluntaryHealthInsurance';
import type {
  PersonCashflowBreakdown,
  PersonProfile,
  PersonIncomeData,
  ScenarioOverride,
  IncomeBreakdown,
  SvBreakdown,
  SvSegment,
  SelfPaidHealthInsuranceSegment,
  PersonYearResult,
  PersonTaxResult,
  JointTaxResult,
  Veranlagungsart,
  YearComputation
} from './types';

// ---------- 日期 / 月份工具 ----------

/** 整月差：start..end（end 不含）；两端按“该月属于哪个月”取整 */
function fullMonthsBetween(start: Date, end: Date): number {
  if (end <= start) return 0;
  return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
}

/** 在日期上加 n 个月（保持每月 1 号） */
function addCalendarDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function firstDayOfNextMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}

function calendarDaysBetween(start: Date, end: Date): number {
  const startUtc = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const endUtc = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.max(0, Math.round((endUtc - startUtc) / 86_400_000));
}

function daysInCalendarMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

/**
 * § 154 SGB III:
 * - vollständiger Kalendermonat = 30 Leistungstage
 * - Teilmonat = tatsächliche anspruchsberechtigte Kalendertage
 *
 * Das Intervall ist halb-offen [start, end), z. B. 05.08.–01.09. = 27 Tage.
 */
function algPaymentDaysBetween(start: Date, end: Date): number {
  if (end <= start) return 0;

  let cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  let paymentDays = 0;

  while (cursor < end) {
    const nextMonth = firstDayOfNextMonth(cursor);
    const segmentEnd = end < nextMonth ? end : nextMonth;
    const isFullCalendarMonth = cursor.getDate() === 1 && segmentEnd.getTime() === nextMonth.getTime();
    paymentDays += isFullCalendarMonth ? 30 : calendarDaysBetween(cursor, segmentEnd);
    cursor = segmentEnd;
  }

  return paymentDays;
}

/**
 * § 223 Abs. 1–2 SGB V:
 * Beiträge entstehen für jeden Mitgliedschaftstag；ein voller Monat zählt mit
 * 30 Tagen, ein Teilmonat mit den tatsächlichen Kalendertagen.
 */
function healthInsuranceContributionDaysBetween(start: Date, end: Date): number {
  if (end <= start) return 0;

  let cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  let contributionDays = 0;

  while (cursor < end) {
    const nextMonth = firstDayOfNextMonth(cursor);
    const segmentEnd = end < nextMonth ? end : nextMonth;
    const isFullCalendarMonth = cursor.getDate() === 1 && segmentEnd.getTime() === nextMonth.getTime();
    contributionDays += isFullCalendarMonth ? 30 : calendarDaysBetween(cursor, segmentEnd);
    cursor = segmentEnd;
  }

  return contributionDays;
}

function maxDate(...dates: Date[]): Date {
  return new Date(Math.max(...dates.map((d) => d.getTime())));
}

function minDate(...dates: Date[]): Date {
  return new Date(Math.min(...dates.map((d) => d.getTime())));
}

/** 把日期裁剪到指定税年内（用于计算与该年的重叠月数） */
function clampToYear(date: Date | null, year: number, fallbackToYearStart: boolean): Date {
  const yearStart = new Date(year, 0, 1);
  const yearEnd = new Date(year + 1, 0, 1);
  if (!date) return fallbackToYearStart ? yearStart : yearEnd;
  if (date < yearStart) return yearStart;
  if (date > yearEnd) return yearEnd;
  return date;
}

function buildSelfPaidHealthInsuranceSegments(
  person: PersonIncomeData,
  scenario: ScenarioOverride,
  year: number,
  algCoverageEndRaw: Date | null,
  newJobStartRaw: Date | null,
  yearEnd: Date
): SelfPaidHealthInsuranceSegment[] {
  if (person.personKey !== 'user' || !person.unemploymentDate) {
    return [];
  }

  const segments: SelfPaidHealthInsuranceSegment[] = [];
  const currentMonthlyIncome =
    Math.max(0, person.rentalIncome) / 12 + Math.max(0, person.otherContributoryHealthInsuranceIncomeMonthly);

  const addSegment = (
    phase: SelfPaidHealthInsuranceSegment['phase'],
    startRaw: Date,
    endRaw: Date,
    monthlyIncomeBeforeLimits: number
  ) => {
    const start = clampToYear(startRaw, year, true);
    const end = clampToYear(endRaw, year, false);
    const contributionDays = healthInsuranceContributionDaysBetween(start, end);
    if (contributionDays <= 0) return;
    const relevantIncome = Math.max(0, monthlyIncomeBeforeLimits);
    segments.push({
      kind: 'uninsuredUnemployed',
      phase,
      monthlyIncomeBeforeLimits: relevantIncome,
      monthlyAssessment: calcVoluntaryMonthlyAssessment(relevantIncome),
      contributionDays
    });
  };

  // § 158-Ruhezeit：keine Pflichtversicherung über die BA. Eine gleichzeitig
  // laufende Sperrzeit ändert daran nichts. Nur bei nicht eingehaltener
  // ordentlicher Kündigungsfrist wird der Lohnersatzanteil der Abfindung über
  // das letzte Monatsentgelt in die Beitragsbasis einbezogen.
  if (person.benefitSuspensionStartDate && person.benefitSuspensionEndDate) {
    const ruhezeitStartRaw = maxDate(person.unemploymentDate, person.benefitSuspensionStartDate);
    const ruhezeitEndExclusiveRaw = addCalendarDays(person.benefitSuspensionEndDate, 1);
    const ruhezeitEndRaw = minDate(newJobStartRaw ?? yearEnd, ruhezeitEndExclusiveRaw);
    const severanceWageReplacement =
      !person.ordinaryEmployerNoticePeriodObserved && person.severance > 0
        ? Math.max(0, person.lastMonthlyGrossBeforeUnemployment)
        : 0;
    addSegment('ruhezeit', ruhezeitStartRaw, ruhezeitEndRaw, currentMonthlyIncome + severanceWageReplacement);
  }

  // Nach ALG-I-Ende gilt das alte Monatsbrutto NICHT erneut als Beitragsbasis.
  // Maßgeblich sind die aktuellen laufenden Einnahmen, mindestens jedoch die
  // gesetzliche Mindestbemessungsgrundlage. Die Abfindung begrenzt hier nur den
  // Zeitraum, in dem eine grundsätzlich mögliche Familienversicherung blockiert ist.
  const severanceCoverageStartRaw = firstDayOfNextMonth(scenario.severancePaymentDate);
  const lastDailyWage = Math.max(0, person.lastMonthlyGrossBeforeUnemployment) / 30;
  const familyInsuranceBlockDays =
    person.severance > 0 && lastDailyWage > 0 ? Math.max(1, Math.round(person.severance / lastDailyWage)) : 0;
  const severanceCoverageEndRaw = addCalendarDays(severanceCoverageStartRaw, familyInsuranceBlockDays);
  const ruhezeitEndExclusiveRaw = person.benefitSuspensionEndDate
    ? addCalendarDays(person.benefitSuspensionEndDate, 1)
    : person.unemploymentDate;
  const postAlgStartRaw = maxDate(algCoverageEndRaw ?? person.unemploymentDate, ruhezeitEndExclusiveRaw);
  const familyInsuranceAlsoBlockedByIncome = currentMonthlyIncome > FAMILY_INSURANCE_INCOME_LIMIT_MONTHLY_2026;
  if (!person.potentialFamilyInsurance || familyInsuranceAlsoBlockedByIncome) {
    addSegment(
      'postAlg',
      maxDate(person.unemploymentDate, postAlgStartRaw),
      minDate(newJobStartRaw ?? yearEnd, yearEnd),
      currentMonthlyIncome
    );
  } else if (familyInsuranceBlockDays > 0) {
    addSegment(
      'postAlg',
      maxDate(person.unemploymentDate, postAlgStartRaw, severanceCoverageStartRaw),
      minDate(newJobStartRaw ?? yearEnd, severanceCoverageEndRaw, yearEnd),
      currentMonthlyIncome
    );
  }

  return segments;
}

// ---------- 收入分解（每年每人每场景） ----------

/**
 * 计算单年内单人单场景的收入构成（毛额，未扣 Werbungskosten）。
 * scenario 仅作用于 user；spouse 始终使用其 base 数据，scenario 传任何值都不影响。
 */
export function calcPersonIncome(person: PersonIncomeData, scenario: ScenarioOverride, year: number): IncomeBreakdown {
  const yearStart = new Date(year, 0, 1);
  const yearEnd = new Date(year + 1, 0, 1);

  // ---- 旧工作工资：从年初到 unemploymentDate（未失业则全年） ----
  // 注：spouse 没有 unemploymentDate，等同于全年旧工作。
  const oldEndRaw = person.unemploymentDate ?? yearEnd;
  const oldEnd = clampToYear(oldEndRaw, year, false);
  const oldMonths = fullMonthsBetween(yearStart, oldEnd);
  const usesAnnualOldJobInput =
    person.oldJobGrossAnnual !== undefined &&
    (person.personKey === 'spouse' || !person.unemploymentDate || year === person.unemploymentDate.getFullYear());
  const oldJobWage = usesAnnualOldJobInput ? Math.max(0, person.oldJobGrossAnnual ?? 0) : oldMonths * person.monthlyGrossOldJob;
  const oldJobSvDays = usesAnnualOldJobInput ? Math.max(0, Math.min(360, person.oldJobSvDaysAnnual ?? 0)) : oldMonths * 30;

  // ---- 新工作起始日期：仅 user 适用（且仅 NEUE_ARBEIT 场景非 null） ----
  // spouse 不会有 newJobStartDate（其 personKey === 'spouse'）
  const newJobStartRaw = person.personKey === 'user' ? scenario.newJobStartDate : null;

  // ---- ALG I：从 algStartDate 起，到 min(algEnd, newJobStart, yearEnd) ----
  // Der erste Leistungstag kommt direkt aus dem BA-Bescheid. Sperrzeit/Ruhezeit
  // werden nicht nochmals addiert；während [unemploymentDate, algStartDate) gibt es kein ALG.
  let algPaymentDays = 0;
  let algCoverageEndRaw: Date | null = null;
  if (person.unemploymentDate && person.unemploymentBenefitDurationDays) {
    const algStartRaw = person.algStartDate ?? person.unemploymentDate;
    const algMaxEnd = addCalendarDays(algStartRaw, person.unemploymentBenefitDurationDays);
    algCoverageEndRaw = algMaxEnd;
    let algEndRaw = algMaxEnd;
    if (newJobStartRaw && newJobStartRaw < algEndRaw) algEndRaw = newJobStartRaw;
    const algStart = clampToYear(algStartRaw, year, true);
    const algEnd = clampToYear(algEndRaw, year, false);
    algPaymentDays = algPaymentDaysBetween(algStart, algEnd);
  } else if (person.unemploymentDate) {
    algCoverageEndRaw = person.unemploymentDate;
  }
  const unemploymentBenefit = algPaymentDays * person.dailyUnemploymentBenefit;

  // ---- 新工作工资：完整月 + ggf. 部分首月 ----
  // 部分月工资采用实际日历天数比例估算：
  // Monatsbrutto × Entgelt-Kalendertage / Kalendertage des Monats.
  // 具体 Arbeitgeber-/Tarifvertrag 可能使用其他 Teilmonatsformel。
  const newMonthlyGross = Math.max(0, scenario.monthlyGrossNewJob);
  let newJobWage = 0;
  const newJobSvSegments: SvSegment[] = [];
  if (newJobStartRaw) {
    const newStart = clampToYear(newJobStartRaw, year, true);
    if (newStart < yearEnd) {
      let fullMonthStart = newStart;

      if (newStart.getDate() !== 1) {
        const partialEnd = minDate(firstDayOfNextMonth(newStart), yearEnd);
        const svDays = calendarDaysBetween(newStart, partialEnd);
        const partialGross = newMonthlyGross * (svDays / daysInCalendarMonth(newStart));
        const kvPvAssessmentLimit = BBG_KV_PV_MONTHLY_2026 * 12 * (svDays / 360);
        const rvAlvAssessmentLimit = BBG_RV_ALV_MONTHLY_2026 * 12 * (svDays / 360);

        newJobWage += partialGross;
        newJobSvSegments.push({
          kind: 'newJob',
          gross: partialGross,
          kvPvAssessmentLimit,
          rvAlvAssessmentLimit,
          fullMonths: 0,
          svDays
        });
        fullMonthStart = partialEnd;
      }

      const fullMonths = Math.max(0, fullMonthsBetween(fullMonthStart, yearEnd));
      if (fullMonths > 0) {
        const gross = newMonthlyGross * fullMonths;
        newJobWage += gross;
        newJobSvSegments.push({
          kind: 'newJob',
          gross,
          kvPvAssessmentLimit: BBG_KV_PV_MONTHLY_2026 * fullMonths,
          rvAlvAssessmentLimit: BBG_RV_ALV_MONTHLY_2026 * fullMonths,
          fullMonths,
          svDays: fullMonths * 30
        });
      }
    }
  }

  // ---- Abfindung：仅在 severancePaymentDate 落入本税年时计入本年 ----
  const severance = person.personKey === 'user' && scenario.severancePaymentDate.getFullYear() === year ? person.severance : 0;

  // ---- SV-Segmente：旧工作段 / 新工作段（ALG 段不计 SV-AN） ----
  const svSegments: SvSegment[] = [];
  if (oldJobSvDays > 0 && (oldJobWage > 0 || person.actualOldJobEmployeeContributions)) {
    svSegments.push({
      kind: 'oldJob',
      gross: oldJobWage,
      kvPvAssessmentLimit: BBG_KV_PV_MONTHLY_2026 * 12 * (oldJobSvDays / 360),
      rvAlvAssessmentLimit: BBG_RV_ALV_MONTHLY_2026 * 12 * (oldJobSvDays / 360),
      fullMonths: Math.floor(oldJobSvDays / 30),
      svDays: oldJobSvDays,
      ...(person.actualOldJobEmployeeContributions ? { actualEmployeeContributions: person.actualOldJobEmployeeContributions } : {})
    });
  }
  svSegments.push(...newJobSvSegments);

  // ---- Freiwillige GKV/PV in Zeiten ohne BA-Pflichtversicherung ----
  // § 10 Abs. 1 S. 4 SGB V blockiert die Familienversicherung fuer die Monate,
  // in denen die Abfindung rechnerisch durch das letzte Monatsentgelt gedeckt ist.
  // Zusätzlich wird eine eingegebene § 158-Ruhezeit einbezogen；eine parallele
  // Sperrzeit schafft dort keine BA-Pflichtversicherung. RV/ALV entstehen in
  // diesen Phasen nicht.
  const selfPaidHealthInsuranceSegments = buildSelfPaidHealthInsuranceSegments(person, scenario, year, algCoverageEndRaw, newJobStartRaw, yearEnd);

  return {
    oldJobWage,
    newJobWage,
    unemploymentBenefit,
    rentalIncome: person.rentalIncome,
    severance,
    svSegments,
    selfPaidHealthInsuranceSegments
  };
}

// ---------- Sozialversicherung（AN-Anteil） ----------

/**
 * PV-AN-Satz 2026 nach § 55 Abs. 3 und § 58 SGB XI.
 *
 * Vereinfachung: Die Eingabe enthält nur das Alter, kein Geburtsdatum. Der
 * Kinderlosenzuschlag wird daher ganzjährig ab age >= 23 berücksichtigt,
 * obwohl er rechtlich erst nach Ablauf des Geburtstagsmonats beginnt.
 */
export function calcPvRateAn(stamm: PersonProfile): number {
  const baseRate = stamm.state === 'SN' ? PV_RATE_AN_WITH_CHILD_SACHSEN : PV_RATE_AN_WITH_CHILD;
  const hasAnyChildren = stamm.hasChildren || stamm.childrenUnder25 > 0;

  if (!hasAnyChildren) {
    return stamm.age >= 23 ? baseRate + PV_CHILDLESS_SURCHARGE_RATE : baseRate;
  }

  const relevantChildrenUnder25 = Math.max(0, Math.min(stamm.childrenUnder25, PV_CHILD_DISCOUNT_MAX_CHILDREN));
  const discountChildren = Math.max(0, relevantChildrenUnder25 - 1);
  return baseRate - discountChildren * PV_CHILD_DISCOUNT_RATE;
}

/**
 * 计算 SV-AN-Anteil 总额（KV/PV/RV/ALV）。
 * 完整月使用月度 BBG；部分月使用 Jahres-BBG × SV-Tage / 360。
 * 返回各分量及合计。
 */
export function calcSvAnteil(
  stamm: PersonProfile,
  segments: SvSegment[],
  selfPaidHealthInsuranceSegments: SelfPaidHealthInsuranceSegment[] = []
): SvBreakdown {
  let kv = 0;
  let pv = 0;
  let rv = 0;
  let alv = 0;
  let kvEmployment = 0;
  let pvEmployment = 0;
  let rvEmployment = 0;
  let alvEmployment = 0;
  let kvSelfPaidUnemployed = 0;
  let pvSelfPaidUnemployed = 0;
  let selfPaidHealthInsuranceDays = 0;

  const pvRate = calcPvRateAn(stamm);

  // Bei PKV: AN zahlt feste Jahresbeiträge unabhängig vom Monatsbrutto; BBG-Logik entfällt.
  // RV/ALV bleiben unverändert (nur an Beschäftigung gekoppelt, nicht an KV-Form).
  //
  // VEREINFACHUNG (PKV während Arbeitslosigkeit, ALG-I-Bezug):
  // Während des ALG-I-Bezugs übernimmt die Bundesagentur für Arbeit (BA) die
  // Krankenversicherungsbeiträge für GKV-Versicherte vollständig und für PKV-
  // Versicherte bis zur Höhe des fiktiven GKV-Beitrags (§ 174 SGB III) - der
  // Basisanteil der PKV ist dadurch typischerweise zum großen Teil abgedeckt;
  // Komfort-/Wahlleistungen trägt der PKV-Versicherte weiterhin selbst.
  //
  // Diese Anwendung berücksichtigt diesen BA-Zuschuss bewusst NICHT: Der vom
  // Benutzer eingegebene Basisanteil (`privateAnnualKV` / `privateAnnualPV`)
  // wird über alle 12 Monate voll abgezogen - auch in Monaten der Arbeits-
  // losigkeit. Ergebnis: Im Liegenbleiben-Szenario werden die PKV-Kosten
  // tendenziell überschätzt -> das Netto liegt etwas unter dem realen Wert ->
  // konservative Richtung (zugunsten der Variante „Neue Arbeit“). Eine genauere
  // Modellierung müsste BA-Zuschuss (= GKV-Höchstbeitrag, monatlich) je
  // arbeitslosem Monat von kv/pv abziehen.
  const isPkv = stamm.kvKind === 'pkv';
  if (isPkv) {
    kv = Math.max(0, stamm.privateAnnualKV ?? 0);
    pv = Math.max(0, stamm.privateAnnualPV ?? 0);
    kvEmployment = kv;
    pvEmployment = pv;
  }

  for (const seg of segments) {
    if (seg.actualEmployeeContributions) {
      const actual = seg.actualEmployeeContributions;
      kv += actual.kv;
      pv += actual.pv;
      rv += actual.rv;
      alv += actual.alv;
      kvEmployment += actual.kv;
      pvEmployment += actual.pv;
      rvEmployment += actual.rv;
      alvEmployment += actual.alv;
      continue;
    }

    const cappedKvPv = Math.min(seg.gross, seg.kvPvAssessmentLimit);
    const cappedRvAlv = Math.min(seg.gross, seg.rvAlvAssessmentLimit);
    if (!isPkv) {
      const kvPart = cappedKvPv * (stamm.healthInsuranceRate / 2);
      const pvPart = cappedKvPv * pvRate;
      kv += kvPart;
      pv += pvPart;
      kvEmployment += kvPart;
      pvEmployment += pvPart;
    }
    if (stamm.pensionInsurance) {
      const rvPart = cappedRvAlv * RV_RATE_AN;
      rv += rvPart;
      rvEmployment += rvPart;
    }
    if (stamm.unemploymentInsurance) {
      const alvPart = cappedRvAlv * ALV_RATE_AN;
      alv += alvPart;
      alvEmployment += alvPart;
    }
  }

  if (!isPkv) {
    for (const seg of selfPaidHealthInsuranceSegments) {
      const monthly = calcBkkFirmusVoluntaryMonthly(seg.monthlyIncomeBeforeLimits, stamm);
      const equivalentMonths = seg.contributionDays / 30;
      const kvPart = monthly.kv * equivalentMonths;
      const pvPart = monthly.pv * equivalentMonths;
      kv += kvPart;
      pv += pvPart;
      kvSelfPaidUnemployed += kvPart;
      pvSelfPaidUnemployed += pvPart;
      selfPaidHealthInsuranceDays += seg.contributionDays;
    }
  }

  return {
    kv,
    pv,
    rv,
    alv,
    kvEmployment,
    pvEmployment,
    rvEmployment,
    alvEmployment,
    kvSelfPaidUnemployed,
    pvSelfPaidUnemployed,
    selfPaidHealthInsuranceDays
  };
}

// ---------- Vorsorgeaufwendungen § 10 EStG ----------

/**
 * Vorsorgeaufwendungen-Abzug（vereinfacht）:
 *   GKV: RV-AN × 100 % + KV-AN Beschäftigung × 96 %（Krankengeld-Abschlag）+
 *        KV-Selbstzahlung ohne Krankengeldanspruch × 100 % + PV × 100 %
 *   PKV: RV-AN × 100 % + KV-Basisbeitrag × 100 %                                      + PV-Basisbeitrag × 100 %
 * (Bei PKV ist der Krankengeld-Anteil typischerweise nicht im Basisbeitrag enthalten;
 *  der User gibt laut UI-Tooltip nur den Basisanteil ein.)
 * ALV ist NICHT als Sonderausgabe abzugsfähig。
 *
 * Höchstbetragsprüfung Basisaltersvorsorge (§ 10 Abs. 3 EStG): RV-AN + ggf. Rürup ist
 * pro Person auf VORSORGE_BASIS_HOECHSTBETRAG_2026 (≈ 30.230 €) gedeckelt; KV/PV-Basis
 * bleiben ohne Höchstbetrag (Bürgerentlastungsgesetz 2010). In der Praxis greift der Cap
 * im hier modellierten Einkommensbereich nur selten (RV-ANteil ist durch BBG_RV_ALV
 * faktisch auf ≈ 9.430 € p. a. begrenzt), die Prüfung dient als Schutz vor extremen
 * Eingaben / Rürup-Kombinationen。
 */
export function calcPensionExpenseDeduction(sv: SvBreakdown, kvKind: 'gkv' | 'pkv' = 'gkv'): number {
  const cappedRv = Math.min(sv.rv, VORSORGE_BASIS_HOECHSTBETRAG_2026);
  if (kvKind === 'gkv') {
    const employmentKvDeduction = sv.kvEmployment * (1 - VORSORGE_KV_KRANKENGELD_ABSCHLAG);
    return cappedRv + employmentKvDeduction + sv.kvSelfPaidUnemployed + sv.pv;
  }
  return cappedRv + sv.kv + sv.pv;
}

// ---------- Spenden § 10b EStG ----------

/** Spende kappen auf 20 % des Gesamtbetrags der Einkünfte */
export function calcDonationDeduction(annualDonation: number, totalIncomeForDonations: number): number {
  const cap = Math.max(0, totalIncomeForDonations) * SPENDEN_HOECHSTGRENZE_RATE;
  return Math.min(annualDonation, cap);
}

/** Allgemeine Sonderausgaben nach § 10c EStG: mindestens 36 € pro aktivem Steuerpflichtigen. */
export function calcGeneralSpecialExpensesDeduction(
  stamm: PersonProfile,
  donationDeduction: number
): {
  generalSpecialExpensesDeduction: number;
  sonderausgabenPauschbetrag: number;
} {
  const sonderausgabenPauschbetrag = stamm.activeTaxSubject ? SONDERAUSGABEN_PAUSCHBETRAG_SINGLE : 0;
  return {
    sonderausgabenPauschbetrag,
    generalSpecialExpensesDeduction: Math.max(donationDeduction, sonderausgabenPauschbetrag)
  };
}

/** Entlastungsbetrag fuer Alleinerziehende (§ 24b EStG). */
export function calcSingleParentRelief(stamm: PersonProfile): number {
  if (!stamm.singleParentReliefEligible) return 0;
  const childCount = Math.max(0, Math.floor(stamm.childrenUnder25));
  if (childCount <= 0) return 0;
  return ENTLASTUNGSBETRAG_ALLEINERZIEHENDE_BASE_2026 + Math.max(0, childCount - 1) * ENTLASTUNGSBETRAG_ALLEINERZIEHENDE_ADDITIONAL_CHILD_2026;
}

// ---------- 单人单年完整计算 ----------

export function computePersonYear(stamm: PersonProfile, einkommen: PersonIncomeData, scenario: ScenarioOverride, year: number): PersonYearResult {
  const income = calcPersonIncome(einkommen, scenario, year);
  const grossWages = income.oldJobWage + income.newJobWage;
  // § 9a EStG: Arbeitnehmer-Pauschbetrag nur bis zur Höhe des Arbeitslohns.
  // Der nicht verbrauchte Teil mindert nach § 32b Abs. 2 Nr. 1 EStG das ALG I,
  // das in den Progressionsvorbehalt einfließt.
  const incomeRelatedExpenses = Math.min(Math.max(0, grossWages), ARBEITNEHMER_PAUSCHBETRAG);
  const unusedArbeitnehmerPauschbetrag = Math.max(0, ARBEITNEHMER_PAUSCHBETRAG - incomeRelatedExpenses);
  const unemploymentBenefitPauschbetragDeduction = Math.min(Math.max(0, income.unemploymentBenefit), unusedArbeitnehmerPauschbetrag);
  const unemploymentBenefitForProgression = Math.max(0, income.unemploymentBenefit - unemploymentBenefitPauschbetragDeduction);
  const employmentIncome = grossWages - incomeRelatedExpenses;
  const rentalIncomeNet = income.rentalIncome;
  // Weitere steuerlich bereits ermittelte Einkünfte / Verluste.
  // Produktgrenze: Der Wert wird zugleich als vereinfachter Cashflow verwendet.
  const otherIncomeNet = einkommen.otherIncome ?? 0;
  const singleParentRelief = calcSingleParentRelief(stamm);
  const totalIncome = employmentIncome + rentalIncomeNet + otherIncomeNet - singleParentRelief;

  const sv = calcSvAnteil(stamm, income.svSegments, income.selfPaidHealthInsuranceSegments);
  const pensionExpenseDeduction = calcPensionExpenseDeduction(sv, stamm.kvKind ?? 'gkv');
  // § 10b Höchstgrenze: 20 % des Gesamtbetrags der Einkünfte INKL. Abfindung.
  // Die Fünftelregelung (§ 34 EStG) ändert nur die Tarifberechnung, nicht die Zugehörigkeit
  // der Abfindung zu den Einkünften aus § 19 EStG.
  const totalIncomeForDonations = totalIncome + income.severance;
  const donationDeduction = calcDonationDeduction(einkommen.annualDonation, totalIncomeForDonations);
  const { generalSpecialExpensesDeduction, sonderausgabenPauschbetrag } = calcGeneralSpecialExpensesDeduction(stamm, donationDeduction);
  const specialExpenses = pensionExpenseDeduction + generalSpecialExpensesDeduction;

  const zvEwithoutKFB = totalIncome - specialExpenses;

  return {
    income,
    grossWages,
    incomeRelatedExpenses,
    employmentIncome,
    unusedArbeitnehmerPauschbetrag,
    unemploymentBenefitPauschbetragDeduction,
    unemploymentBenefitForProgression,
    rentalIncomeNet,
    otherIncomeNet,
    singleParentRelief,
    totalIncome,
    sv,
    pensionExpenseDeduction,
    generalSpecialExpensesDeduction,
    sonderausgabenPauschbetrag,
    donationDeduction,
    specialExpenses,
    zvEwithoutKFB
  };
}

/** Einheitliche vereinfachte Cashflow-Sicht für CalculationView und Diagramm. */
export function calcPersonCashflow(p: PersonYearResult, tax: PersonTaxResult): PersonCashflowBreakdown {
  const brutto = p.grossWages;
  const abfindung = p.income.severance;
  const alg = p.income.unemploymentBenefit;
  const vuv = p.rentalIncomeNet;
  const other = p.otherIncomeNet;
  const kindergeld = tax.childBenefitShare;
  const sv = p.sv.kv + p.sv.pv + p.sv.rv + p.sv.alv;
  const steuer = tax.assessedIncomeTax + tax.soli + tax.kirchensteuer;
  const spenden = p.donationDeduction;
  const netto = brutto + abfindung + alg + vuv + other + kindergeld - sv - steuer - spenden;
  return { brutto, abfindung, alg, vuv, other, kindergeld, sv, steuer, spenden, netto };
}

// ---------- Einkommensteuertarif § 32a EStG 2026 ----------

/**
 * Tarifliche Einkommensteuer nach Grundtabelle (§ 32a Abs. 1 EStG, Veranlagungszeitraum 2026).
 * zvE wird gemäß Gesetz auf vollen Euro abgerundet, das Ergebnis ebenfalls。
 */
export function grundtarifESt(zvE: number): number {
  if (zvE <= 0) return 0;
  const x = Math.floor(zvE);
  let est: number;
  if (x <= GRUNDFREIBETRAG_2026) return 0;
  if (x <= TARIF_ZONE2_END_2026) {
    const y = (x - GRUNDFREIBETRAG_2026) / 10000;
    est = (TARIF_ZONE2_A_2026 * y + TARIF_ZONE2_B_2026) * y;
  } else if (x <= TARIF_ZONE3_END_2026) {
    const z = (x - TARIF_ZONE2_END_2026) / 10000;
    est = (TARIF_ZONE3_A_2026 * z + TARIF_ZONE3_B_2026) * z + TARIF_ZONE3_C_2026;
  } else if (x <= TARIF_ZONE4_END_2026) {
    est = TARIF_ZONE4_RATE_2026 * x - TARIF_ZONE4_C_2026;
  } else {
    est = TARIF_ZONE5_RATE_2026 * x - TARIF_ZONE5_C_2026;
  }
  return Math.floor(est);
}

/** Splittingtabelle § 32a Abs. 5 EStG（für Zusammenveranlagung; bleibt für mögliche Vergleiche）：2 × Grundtarif(zvE/2) */
export function splittingESt(zvE: number): number {
  return 2 * grundtarifESt(zvE / 2);
}

/**
 * § 32b EStG Progressionsvorbehalt（vereinfacht, nur ALG I als Lohnersatzleistung）：
 * `progressionIncome` ist ALG I nach Abzug des nicht verbrauchten
 * Arbeitnehmer-Pauschbetrags (§ 32b Abs. 2 Nr. 1 i.V.m. § 9a EStG).
 * besonderer Steuersatz = ESt(zvE + progressionIncome) / (zvE + progressionIncome);
 * tarifliche ESt = besSatz × zvE。
 * In Einzelveranlagung: tarifFn = grundtarifEst。
 */
export function estWithProgressionsvorbehalt(zvE: number, progressionIncome: number, joint: boolean): number {
  const tarifFn = joint ? splittingESt : grundtarifESt;
  if (progressionIncome <= 0 || zvE <= 0) return tarifFn(zvE);
  const total = zvE + progressionIncome;
  const estTotal = tarifFn(total);
  if (total <= 0) return tarifFn(zvE);
  const satz = estTotal / total;
  return zvE * satz;
}

/**
 * § 34 Abs. 1 EStG Fünftelregelung kombiniert mit § 32b Progressionsvorbehalt。
 *
 * WICHTIG：zvEord ist das **ordentliche** zvE OHNE die außerordentlichen Einkünfte
 * (Abfindung). Der Aufrufer übergibt also `zvEwithoutKFB` bzw. `zvEwithKFB` aus
 * `PersonYearResult` direkt - diese enthalten Abfindung nicht。
 *
 *   regulär: tariflicheESt = ESt(zvEord) + 5 × [ ESt(zvEord + Abfindung/5) - ESt(zvEord) ]
 *   § 34 Abs. 1 Satz 3: wenn zvEord < 0 und zvEord + Abfindung > 0,
 *   dann tariflicheESt = 5 × ESt((zvEord + Abfindung) / 5)
 *
 * Ohne Abfindung degeneriert die Formel zu ESt(zvEord)。
 */
export function tariffEstWithFuenftelAndProgrV(zvEord: number, abfindung: number, progressionIncome: number, joint: boolean): number {
  const estOhneAO = estWithProgressionsvorbehalt(zvEord, progressionIncome, joint);
  if (abfindung <= 0) return estOhneAO;
  const totalZvE = zvEord + abfindung;
  if (zvEord < 0 && totalZvE > 0) {
    return 5 * estWithProgressionsvorbehalt(totalZvE / 5, progressionIncome, joint);
  }
  const estMitFuenftel = estWithProgressionsvorbehalt(zvEord + abfindung / 5, progressionIncome, joint);
  const zusatz = 5 * (estMitFuenftel - estOhneAO);
  return estOhneAO + Math.max(0, zusatz);
}

/**
 * Vollständige Berechnung der ESt einer einzelnen Person（Einzelveranlagung § 26a EStG）
 * inklusive Günstigerprüfung KFB-Hälfte + Kindergeld-Hälfte（§ 31 EStG, hälftige Aufteilung）。
 * childrenJoint：gemeinsame Kinderzahl（jeder Elternteil bekommt KFB-Hälfte und Kindergeld-Hälfte）。
 */
export function computePersonTax(
  stamm: PersonProfile,
  person: PersonYearResult,
  einkommen: PersonIncomeData,
  childrenJoint: number
): PersonTaxResult {
  const zvEwithoutKFB = person.zvEwithoutKFB;
  const kfbHalf = childrenJoint * KFB_HALF_PER_CHILD_2026;
  const zvEwithKFB = zvEwithoutKFB - kfbHalf;
  const severance = person.income.severance;
  const unemploymentBenefit = person.income.unemploymentBenefit;
  const unemploymentBenefitPauschbetragDeduction = person.unemploymentBenefitPauschbetragDeduction;
  const unemploymentBenefitForProgression = person.unemploymentBenefitForProgression;

  const tarifIncomeTaxWithoutKFB = tariffEstWithFuenftelAndProgrV(zvEwithoutKFB, severance, unemploymentBenefitForProgression, false);
  const tarifIncomeTaxWithKFB = tariffEstWithFuenftelAndProgrV(zvEwithKFB, severance, unemploymentBenefitForProgression, false);

  // Kindergeld-Anteil（Hälfte pro Elternteil）für Günstigerprüfung。Erlaubt User-Override。
  const kindergeldMonthlyPerChild = einkommen.childBenefitMonthlyPerChild ?? KINDERGELD_PER_MONTH_PER_CHILD_2026;
  const childBenefitShare = childrenJoint * (kindergeldMonthlyPerChild / 2) * 12;
  const kfbSavings = tarifIncomeTaxWithoutKFB - tarifIncomeTaxWithKFB;
  const kfbPreferred = kfbSavings > childBenefitShare;
  // § 31 Satz 4：bei KFB-Wahl wird（anteiliges）Kindergeld der tariflichen ESt hinzugerechnet。
  const assessedIncomeTax = kfbPreferred ? tarifIncomeTaxWithKFB + childBenefitShare : tarifIncomeTaxWithoutKFB;
  // § 51a EStG: Soli/Kirchensteuer verwenden bei Kindern die ESt mit KFB,
  // ohne Kindergeld-Hinzurechnung aus der Günstigerprüfung.
  const zuschlagsteuerBaseIncomeTax = tarifIncomeTaxWithKFB;
  const soli = calcSoli(zuschlagsteuerBaseIncomeTax);
  const kirchensteuer = stamm.churchTax ? Math.max(0, zuschlagsteuerBaseIncomeTax) * kirchensteuerRate(stamm.state) : 0;

  return {
    zvEwithoutKFB,
    zvEwithKFB,
    kfbHalf,
    severance,
    unemploymentBenefit,
    unemploymentBenefitPauschbetragDeduction,
    unemploymentBenefitForProgression,
    tarifIncomeTaxWithoutKFB,
    tarifIncomeTaxWithKFB,
    childBenefitShare,
    kfbSavings,
    kfbPreferred,
    assessedIncomeTax,
    zuschlagsteuerBaseIncomeTax,
    soli,
    kirchensteuer
  };
}

// ---------- Solidaritätszuschlag（§§ 1 ff. SolzG） ----------

/**
 * Solidaritätszuschlag bei Einzelveranlagung 2026。
 *   - §-51a-Bemessungsgrundlage ≤ 20.350 €：0 €（Freigrenze）
 *   - sonst：min(5,5 % × Basis；11,9 % × (Basis - 20.350)）
 *     （Milderungszone bis ca. 37.839 €，danach greift der Cap 5,5 % × ESt）
 * Basis wird auf vollen Euro abgerundet，das Ergebnis ebenfalls。
 */
export function calcSoli(zuschlagsteuerBaseIncomeTax: number): number {
  const est = Math.floor(Math.max(0, zuschlagsteuerBaseIncomeTax));
  if (est <= SOLI_FREIGRENZE_SINGLE_2026) return 0;
  const cap = SOLI_RATE * est;
  const milderung = SOLI_MILDERUNGSZONE_RATE * (est - SOLI_FREIGRENZE_SINGLE_2026);
  return Math.floor(Math.min(cap, milderung));
}

/**
 * Solidaritätszuschlag bei Zusammenveranlagung 2026。
 * Verdoppelte Schwellen：Freigrenze 40.700 €，Milderungszone bis ca. 75.678 €。
 *
 * Rechtsgrundlage：§ 3 Abs. 3 SolzG 1995 - bei Anwendung des Splittingverfahrens
 * (§ 32a Abs. 5 EStG) verdoppelt sich die Freigrenze
 * gegenüber der Einzelveranlagung。Der lineare Cap（5,5 %）und die Milderungsrate
 *（11,9 %）bleiben identisch。
 */
export function calcSoliJoint(zuschlagsteuerBaseIncomeTaxJoint: number): number {
  const est = Math.floor(Math.max(0, zuschlagsteuerBaseIncomeTaxJoint));
  if (est <= SOLI_FREIGRENZE_JOINT_2026) return 0;
  const cap = SOLI_RATE * est;
  const milderung = SOLI_MILDERUNGSZONE_RATE * (est - SOLI_FREIGRENZE_JOINT_2026);
  return Math.floor(Math.min(cap, milderung));
}

// ---------- Zusammenveranlagung（§ 26b EStG） ----------

/**
 * Vollständige gemeinsame Steuerberechnung beider Ehegatten bei Zusammenveranlagung：
 * - gemeinsames zvE = userZvE + spouseZvE（jeweils ohne KFB）
 * - voller KFB pro Kind = childrenJoint × 9.756 €（statt 2 × Hälfte aufgeteilt）
 * - Splittingtarif (§ 32a Abs. 5): ESt = 2 × Grundtarif(zvE/2)
 * - § 32b Progressionsvorbehalt mit summiertem ALG
 * - § 34 Fünftelregelung mit summierter Abfindung（rechnerisch，da nur User Abfindung hat）
 * - Günstigerprüfung § 31 EStG：KFB-Ersparnis vs. volles Kindergeld
 * - Soli mit Joint-Schwellen（40.700 € / ca. 75.678 €）
 */
export function computeJointTax(
  stammUser: PersonProfile,
  _stammSpouse: PersonProfile,
  einkommenUser: PersonIncomeData,
  einkommenSpouse: PersonIncomeData,
  user: PersonYearResult,
  spouse: PersonYearResult,
  childrenJoint: number
): JointTaxResult {
  const zvEjointWithoutKFB = user.zvEwithoutKFB + spouse.zvEwithoutKFB;
  const kfbFull = childrenJoint * KFB_FULL_PER_CHILD_2026;
  const zvEjointWithKFB = zvEjointWithoutKFB - kfbFull;
  const severanceJoint = user.income.severance + spouse.income.severance;
  const unemploymentBenefitJoint = user.income.unemploymentBenefit + spouse.income.unemploymentBenefit;
  const unemploymentBenefitPauschbetragDeductionJoint =
    user.unemploymentBenefitPauschbetragDeduction + spouse.unemploymentBenefitPauschbetragDeduction;
  const unemploymentBenefitJointForProgression = user.unemploymentBenefitForProgression + spouse.unemploymentBenefitForProgression;

  // Splittingtarif：tariffEstWithFuenftelAndProgrV mit joint=true wendet splittingESt an
  const tarifIncomeTaxWithoutKFB = tariffEstWithFuenftelAndProgrV(zvEjointWithoutKFB, severanceJoint, unemploymentBenefitJointForProgression, true);
  const tarifIncomeTaxWithKFB = tariffEstWithFuenftelAndProgrV(zvEjointWithKFB, severanceJoint, unemploymentBenefitJointForProgression, true);

  // Volles Kindergeld für Günstigerprüfung（User-Override falls vorhanden，sonst Default）。
  const kindergeldMonthlyPerChild =
    einkommenUser.childBenefitMonthlyPerChild ?? einkommenSpouse.childBenefitMonthlyPerChild ?? KINDERGELD_PER_MONTH_PER_CHILD_2026;
  const childBenefitFull = childrenJoint * kindergeldMonthlyPerChild * 12;
  const kfbSavings = tarifIncomeTaxWithoutKFB - tarifIncomeTaxWithKFB;
  const kfbPreferred = kfbSavings > childBenefitFull;
  // § 31 Satz 4：bei KFB-Wahl wird Kindergeld der tariflichen ESt hinzugerechnet。
  const assessedIncomeTax = kfbPreferred ? tarifIncomeTaxWithKFB + childBenefitFull : tarifIncomeTaxWithoutKFB;
  // § 51a EStG: Zuschlagsteuern verwenden die gemeinsame ESt mit vollem KFB,
  // ohne Kindergeld-Hinzurechnung. Produktannahme: In Familie gelten beide
  // Ehegatten als gleich kirchensteuerpflichtig; gemischte Ehen werden nicht modelliert.
  const zuschlagsteuerBaseIncomeTaxJoint = tarifIncomeTaxWithKFB;
  const soli = calcSoliJoint(zuschlagsteuerBaseIncomeTaxJoint);
  const kirchensteuer = stammUser.churchTax ? Math.max(0, zuschlagsteuerBaseIncomeTaxJoint) * kirchensteuerRate(stammUser.state) : 0;

  return {
    zvEjointWithoutKFB,
    zvEjointWithKFB,
    kfbFull,
    severanceJoint,
    unemploymentBenefitJoint,
    unemploymentBenefitPauschbetragDeductionJoint,
    unemploymentBenefitJointForProgression,
    tarifIncomeTaxWithoutKFB,
    tarifIncomeTaxWithKFB,
    childBenefitFull,
    kfbSavings,
    kfbPreferred,
    assessedIncomeTax,
    zuschlagsteuerBaseIncomeTaxJoint,
    soli,
    kirchensteuer
  };
}

/**
 * Verteilt das gemeinsame festzus.-ESt + Soli proportional zur Einzel-Tarif-ESt jedes Ehegatten
 * auf die beiden `PersonTaxResult`-Objekte，damit bestehende UI-Aggregationen（Summe user + spouse =
 * Familien-Steuer）auch im Zusammen-Modus korrekt bleiben。KFB-/Kindergeld-/Günstigerprüfungs-Felder
 * bleiben dabei die Einzelveranlagungs-Referenzwerte（informativ）；die maßgeblichen gemeinsamen Werte
 * stehen in `JointTaxResult`。
 */
function distributeJointToPersons(
  userTaxSeparate: PersonTaxResult,
  spouseTaxSeparate: PersonTaxResult,
  joint: JointTaxResult,
  stammUser: PersonProfile
): { userTax: PersonTaxResult; spouseTax: PersonTaxResult } {
  const denom = userTaxSeparate.tarifIncomeTaxWithoutKFB + spouseTaxSeparate.tarifIncomeTaxWithoutKFB;
  const userShare = denom > 0 ? userTaxSeparate.tarifIncomeTaxWithoutKFB / denom : 0.5;
  const spouseShare = 1 - userShare;
  const userAssessed = joint.assessedIncomeTax * userShare;
  const spouseAssessed = joint.assessedIncomeTax * spouseShare;
  const userSoli = joint.soli * userShare;
  const spouseSoli = joint.soli * spouseShare;
  const userZuschlagsteuerBase = joint.zuschlagsteuerBaseIncomeTaxJoint * userShare;
  const spouseZuschlagsteuerBase = joint.zuschlagsteuerBaseIncomeTaxJoint * spouseShare;
  // Anzeige-Aufteilung: gemeinsames Ergebnis wird je zur Hälfte den Ehegatten zugeordnet.
  const halfKirchensteuer = joint.kirchensteuer / 2;
  const userKist = stammUser.churchTax ? halfKirchensteuer : 0;
  const spouseKist = stammUser.churchTax ? halfKirchensteuer : 0;
  return {
    userTax: {
      ...userTaxSeparate,
      assessedIncomeTax: userAssessed,
      zuschlagsteuerBaseIncomeTax: userZuschlagsteuerBase,
      soli: userSoli,
      kirchensteuer: userKist
    },
    spouseTax: {
      ...spouseTaxSeparate,
      assessedIncomeTax: spouseAssessed,
      zuschlagsteuerBaseIncomeTax: spouseZuschlagsteuerBase,
      soli: spouseSoli,
      kirchensteuer: spouseKist
    }
  };
}

// ---------- 单年两场景两人聚合 ----------

/** Eingaben für `computeYear` als Options-Objekt（hält die Parameteranzahl niedrig）。 */
export interface ComputeYearInput {
  profileUser: PersonProfile;
  profileSpouse: PersonProfile;
  incomeUser: PersonIncomeData;
  incomeSpouse: PersonIncomeData;
  scenarioStayUnemployed: ScenarioOverride;
  scenarioNewJob: ScenarioOverride;
  year: number;
  /** Default 'separate'（§ 26a EStG） */
  veranlagungsart?: Veranlagungsart;
}

export function computeYear(input: ComputeYearInput): YearComputation {
  const { profileUser, profileSpouse, incomeUser, incomeSpouse, scenarioStayUnemployed, scenarioNewJob, year, veranlagungsart = 'separate' } = input;

  // Gemeinsame Kinderzahl（jeder Elternteil bekommt KFB-/Kindergeld-Hälfte bei Einzelveranlagung；
  // bei Zusammenveranlagung wird der volle KFB einmal abgezogen。）
  //
  // VEREINFACHUNG：Die UI bietet im Eingabeformular zwar das Feld
  // `childAllowance`（0 / 0,5 / 1,0 / 1,5 / 2,0 Zähler je Kind）an，mit dem
  // Eltern eine asymmetrische Übertragung des Kinderfreibetrags abbilden
  // könnten（§ 32 Abs. 6 EStG，Übertragung auf den anderen Elternteil）。
  // Diese Anwendung berücksichtigt das **bewusst nicht**：Bei Einzelveranlagung
  // bekommt jeder Elternteil immer die halbe KFB-/Kindergeld-Quote，bei
  // Zusammenveranlagung den vollen KFB。`childAllowance` ist daher rein
  // informatorisch und fließt NICHT in die Berechnung ein。Hinweis steht im
  // Tooltip von `form.childAllowance` in `i18n/de.ts`。
  const childrenJoint = Math.max(profileUser.childrenUnder25, profileSpouse.childrenUnder25);

  const stayUser = computePersonYear(profileUser, incomeUser, scenarioStayUnemployed, year);
  const staySpouse = computePersonYear(profileSpouse, incomeSpouse, scenarioStayUnemployed, year);
  const newJobUser = computePersonYear(profileUser, incomeUser, scenarioNewJob, year);
  const newJobSpouse = computePersonYear(profileSpouse, incomeSpouse, scenarioNewJob, year);

  // Einzel-PersonTaxResult immer berechnen - dient bei Zusammenveranlagung als Referenz für die Verteilung。
  const stayUserTaxSeparate = computePersonTax(profileUser, stayUser, incomeUser, childrenJoint);
  const staySpouseTaxSeparate = computePersonTax(profileSpouse, staySpouse, incomeSpouse, childrenJoint);
  const newJobUserTaxSeparate = computePersonTax(profileUser, newJobUser, incomeUser, childrenJoint);
  const newJobSpouseTaxSeparate = computePersonTax(profileSpouse, newJobSpouse, incomeSpouse, childrenJoint);

  if (veranlagungsart === 'joint') {
    const stayJoint = computeJointTax(profileUser, profileSpouse, incomeUser, incomeSpouse, stayUser, staySpouse, childrenJoint);
    const newJobJoint = computeJointTax(profileUser, profileSpouse, incomeUser, incomeSpouse, newJobUser, newJobSpouse, childrenJoint);
    const stayDist = distributeJointToPersons(stayUserTaxSeparate, staySpouseTaxSeparate, stayJoint, profileUser);
    const newJobDist = distributeJointToPersons(newJobUserTaxSeparate, newJobSpouseTaxSeparate, newJobJoint, profileUser);
    return {
      year,
      mode: 'joint',
      stayUnemployed: { user: stayUser, spouse: staySpouse, ...stayDist, jointTax: stayJoint },
      newJob: { user: newJobUser, spouse: newJobSpouse, ...newJobDist, jointTax: newJobJoint }
    };
  }

  return {
    year,
    mode: 'separate',
    stayUnemployed: {
      user: stayUser,
      spouse: staySpouse,
      userTax: stayUserTaxSeparate,
      spouseTax: staySpouseTaxSeparate
    },
    newJob: {
      user: newJobUser,
      spouse: newJobSpouse,
      userTax: newJobUserTaxSeparate,
      spouseTax: newJobSpouseTaxSeparate
    }
  };
}
