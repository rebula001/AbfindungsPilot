// 计算引擎使用的类型定义

/** 税务相关的人员主数据（不可变属性） */
export interface PersonProfile {
  /** 人员标识 i18n key（'user' | 'spouse'） */
  personKey: 'user' | 'spouse';
  age: number;
  taxClass: number;
  churchTax: boolean;
  state: string;
  /** 全 KV 费率（allgemeiner Beitragssatz + Zusatzbeitrag），z.B. 0.1678 = 16,78 % - nur GKV-Pfad. */
  healthInsuranceRate: number;
  /**
   * Krankenversicherungs-Variante:
   * - 'gkv'  -> SV-Pfad mit healthInsuranceRate x BBG（Standard，monatliche Beitragsberechnung）
   * - 'pkv'  -> AN zahlt feste Jahresbeiträge（privateAnnualKV/privateAnnualPV）；BBG-Logik entfällt
   * - voluntaryStatutory' wird wie 'gkv' behandelt。
   */
  kvKind?: 'gkv' | 'pkv';
  /** PKV-Beitrag pro Jahr（AN-Anteil；bei PKV de facto = volle Prämie nach AG-Zuschuss） */
  privateAnnualKV?: number;
  /** Private Pflegeversicherung pro Jahr */
  privateAnnualPV?: number;
  pensionInsurance: boolean;
  unemploymentInsurance: boolean;
  /** false nur fuer den technischen Null-Spouse im Single-Modus. */
  activeTaxSubject: boolean;
  hasChildren: boolean;
  childrenUnder25: number;
  /** Anspruch auf Entlastungsbetrag fuer Alleinerziehende (§ 24b EStG). */
  singleParentReliefEligible: boolean;
}

/** 人员的收入与支出基础参数（与场景无关的部分） */
export interface PersonIncomeData {
  personKey: 'user' | 'spouse';
  /** 旧工作每月毛工资（截至失业前） */
  monthlyGrossOldJob: number;
  /**
   * 旧工作的实际年度毛工资：
   * - user：失业年度从 1 月 1 日至失业前一天；
   * - spouse：App 对每个模型年度采用的年度毛工资。
   */
  oldJobGrossAnnual?: number;
  /** 与 oldJobGrossAnnual 对应的 SV-Tage；完整月 30 天，部分月按实际日历天数。 */
  oldJobSvDaysAnnual?: number;
  /** 可选：工资单中的实际年度累计 Arbeitnehmeranteile，仅覆盖旧工作段的估算。 */
  actualOldJobEmployeeContributions?: EmployeeSocialInsuranceContributions;
  /** 失业前最后一个月毛工资；仅在 § 158-Ruhezeit 的 Abfindungs-Zuordnung 中使用。 */
  lastMonthlyGrossBeforeUnemployment: number;
  /** Arbeitgeberseitige ordentliche Kündigungsfrist eingehalten；true => kein Abfindungs-Lohnersatz in der GKV-Basis. */
  ordinaryEmployerNoticePeriodObserved: boolean;
  /** Weitere laufende beitragspflichtige Einnahmen für freiwillige GKV/PV pro Monat. */
  otherContributoryHealthInsuranceIncomeMonthly: number;
  /** Ob eine beitragsfreie Familienversicherung über einen gesetzlich versicherten Ehepartner grundsätzlich möglich ist. */
  potentialFamilyInsurance: boolean;
  /** 是否经历失业 */
  unemployed: boolean;
  /** 失业开始日期（含此日）- 旧工作在此日结束 */
  unemploymentDate: Date | null;
  /**
   * BA-Bescheid 中的首个 ALG-I 给付日。Sperrzeit/Ruhezeit 已由 BA 体现在该日期中。
   * Wenn null -> fallback auf unemploymentDate。Während [unemploymentDate, algStartDate)
   * besteht keine Beschäftigung und KEIN ALG-Anspruch（Cash-Loch）。
   */
  algStartDate?: Date | null;
  /** § 158 SGB III Ruhezeit laut BA-Bescheid；首尾日期均计入。 */
  benefitSuspensionStartDate?: Date | null;
  benefitSuspensionEndDate?: Date | null;
  /** ALG I 日额（Leistungssatz / Tag）；完整日历月的月额 = 日额 × 30。 */
  dailyUnemploymentBenefit: number;
  /** ALG I 剩余领取天数（§§ 147, 148, 339 SGB III；法定月按 30 天折算）。 */
  unemploymentBenefitDurationDays: number;
  /** Abfindung 总额（一次性） */
  severance: number;
  /** 年度租金收入（V&V，vereinfacht netto） */
  rentalIncome: number;
  /** Weitere bereits steuerlich ermittelte Einkünfte / Verluste pro Jahr（vereinfachter Netto- und Cashflow-Wert） */
  otherIncome?: number;
  /** 年度捐款（教会等） */
  annualDonation: number;
  /** Monatliches Kindergeld pro Kind（Default Const 2026: 259 €）。Erlaubt Override aus User-Eingabe。 */
  childBenefitMonthlyPerChild?: number;
}

/**
 * 场景覆盖参数：仅作用于“用户”（user）。
 * Ehepartner 在两场景下相同，使用其 PersonIncomeData 即可。
 */
export interface ScenarioOverride {
  /** 用户新工作起始日期；null = 永不开始（躺平） */
  newJobStartDate: Date | null;
  /** 用户新工作每月毛工资 */
  monthlyGrossNewJob: number;
  /**
   * 用户 Abfindung 实际支付日期（决定 Fünftelregelung 落入哪个税年）。
   *
   * NUR USER：das Modell sieht keine Abfindung für den Ehepartner vor
   * (`PersonIncomeData.severance` = 0 für spouse)，Engine ignoriert das
   * Feld in `calcPersonIncome()` wenn `personKey === 'spouse'`.
   * Das Feld lebt aus historischen Gründen auf der gemeinsamen Scenario-
   * Struktur und wird bewusst NICHT entfernt，um die Schnittstelle zwischen
   * Adapter，Engine und UI stabil zu halten。
   */
  severancePaymentDate: Date;
}

/** 单年单人单场景的收入构成（毛额，未扣 Werbungskosten） */
export interface IncomeBreakdown {
  /** 旧工作工资（Lohn alte Arbeit）- 计入 Bruttolohn / zvE */
  oldJobWage: number;
  /** 新工作工资（Lohn neue Arbeit）- 计入 Bruttolohn / zvE */
  newJobWage: number;
  /** Arbeitslosengeld I - 不计入 zvE，仅 Progressionsvorbehalt § 32b EStG */
  unemploymentBenefit: number;
  /** Mieteinnahmen - Einkünfte aus V&V */
  rentalIncome: number;
  /** Abfindung - getrennt nach § 34 EStG（Fünftelregelung） */
  severance: number;
  /** SV-Bemessungssegmente：每段含实际毛额和该段适用的分项 BBG。 */
  svSegments: SvSegment[];
  /** ALG-I 结束后继续失业且 Abfindung 仍阻断 Familienversicherung 时，自付 GKV/PV 的估算段。 */
  selfPaidHealthInsuranceSegments: SelfPaidHealthInsuranceSegment[];
}

/** SV-Beitragssegment：完整月可合并；部分月单独保存实际毛额和按 SV-Tage 折算的 BBG。 */
export interface SvSegment {
  kind: 'oldJob' | 'newJob';
  gross: number;
  kvPvAssessmentLimit: number;
  rvAlvAssessmentLimit: number;
  /** 完整月数，仅用于解释；部分月为 0。 */
  fullMonths: number;
  /** 部分月实际 SV-Tage；完整月合并段为 fullMonths × 30。 */
  svDays: number;
  /** 仅旧工作可用：实际年度累计 Arbeitnehmeranteile，优先于费率估算。 */
  actualEmployeeContributions?: EmployeeSocialInsuranceContributions;
}

/** 工资单 / Lohnsteuerbescheinigung 中的累计 Arbeitnehmeranteile。 */
export interface EmployeeSocialInsuranceContributions {
  kv: number;
  pv: number;
  rv: number;
  alv: number;
}

/** Freiwillige GKV/PV-Selbstzahlung in einer Zeit ohne BA-Pflichtversicherung. */
export interface SelfPaidHealthInsuranceSegment {
  kind: 'uninsuredUnemployed';
  phase: 'ruhezeit' | 'postAlg';
  /** Laufende Einnahmen plus ggf. Abfindungs-Lohnersatz vor Mindestbasis und BBG. */
  monthlyIncomeBeforeLimits: number;
  /** Beitragspflichtige Monatsbasis nach Mindestbemessung und KV/PV-BBG-Kappung. */
  monthlyAssessment: number;
  /** Beitragstage nach § 223 SGB V；voller Monat = 30 Tage, Teilmonat = Kalendertage. */
  contributionDays: number;
}

/** 单年单人单场景的 SV-AN-Anteile */
export interface SvBreakdown {
  kv: number;
  pv: number;
  rv: number;
  alv: number;
  kvEmployment: number;
  pvEmployment: number;
  rvEmployment: number;
  alvEmployment: number;
  kvSelfPaidUnemployed: number;
  pvSelfPaidUnemployed: number;
  selfPaidHealthInsuranceDays: number;
}

/** 单年单人单场景的完整中间结果（直到 zvE） */
export interface PersonYearResult {
  income: IncomeBreakdown;
  grossWages: number; // = oldJobWage + newJobWage
  incomeRelatedExpenses: number;
  employmentIncome: number; // = grossWages - incomeRelatedExpenses
  /** Nicht durch Arbeitslohn verbrauchter Arbeitnehmer-Pauschbetrag (§ 9a EStG). */
  unusedArbeitnehmerPauschbetrag: number;
  /** Teil des ungenutzten Pauschbetrags, der ALG I fuer § 32b mindert. */
  unemploymentBenefitPauschbetragDeduction: number;
  /** ALG I nach Abzug des nicht verbrauchten Arbeitnehmer-Pauschbetrags (§ 32b Abs. 2 EStG). */
  unemploymentBenefitForProgression: number;
  rentalIncomeNet: number; // = rentalIncome
  /** Weitere bereits steuerlich ermittelte Einkünfte / Verluste; zugleich als vereinfachter Cashflow verwendet. */
  otherIncomeNet: number;
  /** Entlastungsbetrag fuer Alleinerziehende (§ 24b EStG), falls in der Eingabe bestaetigt. */
  singleParentRelief: number;
  totalIncome: number; // = employmentIncome + rentalIncomeNet + otherIncome - singleParentRelief
  sv: SvBreakdown;
  pensionExpenseDeduction: number; // abzugsfähige Vorsorgeaufwendungen § 10 EStG
  /** Allgemeine Sonderausgaben: max(Spendenabzug, Sonderausgaben-Pauschbetrag § 10c EStG). */
  generalSpecialExpensesDeduction: number;
  /** Angewendeter Sonderausgaben-Pauschbetrag nach § 10c EStG (36 € pro aktivem Steuerpflichtigen). */
  sonderausgabenPauschbetrag: number;
  donationDeduction: number;
  specialExpenses: number; // = pensionExpenseDeduction + generalSpecialExpensesDeduction
  zvEwithoutKFB: number; // = totalIncome - specialExpenses
}

/** Vereinfachte wirtschaftliche Jahreswerte für Netto-Ansichten und Diagramm. */
export interface PersonCashflowBreakdown {
  brutto: number;
  abfindung: number;
  alg: number;
  vuv: number;
  other: number;
  kindergeld: number;
  sv: number;
  steuer: number;
  spenden: number;
  netto: number;
}

/** 单人单年单场景的 ESt-Ergebnis（Einzelveranlagung § 26a EStG） */
export interface PersonTaxResult {
  /** zvE ohne KFB-Abzug（= PersonYearResult.zvEwithoutKFB） */
  zvEwithoutKFB: number;
  /** zvE mit KFB-Abzug = zvEwithoutKFB - kfbHalf */
  zvEwithKFB: number;
  /** KFB-Hälfte für diese Person（4.878 € × Kinderzahl） */
  kfbHalf: number;
  /** Abfindung dieser Person（für § 34 Fünftelregelung） */
  severance: number;
  /** ALG I dieser Person（für § 32b Progressionsvorbehalt） */
  unemploymentBenefit: number;
  /** Abzug ungenutzter Arbeitnehmer-Pauschbetrag vom ALG I fuer § 32b. */
  unemploymentBenefitPauschbetragDeduction: number;
  /** ALG I nach Pauschbetragsabzug fuer § 32b Progressionsvorbehalt. */
  unemploymentBenefitForProgression: number;
  /** Tarifliche ESt nach §§ 32a/32b/34 - ohne KFB-Abzug，Grundtarif */
  tarifIncomeTaxWithoutKFB: number;
  /** Tarifliche ESt nach §§ 32a/32b/34 - mit KFB-Abzug，Grundtarif */
  tarifIncomeTaxWithKFB: number;
  /** Anteiliges Kindergeld（Hälfte: 129,50 € × 12 × Kinderzahl） */
  childBenefitShare: number;
  /** Steuerersparnis durch KFB = tarifIncomeTaxWithoutKFB - tarifIncomeTaxWithKFB */
  kfbSavings: number;
  /** true -> KFB-Abzug günstiger als Kindergeld-Anteil（Günstigerprüfung § 31 EStG，per Person） */
  kfbPreferred: boolean;
  /** Festzusetzende ESt（Günstigerprüfung-Ergebnis inkl. ggf. Hinzurechnung Kindergeld-Anteil） */
  assessedIncomeTax: number;
  /** Bemessungsgrundlage fuer Zuschlagsteuern nach § 51a EStG（ESt mit KFB, ohne Kindergeld-Hinzurechnung） */
  zuschlagsteuerBaseIncomeTax: number;
  /** Solidaritätszuschlag（§§ 1 ff. SolzG）basierend auf §-51a-Bemessungsgrundlage，Einzelveranlagung */
  soli: number;
  /** Kirchensteuer（8 % BY/BW，sonst 9 % der §-51a-Bemessungsgrundlage；0 wenn nicht kirchensteuerpflichtig） */
  kirchensteuer: number;
}

/** Veranlagungsart：'separate' = getrennte Veranlagung（§ 26a EStG），'joint' = Zusammenveranlagung（§ 26b EStG）。 */
export type Veranlagungsart = 'separate' | 'joint';

/**
 * Ergebnis der Zusammenveranlagung（§ 26b EStG）：ein gemeinsames zvE，Splittingtarif（§ 32a Abs. 5），
 * voller KFB pro Kind，voller Kindergeld-Betrag，gemeinsamer Soli mit verdoppelter Freigrenze。
 */
export interface JointTaxResult {
  /** Gemeinsames zvE ohne KFB-Abzug = userZvE + spouseZvE */
  zvEjointWithoutKFB: number;
  /** Gemeinsames zvE mit vollem KFB-Abzug */
  zvEjointWithKFB: number;
  /** Voller KFB für beide Eltern（childrenJoint × 9.756 €） */
  kfbFull: number;
  /** Summierte Abfindung beider Ehegatten（§ 34 Abs. 1 auf gemeinsamer Basis） */
  severanceJoint: number;
  /** Summiertes ALG I beider Ehegatten（§ 32b Progressionsvorbehalt auf gemeinsamer Basis） */
  unemploymentBenefitJoint: number;
  /** Summierter Pauschbetragsabzug vom ALG I fuer § 32b. */
  unemploymentBenefitPauschbetragDeductionJoint: number;
  /** Summiertes ALG I nach Pauschbetragsabzug fuer § 32b. */
  unemploymentBenefitJointForProgression: number;
  /** Tarifliche ESt nach §§ 32a Abs. 5 / 32b / 34 - ohne KFB-Abzug, Splittingtarif */
  tarifIncomeTaxWithoutKFB: number;
  /** Tarifliche ESt nach §§ 32a Abs. 5 / 32b / 34 - mit vollem KFB-Abzug, Splittingtarif */
  tarifIncomeTaxWithKFB: number;
  /** Volles Kindergeld（childrenJoint × 259 € × 12），für Günstigerprüfung */
  childBenefitFull: number;
  /** KFB-Steuerersparnis = tarifIncomeTaxWithoutKFB - tarifIncomeTaxWithKFB */
  kfbSavings: number;
  /** true -> KFB-Abzug günstiger als Kindergeld（§ 31 EStG, gemeinsame Prüfung） */
  kfbPreferred: boolean;
  /** Festzusetzende ESt（gemeinsam，ggf. inkl. Hinzurechnung Kindergeld bei KFB-Wahl） */
  assessedIncomeTax: number;
  /** Gemeinsame Bemessungsgrundlage fuer Zuschlagsteuern nach § 51a EStG（ESt mit KFB, ohne Kindergeld-Hinzurechnung） */
  zuschlagsteuerBaseIncomeTaxJoint: number;
  /** Solidaritätszuschlag bei Zusammenveranlagung（Freigrenze 40.700 €，Milderungszone bis ca. 75.678 €） */
  soli: number;
  /** Kirchensteuer gemeinsam（App-Annahme: beide Ehegatten gleicher Kirchensteuerstatus） */
  kirchensteuer: number;
}

/** 一年内两场景 × 两人的完整结果 */
export interface YearComputation {
  year: number;
  /** Veranlagungsart, mit der dieser Jahresblock berechnet wurde */
  mode: Veranlagungsart;
  stayUnemployed: {
    user: PersonYearResult;
    spouse: PersonYearResult;
    /**
     * Bei Einzelveranlagung: tatsächliche persönliche ESt（Grundtarif）。
     * Bei Zusammenveranlagung: anteilige Aufteilung des gemeinsamen Festzus.-ESt + Soli
     * proportional zur jeweiligen Einzel-Tarif-ESt，damit familien-Netto-Aggregationen korrekt bleiben。
     * Die KFB-/Kindergeld-/Günstigerprüfungs-Felder geben in Zusammen-Mode die Einzelveranlagungs-Werte wieder
     * （informativ）；die rechtlich verbindlichen gemeinsamen Werte stehen in `jointTax`。
     */
    userTax: PersonTaxResult;
    spouseTax: PersonTaxResult;
    /** Nur bei Zusammenveranlagung gesetzt: gemeinsame ESt + Soli，KFB voll，Splittingtarif。 */
    jointTax?: JointTaxResult;
  };
  newJob: {
    user: PersonYearResult;
    spouse: PersonYearResult;
    userTax: PersonTaxResult;
    spouseTax: PersonTaxResult;
    jointTax?: JointTaxResult;
  };
}
