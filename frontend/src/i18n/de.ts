// 德语文案集合：所有用户可见文本统一从这里导出，避免在组件中硬编码德语字符串
export default {
  app: {
    name: 'Abfindungspilot',
    logoAlt: 'Abfindungspilot Logo'
  },
  nav: {
    // 顶部工具栏按钮文案
    input: 'Eingabe',
    calculation: 'Berechnung',
    chart: 'Diagramm',
    menuLabel: 'Hauptmenü: Eingabe, Berechnung, Diagramm'
  },
  layout: {
    // 三栏布局中折叠/切换按钮的提示与 ARIA 文本
    showInputPanel: 'Eingabe einblenden',
    hideInputPanel: 'Eingabe ausblenden',
    showCalculationPanel: 'Berechnung anzeigen',
    showChartPanel: 'Diagramm anzeigen'
  },
  emptyState: {
    title: 'Noch keine Eingaben gespeichert',
    intro: 'Um Ihre persönliche Berechnung zu sehen, gehen Sie wie folgt vor:',
    step1: 'Öffnen Sie das Eingabemodul auf der linken Seite.',
    step2: 'Geben Sie Ihre persönlichen und finanziellen Daten ein.',
    step3: 'Klicken Sie auf „Daten speichern" — Berechnung und Diagramm erscheinen sofort.',
    disclaimerTitle: 'Wichtiger rechtlicher Hinweis',
    disclaimerBody:
      'Diese Anwendung wird <strong>kostenlos</strong> zur Verfügung gestellt und dient ausschließlich der <strong>unverbindlichen Orientierung</strong>. Alle Berechnungen sind vereinfachte Schätzungen auf Basis des deutschen Steuerrechts {taxYear} und ersetzen <strong>keine steuerliche, rechtliche oder finanzielle Beratung</strong>. Es wird <strong>keinerlei Haftung</strong> für Richtigkeit, Vollständigkeit oder Aktualität der Ergebnisse übernommen — insbesondere nicht für finanzielle Nachteile, die aus deren Nutzung entstehen. Für verbindliche Aussagen wenden Sie sich bitte an einen <strong>Steuerberater</strong> oder Ihr Finanzamt.<br><br><strong>Datenschutz:</strong> Ihre Eingaben bleiben ausschließlich lokal in Ihrem Browser-Cache (3 Stunden) und werden zu keinem Zeitpunkt an einen Server übertragen.'
  },
  workspace: {
    // Eingabe-View 内的快速跳转按钮 / Accordion 标题
    sections: {
      basic: 'Stammdaten',
      income: 'Einnahmen & Ausgaben'
    }
  },
  form: {
    // 通用
    yes: 'ja',
    no: 'nein',
    submit: 'Daten speichern',
    reset: 'Zurücksetzen',
    requiredField: 'Pflichtfeld',
    savedToastSummary: 'Daten gespeichert',
    savedToastDetail:
      'Ihre Eingaben wurden lokal im Browser-Cache gespeichert und werden für die Berechnung verwendet. Es werden keine personenbezogenen Daten an einen Server übertragen. Die Daten bleiben für 3 Stunden im Cache.',
    resetToastSummary: 'Cache gelöscht',
    resetToastDetail: 'Der lokale Cache wurde geleert und alle Felder auf die Standardwerte zurückgesetzt.',
    // Stammdaten
    familyType: 'Familienstand',
    familyTypeSingle: 'Single',
    familyTypeFamily: 'Familie',
    spouseSection: 'Ehepartner',
    taxClassOwn: 'Ihre Steuerklasse',
    taxClassFactor: 'Faktor auf der LohnSt.-Karte',
    taxClassFactorAriaLabel: 'Hinweis zum Faktor (Klasse IV mit Faktor)',
    taxClassFactorTooltip:
      '<p>Der <strong>Faktor</strong> bei Steuerklasse <strong>IV mit Faktor</strong> verteilt die monatliche <strong>Lohnsteuer-Vorauszahlung</strong> beider Ehegatten gerechter über das Jahr.</p><p><strong>Hinweis:</strong> Diese Anwendung berechnet die <strong>Jahres-Einkommensteuer</strong> (Veranlagung), nicht die monatliche Lohnsteuer. Der Faktor wirkt sich daher auf das Endergebnis <strong>nicht</strong> aus — er ist hier nur informatorisch und wird der Engine nicht übergeben.</p>',
    taxClassInfoAriaLabel: 'Hinweis zur Lohnsteuerklasse',
    churchTax: 'Zahlen Sie Kirchensteuer',
    churchTaxInfoAriaLabel: 'Hinweis zur Kirchensteuer',
    federalState: 'Ihr Bundesland',
    federalStatePlaceholder: 'Bundesland auswählen',
    healthInsurance: 'Krankenversicherung',
    healthInsuranceInfoAriaLabel: 'Hinweis zur Krankenversicherung',
    healthInsuranceRate: 'Krankenversicherungssatz',
    healthInsuranceRateInfoAriaLabel: 'Hinweis zum Krankenversicherungssatz',
    baseHealthInsuranceRate: 'Allgemeiner Beitragssatz',
    privateHealthInsuranceAnnual: 'Private KV-Beiträge / Jahr',
    privateCareInsuranceAnnual: 'Private PV-Beiträge / Jahr',
    privateInsuranceDeductibleAriaLabel: 'Hinweis zur abziehbaren Höhe',
    hasChildren: 'Haben Sie Kinder?',
    careInsuranceInfoAriaLabel: 'Hinweis zur Pflegeversicherung',
    childrenUnder25: 'Anzahl Kinder unter 25',
    singleParentRelief: 'Sind Sie alleinerziehend?',
    singleParentReliefAriaLabel: 'Hinweis zum Entlastungsbetrag fuer Alleinerziehende',
    childAllowance: 'Kinderfreibetrag',
    childAllowanceInfoAriaLabel: 'Hinweis zum Kinderfreibetrag',
    childBenefitMonthlyPerChild: 'Kindergeld pro Kind / Monat',
    childBenefitInfoAriaLabel: 'Hinweis zum Kindergeld',
    age: 'Ihr Alter',
    pensionInsurance: 'Rentenversicherung',
    pensionInsuranceInfoAriaLabel: 'Hinweis zur Rentenversicherung',
    unemploymentInsurance: 'Arbeitslosenversicherung',
    unemploymentInsuranceInfoAriaLabel: 'Hinweis zur Arbeitslosenversicherung',
    // Einkommen & Abfindung
    hasNewJob: 'Neue Arbeit bereits gefunden',
    hasNewJobAriaLabel: 'Hinweis zur Option „Neue Arbeit bereits gefunden"',
    hasNewJobTooltip:
      '<p><strong>aktiviert</strong>: Beginn und Monatsbrutto der neuen Arbeit gelten als <strong>fest</strong>. Berechnung und Diagramm verwenden ausschließlich diese beiden Werte (eine einzige Linie statt Sweep). Slider in der Berechnungsansicht werden gesperrt.</p><p><strong>deaktiviert</strong>: noch keine konkrete Stelle. Es wird über die <strong>Gehalts-Bandbreite</strong> (Min / Max / Schrittweite) und 17 Monate ab Arbeitslosigkeit gefächert; das Diagramm zeigt eine Kurve pro Gehaltsstufe, und die Berechnungsansicht erlaubt das Durchprobieren beliebiger Kombinationen.</p>',
    salaryRangeSection: 'Gehalts-Bandbreite (Sweep für Diagramm)',
    salaryRangeSectionAriaLabel: 'Hinweis zur Gehalts-Bandbreite',
    salaryRangeSectionTooltip:
      '<p>Diese drei Werte (<strong>Min</strong>, <strong>Max</strong>, <strong>Schrittweite</strong>) erzeugen eine Reihe möglicher <strong>Monatsbrutto-Werte</strong> für eine neue Arbeit — z. B. 5.000 €, 5.500 €, …, 8.000 €.</p><ul><li><strong>Verwendung:</strong> Jeder Wert wird im <strong>Diagramm</strong> als eigene farbige Kurve gezeichnet und in der <strong>Berechnungsansicht</strong> als auswählbare Stufe angeboten.</li><li><strong>Teilmonat:</strong> Beginnt die Arbeit nicht am Monatsersten, wird der erste Lohn nach Kalendertagen geschätzt. Die tatsächliche Arbeitgeberabrechnung kann vertraglich oder tariflich abweichen.</li><li><strong>Regel:</strong> Es werden höchstens <strong>7 Stufen</strong> erzeugt. Die Schrittweite wird automatisch nach oben angepasst, falls (Max − Min) / Schrittweite > 6 ergeben würde.</li><li><strong>Warum:</strong> Mehr als 7 Kurven sind in einem Liniendiagramm visuell kaum noch unterscheidbar; außerdem ist die Farbpalette auf 7 gut unterscheidbare Regenbogentöne (Rot · Orange · Gelb · Grün · Cyan · Blau · Violett) ausgelegt.</li></ul><p>Tipp: Für eine feinere Auflösung verkleinern Sie die Bandbreite (Max − Min); für eine breitere Übersicht vergrößern Sie die Schrittweite.</p>',
    expectedMonthlySalaryMin: 'Min. Monatsgehalt',
    expectedMonthlySalaryMax: 'Max. Monatsgehalt',
    expectedMonthlySalaryStep: 'Schrittweite',
    newJobStartDate: 'Beginn neue Arbeit',
    newJobMonthlySalary: 'Monatsbrutto neue Arbeit',
    newJobMonthlySalaryAriaLabel: 'Hinweis zum Monatsbrutto und zur Teilmonatsberechnung',
    newJobMonthlySalaryTooltip:
      '<p>Geben Sie das vereinbarte <strong>Brutto für einen vollständigen Monat</strong> ein.</p><p>Beginnt die neue Arbeit im Laufe eines Monats, schätzt die App den Teilmonatslohn nach Kalendertagen: <strong>Monatsbrutto × Entgelttage ÷ Kalendertage des Monats</strong>. Beispiel: 6.000 € bei Beginn am 22.06. → 6.000 € × 9 ÷ 30 = 1.800 €.</p><p><strong>Wichtig:</strong> Für private Arbeitsverhältnisse gibt es keine einheitliche Teilmonatsformel für alle Arbeitgeber. Arbeitsvertrag, Tarifvertrag oder betriebliche Abrechnung können insbesondere eine Berechnung nach Arbeitstagen vorsehen; die tatsächliche Abrechnung kann daher abweichen.</p><p>Für die Sozialversicherung werden Teilmonate separat nach tatsächlichen SV-Tagen behandelt; die jeweilige BBG wird mit Jahres-BBG × SV-Tage ÷ 360 anteilig begrenzt.</p>',
    oldEmploymentSection: 'Altes Arbeitsverhältnis & Abfindung',
    unemploymentSection: 'Arbeitslosengeld',
    unemploymentHealthInsuranceSection: 'Kranken- & Pflegeversicherung',
    unemploymentHealthInsuranceSectionAriaLabel: 'Hinweis zur Kranken- und Pflegeversicherung während der Arbeitslosigkeit',
    unemploymentHealthInsuranceSectionTooltip:
      '<p><strong>Prüfen Sie Ihren Versicherungsschutz in jeder Übergangsphase.</strong> Entscheidend ist nicht nur, ob ALG I ausgezahlt wird, sondern aus welchem rechtlichen Grund eine Zahlung beginnt, ruht oder endet.</p><ol><li><strong>ALG I wird bezogen:</strong> Im GKV-Regelfall trägt die Bundesagentur für Arbeit KV/PV.</li><li><strong>Nur Sperrzeit (§ 159 SGB III):</strong> Sie führt grundsätzlich nicht automatisch zur Selbstzahlung. Bei gleichzeitiger §-158-Ruhezeit gilt jedoch die Ruhezeit.</li><li><strong>Ruhezeit (§ 158 SGB III):</strong> Ohne Familienversicherung, andere Pflichtversicherung oder Beitragsübernahme müssen Sie Ihre Krankenkasse sofort kontaktieren und gegebenenfalls selbst zahlen.</li><li><strong>ALG-I-Anspruch beendet oder Leistung abgelehnt/unterbrochen:</strong> Ohne neue Arbeit, Familienversicherung, Jobcenter-Leistung oder andere Absicherung kann freiwillige GKV/PV mit Selbstzahlung nötig sein.</li><li><strong>Familienversicherung:</strong> Nicht selbst voraussetzen. Laufende Einnahmen und eine Abfindung können sie zeitweise ausschließen; schriftliche Entscheidung der Krankenkasse einholen.</li><li><strong>PKV:</strong> Vertrag und Beitrag laufen grundsätzlich weiter; Zuschüsse der BA folgen besonderen Regeln und werden in dieser GKV-Schätzung nicht berechnet.</li></ol><p><strong>Berechnungsmodell:</strong> Die Monatswerte verwenden die Beitragstabelle der <strong>BKK firmus 2026</strong>: ermäßigter KV-Satz 14,0 % + Zusatzbeitrag 2,18 %, gesetzliche PV-Sätze, Mindestbemessungsgrundlage {minimumVoluntaryKvAssessmentMonthly} und KV/PV-BBG {bbgKvPvMonthly}. Während einer §-158-Ruhezeit wird bei nicht eingehaltener ordentlicher Kündigungsfrist der Lohnersatzanteil der Abfindung über das letzte Monatsbrutto berücksichtigt. Nach ALG-I-Ende wird dieses alte Brutto nicht erneut angesetzt; dann zählen nur aktuelle beitragspflichtige Einnahmen, mindestens die gesetzliche Mindestbasis.</p><p>Die App entscheidet nicht verbindlich über Versicherungsstatus, Familienversicherung oder den endgültigen Kassenbeitrag. Lassen Sie Zeitraum und Betrag schriftlich von Ihrer Krankenkasse bestätigen. Für spätere Modelljahre bleiben die 2026-Werte vorläufig bestehen, bis offizielle Folgewerte eingebaut sind.</p><p><strong>ALV:</strong> Gewöhnliche Arbeitslosigkeit erzeugt keinen eigenen ALV-Beitrag; freiwillige Arbeitslosenversicherung wird nicht berechnet.</p><p><a href="https://www.bkk-firmus.de/fileadmin/user_upload/mitglied/Beitragstabelle_2026_freiwillig_Versicherte.pdf" target="_blank" rel="noopener noreferrer">BKK firmus – Beitragstabelle 2026 für freiwillig Versicherte</a></p><p><a href="https://www.arbeitsagentur.de/datei/merkblatt-fuer-arbeitslose_ba036520.pdf" target="_blank" rel="noopener noreferrer">Bundesagentur für Arbeit – Merkblatt für Arbeitslose</a></p>',
    abfindungGross: 'Abfindung (brutto)',
    unemploymentDate: 'Beginn Arbeitslosigkeit',
    possibleSeverancePaymentDates: 'Mögliche Auszahlungstermine der Abfindung',
    possibleSeverancePaymentDatesAriaLabel: 'Hinweis zu den möglichen Auszahlungsterminen',
    possibleSeverancePaymentDatesTooltip:
      '<p>Aus dem <strong>Beginn der Arbeitslosigkeit</strong> abgeleitet – die App vergleicht die Steuerlast für beide Termine:</p><ul><li><strong>Auszahlung im selben Jahr</strong> (15. des Monats der Arbeitslosigkeit): Abfindung trifft auf das laufende Jahresgehalt → höhere Progression.</li><li><strong>Auszahlung im Folgejahr</strong> (15. Januar): zvE im Folgejahr meist niedrig → <strong>Fünftelregelung (§ 34 EStG)</strong> wirkt stärker.</li></ul>',
    oldEmployerIncomeCurrentYear: 'Bruttolohn gesamt (alter Job)',
    oldEmployerIncomeCurrentYearAriaLabel: 'Hinweis zum Bruttolohn alter Arbeitgeber',
    oldEmployerIncomeCurrentYearTooltip:
      '<p>Summe des <strong>Bruttoarbeitslohns</strong> beim alten Arbeitgeber im Jahr der Arbeitslosigkeit – vom <strong>1. Januar bis zum Tag vor Beginn der Arbeitslosigkeit</strong>.</p><p>Beispiel: Beginn Arbeitslosigkeit am {exampleUnemploymentDateDe} → Eintrag = Bruttolohn {exampleOldJobStartDe}–{exampleOldJobEndDe} (inkl. Urlaubs-/Weihnachtsgeld, ohne Abfindung).</p><p>Ohne die Option „Tatsächliche Sozialversicherungsbeiträge verwenden“ schätzt die App die Arbeitnehmerbeiträge aus dieser Summe und den tatsächlichen SV-Tagen. Vollständige Monate zählen mit 30 Tagen, ein letzter Teilmonat mit den tatsächlichen Kalendertagen.</p>',
    useActualSocialInsurance: 'Tatsächliche SV-Beiträge',
    actualSocialInsuranceAriaLabel: 'Hinweis zur Eingabe tatsächlicher Arbeitnehmeranteile',
    actualSocialInsuranceTooltip:
      '<p><strong>Wichtig:</strong> Geben Sie bei jeder Versicherungsart den <strong>gesamten Arbeitnehmeranteil</strong> ein – für die alte Arbeit vom 1. Januar bis zum Tag vor Beginn der Arbeitslosigkeit, beim Ehepartner für das in der App berechnete ganze Jahr. Es handelt sich nicht um den Beitrag eines einzelnen Monats.</p><p><strong>Deaktiviert:</strong> Die App schätzt KV, PV, RV und ALV anhand des Bruttolohns, der gesetzlichen Arbeitnehmer-Sätze und der zeitanteiligen BBG. Bei Arbeitslosigkeit ab 08.08. werden beispielsweise 7 × 30 + 7 = 217 SV-Tage berücksichtigt. Einmalzahlungen, schwankender Lohn oder Sonderfälle können trotzdem zu Abweichungen führen.</p><p><strong>Aktiviert:</strong> Übernehmen Sie die <strong>Jahressummen / kumulierten Arbeitnehmeranteile</strong> aus der letzten Entgeltabrechnung oder Lohnsteuerbescheinigung. Verwenden Sie nicht nur den Betrag des letzten Monats und nicht den Arbeitgeberanteil. Diese vier Werte ersetzen ausschließlich die Schätzung der Sozialversicherung aus der alten bzw. fortlaufenden Arbeit; der Bruttolohn bleibt für Einkommensteuer und Cashflow unverändert.</p><p>Bei privater Krankenversicherung wird diese Option nicht angeboten; dafür gelten die separaten Jahresangaben für private Kranken- und Pflegeversicherung.</p>',
    healthInsuranceEmployeeAnnual: 'KV-AN',
    careInsuranceEmployeeAnnual: 'PV-AN',
    pensionInsuranceEmployeeAnnual: 'RV-AN',
    unemploymentInsuranceEmployeeAnnual: 'ALV-AN',
    lastMonthlyGrossBeforeUnemployment: 'Letztes Monatsbrutto vor Arbeitslosigkeit',
    lastMonthlyGrossBeforeUnemploymentAriaLabel: 'Hinweis zum letzten Monatsbrutto vor Arbeitslosigkeit',
    lastMonthlyGrossBeforeUnemploymentTooltip:
      '<p>Dieses Monatsbrutto wird <strong>nur</strong> für den Lohnersatzanteil einer Abfindung während einer eingegebenen §-158-Ruhezeit verwendet, wenn die ordentliche Arbeitgeber-Kündigungsfrist nicht eingehalten wurde.</p><p>Nach Ende des ALG-I-Bezugs wird das alte Monatsbrutto nicht erneut als Beitragsbasis angesetzt. Dort zählen aktuelle beitragspflichtige Einnahmen und mindestens die gesetzliche Mindestbemessungsgrundlage.</p><p>Wenn hier 0 € steht, nutzt die Berechnung ersatzweise den durchschnittlichen Monatsbrutto aus dem alten Job. Beispiel: Beginn Arbeitslosigkeit am {exampleUnemploymentDateDe} → Bruttolohn Jan.–Jul. geteilt durch {exampleWorkedMonths}.</p>',
    ordinaryEmployerNoticePeriodObserved: 'Kündigungsfrist eingehalten',
    ordinaryEmployerNoticePeriodObservedAriaLabel: 'Hinweis zur ordentlichen Kündigungsfrist',
    ordinaryEmployerNoticePeriodObservedTooltip:
      '<p><strong>Aktiviert:</strong> Die ordentliche Kündigungsfrist des Arbeitgebers wurde eingehalten. Die Abfindung wird nicht als Lohnersatz in die freiwillige GKV/PV-Beitragsbasis einbezogen.</p><p><strong>Deaktiviert:</strong> Bei einer von der BA festgestellten §-158-Ruhezeit kann der Lohnersatzanteil der Abfindung während dieses Zeitraums beitragspflichtig sein. Maßgeblich bleibt der Bescheid Ihrer Krankenkasse.</p>',
    otherContributoryHealthInsuranceIncomeMonthly: 'Weitere beitragspflichtige Einnahmen / Monat',
    otherContributoryHealthInsuranceIncomeMonthlyAriaLabel: 'Hinweis zu weiteren beitragspflichtigen Einnahmen',
    otherContributoryHealthInsuranceIncomeMonthlyTooltip:
      '<p>Tragen Sie hier nur weitere <strong>laufende Einnahmen ein, die Ihre Krankenkasse für die freiwillige GKV/PV berücksichtigt</strong>, z. B. Versorgungsbezüge, Renten, Kapitalerträge oder laufende selbständige Einkünfte.</p><p>Die oben eingetragenen positiven V&V-Einkünfte werden automatisch anteilig pro Monat hinzugerechnet. Negative V&V-Werte mindern andere GKV-Einnahmen in diesem vereinfachten Modell nicht. Steuerliche „weitere Einkünfte/Verluste“ werden nicht automatisch übernommen, weil deren GKV-Behandlung vom Einzelfall abhängt.</p>',
    healthInsuranceDuringRuhezeitMonthly: 'Während § 158 Ruhezeit / Monat',
    healthInsuranceAfterAlgMonthly: 'Nach Ende ALG I / Monat',
    healthInsuranceAssessmentBase: 'Bemessungsgrundlage',
    healthInsuranceKvMonthly: 'Krankenversicherung',
    healthInsurancePvMonthly: 'Pflegeversicherung',
    healthInsuranceTotalMonthly: 'Selbstzahlung gesamt',
    unemploymentBenefitDaily: 'ALG I / Tag',
    unemploymentBenefitMonthly: 'ALG I / Monat',
    unemploymentBenefitAriaLabel: 'Hinweis zur Eingabe und Berechnung des ALG I',
    unemploymentBenefitTooltip:
      '<p>Tragen Sie den <strong>täglichen Leistungssatz</strong> aus Ihrem Bewilligungsbescheid oder dem offiziellen Rechner der Bundesagentur für Arbeit ein.</p><p>Die App zeigt den Monatsbetrag automatisch als <strong>Tagesbetrag × 30</strong> an. Bei einem vollständigen Kalendermonat werden nach § 154 SGB III immer 30 Tage angesetzt. Bei einem Teilmonat zählt die App die tatsächlichen anspruchsberechtigten Kalendertage: 05.08.–31.08. = 27 Tage.</p><p><a href="https://www.pub.arbeitsagentur.de/start.html" target="_blank" rel="noopener noreferrer">Offizieller ALG-Rechner der Bundesagentur für Arbeit</a><br><span>https://www.pub.arbeitsagentur.de/start.html</span></p>',
    alvInsuranceMonthsLast5Years: 'Versicherungspflichtige Monate in den letzten 5 Jahren',
    alvInsuranceMonthsLast5YearsAriaLabel: 'Hinweis zu den Versicherungsmonaten für ALG I',
    unemploymentBenefitDurationMonths: 'Anspruchsdauer ALG I',
    unemploymentBenefitPaymentStartDate: 'Beginn der ALG-I-Zahlung laut BA-Bescheid',
    unemploymentBenefitPaymentStartAriaLabel: 'Hinweis zum Beginn der ALG-I-Zahlung',
    hasBenefitReductionPeriod: 'Sperrzeit (Minderung)',
    benefitReductionPeriod: 'Zeitraum der Sperrzeit',
    benefitReductionPeriodDays: 'Dauer der Sperrzeit',
    benefitReductionDays: 'Minderung der Anspruchsdauer',
    hasBenefitSuspensionPeriod: 'Ruhezeit (§ 158 SGB III)',
    benefitSuspensionPeriod: 'Zeitraum der Ruhezeit',
    benefitSuspensionPeriodDays: 'Dauer der Ruhezeit',
    rentalIncomeSection: 'Vermietung & Verpachtung',
    rentalIncomeYearly: 'Mieteinnahmen / Jahr (netto)',
    rentalIncomeYearlyAriaLabel: 'Hinweis zu Mieteinnahmen',
    rentalIncomeYearlyTooltip:
      '<p>Geben Sie hier nicht die erhaltene Bruttomiete ein, sondern das bereits berechnete <strong>steuerliche Jahresergebnis aus Vermietung und Verpachtung</strong>: Einnahmen abzüglich der steuerlich berücksichtigten Werbungskosten, z. B. Schuldzinsen, AfA, Reparaturen, nicht umlagefähiges Hausgeld, Verwaltung und Versicherungen.</p><p>Das Ergebnis kann <strong>positiv, 0 oder negativ</strong> sein. Ein negativer Wert kann beispielsweise entstehen, wenn abzugsfähige Aufwendungen und AfA die Mieteinnahmen übersteigen. Ob größere Renovierungs- oder Modernisierungskosten sofort oder nur über AfA berücksichtigt werden dürfen, muss vor der Eingabe steuerlich korrekt geklärt sein; diese App prüft das nicht.</p><p>Übernehmen Sie den fertigen Wert aus Ihrer <strong>Anlage V</strong>, Ihrem Steuerbescheid oder einer Steuersoftware. Beispielsweise führt <strong>WISO Steuer</strong> durch die Einnahmen und Ausgaben der Vermietung und erstellt daraus die Anlage V.</p><p><strong>Produktgrenze:</strong> Diese App ist keine Steuersoftware und berechnet die Vermietung nicht selbst. Der eingegebene Wert wird direkt für die Steuer- und Netto-Schätzung verwendet; durch AfA oder andere nicht zahlungswirksame Positionen kann die dargestellte Liquidität vom tatsächlichen Cashflow abweichen. Bei gemeinsamem Eigentum wird der Wert nach dem unten angegebenen Anteil aufgeteilt.</p>',
    sharedIncomeUserShare: 'Anteil Benutzer / Ehepartner',
    sharedIncomeSpouseShare: 'Anteil Ehepartner',
    donationSection: 'Spenden',
    donationSectionAriaLabel: 'Hinweis zu Spenden',
    donationSectionTooltip:
      '<p><strong>Spenden</strong> an steuerbegünstigte Empfänger sind als Sonderausgaben abziehbar (§ 10b EStG).</p><ul><li><strong>Abzugshöchstbetrag</strong>: bis zu <strong>20 % des Gesamtbetrags der Einkünfte</strong> oder 4 ‰ der Summe aus Umsätzen, Löhnen und Gehältern.</li><li>Nicht berücksichtigte Beträge werden in Folgejahre vorgetragen.</li><li><strong>Zuwendungen an politische Parteien</strong> werden gesondert behandelt (§ 34g EStG).</li></ul>',
    donationYearly: 'Spenden / Jahr',
    sharedDonationUserShare: 'Anteil Benutzer / Ehepartner',
    sharedDonationSpouseShare: 'Anteil Ehepartner',
    spouseGrossIncomeYearly: 'Bruttoeinkommen Ehepartner / Jahr',
    otherIncomeYearly: 'Weitere steuerliche Einkünfte / Verluste',
    otherIncomeYearlyAriaLabel: 'Hinweis zu weiteren steuerlichen Einkünften und Verlusten',
    otherIncomeYearlyTooltip:
      '<p>Geben Sie hier den bereits berechneten <strong>steuerlichen Jahres-Nettobetrag</strong> weiterer Einkünfte oder abzugsfähiger Verluste ein. Ein positiver Wert erhöht, ein negativer Wert vermindert in der App das steuerliche Einkommen und den vereinfachten Netto-Cashflow.</p><p><strong>Mögliche Fälle:</strong></p><ul><li>bereits ermittelter Gewinn oder Verlust aus selbständiger/freiberuflicher Tätigkeit;</li><li>bereits ermittelter Gewinn oder Verlust aus Gewerbebetrieb;</li><li>steuerpflichtiger Anteil von Renten oder wiederkehrenden Bezügen;</li><li>andere abschließend berechnete Beträge, die dem normalen Einkommensteuertarif unterliegen.</li></ul><p><strong>Nicht eintragen:</strong> private Lebenshaltungskosten, Einkäufe, Darlehenstilgungen oder sonstige private Ausgaben; bereits oben erfasster Arbeitslohn, Abfindung, ALG I, V&V oder Spenden; Kapitalerträge mit Abgeltungsteuer; Verlustvorträge oder Verluste mit besonderen Verrechnungsbeschränkungen, solange deren Abziehbarkeit für dieses Jahr nicht durch Steuersoftware, Steuerbescheid oder Steuerberatung bestätigt wurde.</p><p><strong>Produktgrenze:</strong> Die App prüft weder Einkunftsart noch Verlustverrechnung. Übernehmen Sie nur einen bereits steuerlich geklärten Endbetrag. Enthält der Wert nicht zahlungswirksame Positionen wie AfA, kann die dargestellte Liquidität vom tatsächlichen Cashflow abweichen. Bei Ehepartnern wird der Wert nach dem oben bei V&V angegebenen Anteil verteilt.</p>',
    // Optionsbeschriftungen (analog zu nettolohn.de)
    insuranceStatutoryMandatory: 'gesetzlich pflichtversichert',
    insurancePrivate: 'privat versichert',
    insuranceVoluntaryStatutory: 'freiwillig gesetzlich versichert',
    socialNotMandatory: 'nicht gesetzlich pflichtversichert',
    socialStatutoryMandatory: 'gesetzlich pflichtversichert',
    socialEmployerOnly: 'nur Arbeitgeber-Pflichtanteil',
    socialEmployeeOnly: 'nur Arbeitnehmer-Pflichtanteil',
    monthsSuffix: ' Monate',
    daysSuffix: ' Tage',
    taxClassFactorLabel: 'IV mit Faktor',
    // Tooltip-Inhalte (HTML-Strings, dürfen <p>/<ul>/<li>/<strong> enthalten)
    taxClassInfoTitle: 'Lohnsteuerklassen in Deutschland',
    taxClassInfoIntro: 'Die Lohnsteuerklasse bestimmt, wie viel Lohnsteuer monatlich vom Brutto einbehalten wird.',
    taxClassInfoClasses: [
      '<strong>I</strong>: Ledige, Geschiedene, dauernd getrennt Lebende',
      '<strong>II</strong>: Alleinerziehende mit Entlastungsbetrag',
      '<strong>III</strong>: Verheiratete (Hauptverdiener) – Partner in V',
      '<strong>IV</strong>: Verheiratete mit ähnlichem Einkommen',
      '<strong>IV mit Faktor</strong>: Verheiratete mit gerechterer monatlicher Verteilung',
      '<strong>V</strong>: Verheiratete (Geringverdiener) – Partner in III',
      '<strong>VI</strong>: Zweit- und weitere Beschäftigungsverhältnisse'
    ],
    healthInsuranceInfoTooltip:
      '<p>Die <strong>gesetzliche Krankenversicherung (GKV)</strong> ist Pflichtversicherung für Arbeitnehmer bis zur <strong>Jahresarbeitsentgeltgrenze (JAEG)</strong> – {taxYear}: {jaegYearly} brutto/Jahr (§ 6 Abs. 1 Nr. 1 SGB V). Wer regelmäßig darüber liegt, kann in die <strong>private Krankenversicherung (PKV)</strong> wechseln oder freiwillig in der GKV bleiben.</p><p><strong>gesetzlich pflichtversichert</strong>: Standard für abhängig Beschäftigte unter der JAEG – AG/AN tragen den Beitrag je zur Hälfte.</p><p><strong>freiwillig gesetzlich versichert</strong>: oberhalb der JAEG, in der GKV verbleibend (z. B. nach Wechsel zurück, Selbstständige).</p><p><strong>privat versichert</strong>: PKV statt GKV; Beitrag risiko- und tarifabhängig, AG-Zuschuss bis zur Hälfte des GKV-Höchstbeitrags.</p>',
    churchTaxInfoTooltip:
      '<p>Kirchensteuer wird in Bayern und Baden-Württemberg mit <strong>{kistRateByBw}</strong>, in den übrigen Bundesländern mit <strong>{kistRateOther}</strong> der ESt-Bemessungsgrundlage erhoben.</p><p>Bei Kindern nutzt die App für Soli/Kirchensteuer die Bemessungsgrundlage nach <strong>§ 51a EStG</strong>: die Einkommensteuer mit Kinderfreibetrag, ohne Kindergeld-Hinzurechnung.</p><p><strong>Familie:</strong> Die App nimmt an, dass beide Ehegatten denselben Kirchensteuerstatus haben. Fälle, in denen nur ein Ehegatte Kirchensteuer zahlt, werden nicht separat modelliert.</p>',
    healthInsuranceRateInfoTooltip:
      '<p>Der <strong>GKV-Beitragssatz</strong> setzt sich aus zwei Teilen zusammen:</p><ul><li><strong>Allgemeiner Beitragssatz: {kvGeneralRate}</strong> (§ 241 SGB V) – fest, je zur Hälfte von AG und AN getragen.</li><li><strong>Kassenindividueller Zusatzbeitrag</strong> (§ 242a SGB V) – jede Krankenkasse legt ihn selbst fest. Durchschnitt {taxYear} ca. {kvAverageAdditionalRate}; den genauen Wert Ihrer Kasse tragen Sie hier ein. Seit 2019 ebenfalls paritätisch.</li></ul><p>AN-Anteil = ({kvGeneralRate} + Zusatzbeitrag) ÷ 2, gedeckelt bei der Beitragsbemessungsgrenze ({taxYear}: {bbgKvPvMonthly}/Monat).</p>',
    careInsuranceInfoTooltip:
      '<p><strong>Pflegeversicherung {taxYear}</strong>: Beitragssatz {pvTotalWithChild} ({pvChildlessTotal} für Kinderlose) vom beitragspflichtigen Einkommen bis zur Bemessungsgrenze ({bbgKvPvMonthly}/Monat).</p><p>Arbeitgeber und Arbeitnehmer teilen sich den Beitrag je zur Hälfte (jeweils {pvEmployeeWithChild}) – Ausnahme Sachsen: Dort trägt der Arbeitnehmer {pvEmployeeWithChildSachsen}. Am Zuschlag von {pvChildlessSurcharge} für Kinderlose werden Arbeitgeber <strong>nicht</strong> beteiligt.</p><p>Kinder unter 25 entlasten den AN-Anteil: Der Kinderlosenzuschlag entfällt; ab dem 2. Kind reduziert sich der PV-Beitrag pro Kind um {pvChildDiscount} (max. {pvChildDiscountMaxChildren} Kinder).</p>',
    privateInsuranceDeductibleTooltip:
      '<p>Nur der <strong>Basisanteil</strong> der privaten KV/PV ist als Sonderausgabe abziehbar.</p><p>Komfort- und Wahlleistungen bleiben außen vor.</p><p><strong>Hinweis zur Arbeitslosigkeit (Vereinfachung):</strong> Während des ALG-I-Bezugs übernimmt die Bundesagentur für Arbeit (BA) für PKV-Versicherte einen Zuschuss bis zur Höhe des fiktiven GKV-Beitrags (§ 174 SGB III) — der hier eingegebene Basisanteil wäre also in arbeitslosen Monaten faktisch zum großen Teil abgedeckt. Diese App rechnet dennoch den vollen Jahresbasisbeitrag ab, ohne den BA-Zuschuss abzuziehen. Das überschätzt die PKV-Kosten im Liegenbleiben-Szenario leicht und führt zu einem konservativen Netto (Richtung „Neue Arbeit lohnt sich eher").</p>',
    singleParentReliefTooltip:
      '<p><strong>§ 24b EStG</strong>: Der Entlastungsbetrag gilt nur, wenn mindestens ein kindergeld- oder kinderfreibetragsberechtigtes Kind zu Ihrem Haushalt gehört und keine Haushaltsgemeinschaft mit einer anderen volljährigen Person besteht.</p><p>{taxYear}: <strong>{singleParentBase}</strong> für das erste Kind plus <strong>{singleParentAdditionalChild}</strong> je weiterem Kind. Die App berücksichtigt den Betrag nur, wenn Sie diese Voraussetzung hier bestätigen.</p>',
    childAllowanceInfoTooltip:
      '<p>Der <strong>Kinderfreibetrag</strong> (KFB + BEA = {kfbFullPerChild} pro Kind, {taxYear}) ersetzt im Rahmen der Günstigerprüfung das Kindergeld.</p><p>0,5 = halber Anteil pro Elternteil, 1,0 = ganzer Freibetrag auf diese Person übertragen.</p><p><strong>Hinweis:</strong> Diese Anwendung berücksichtigt aktuell stets die <strong>hälftige Aufteilung</strong> pro Elternteil bei Einzelveranlagung bzw. den <strong>vollen KFB</strong> bei Zusammenveranlagung. Abweichende Übertragungen (§ 32 Abs. 6 EStG) fließen vereinfacht <strong>nicht</strong> in die Berechnung ein und sind hier rein informatorisch.</p>',
    childBenefitInfoTooltip:
      '<p><strong>Kindergeld</strong> {taxYear}: {kindergeldMonthlyPerChild}/Monat pro Kind (= {kindergeldYearlyPerChild}/Jahr).</p>',
    pensionInsuranceInfoTooltip:
      '<p>Die <strong>gesetzliche Rentenversicherung</strong> ist ein Zweig des deutschen Sozialversicherungssystems und dient vorrangig der Alterssicherung von Arbeitnehmern.</p><p>In Deutschland gilt grundsätzlich <strong>Versicherungspflicht</strong>. Ausgenommen sind u. a. Beamte, Richter, Soldaten und weitere Beschäftigte öffentlicher Institutionen sowie viele Selbstständige (eigenständige Altersversorgung über Versorgungswerke / private Vorsorge).</p><p><strong>pflichtversichert</strong>: Standard für abhängig Beschäftigte – AN-Anteil wird vom Bruttolohn einbehalten.</p><p><strong>nicht pflichtversichert</strong>: Beamte, Selbstständige ohne RV-Pflicht – kein AN-Beitrag.</p>',
    unemploymentInsuranceInfoTooltip:
      '<p>Die <strong>Arbeitslosenversicherung</strong> sichert das Einkommen während der Arbeitssuche und finanziert Beratung & Vermittlung durch die Bundesagentur für Arbeit.</p><p>Es gilt grundsätzlich <strong>Versicherungspflicht</strong> für alle abhängig Beschäftigten; ausgenommen sind u. a. Selbstständige sowie außerhalb der EU beschäftigte Arbeitnehmer.</p><p><strong>Beitragssatz {taxYear}: {alvTotalRate}</strong> des beitragspflichtigen Bruttoentgelts – je zur Hälfte von Arbeitgeber und Arbeitnehmer getragen (jeweils {alvEmployeeRate}).</p><p><strong>pflichtversichert</strong>: Standard für abhängig Beschäftigte.</p><p><strong>nicht pflichtversichert</strong>: z. B. Beamte, Selbstständige – kein ALG-I-Anspruch.</p>',
    alvInsuranceMonthsLast5YearsTooltip:
      '<p>Für die <strong>Anspruchsdauer ALG I</strong> nach § 147 SGB III zählen die <strong>gesamten</strong> Monate mit Versicherungspflicht in der Arbeitslosenversicherung innerhalb der letzten 5 Jahre.</p><p>Die Monate müssen <strong>nicht durchgehend</strong> sein; Unterbrechungen sind möglich. Entscheidend ist die Summe der Monate. Für den Grundanspruch muss zusätzlich die Anwartschaftszeit erfüllt sein (typisch mindestens 12 Monate innerhalb der letzten 30 Monate).</p>',
    unemploymentBenefitDurationTooltip:
      '<p>Ursprüngliche Anspruchsdauer ALG I vor einer möglichen Minderung nach <strong>§ 148 SGB III</strong>. Nach <strong>§ 147 SGB III</strong> hängt sie von Alter und versicherungspflichtigen Monaten ab.</p><ul><li>12 / 16 / 20 / 24 Versicherungsmonate → 6 / 8 / 10 / 12 Monate ALG I</li><li>ab 50 Jahren + 30 Versicherungsmonate → 15 Monate</li><li>ab 55 Jahren + 36 Versicherungsmonate → 18 Monate</li><li>ab 58 Jahren + 48 Versicherungsmonate → 24 Monate</li></ul><p>Ein gesetzlicher Anspruchsmonat entspricht nach § 339 SGB III 30 Kalendertagen. Eine aktivierte Sperrzeit wird darunter separat abgezogen.</p>',
    unemploymentBenefitPaymentStartTooltip:
      '<p>Übernehmen Sie den <strong>ersten Leistungstag</strong> aus dem Bescheid der Bundesagentur für Arbeit: Ab diesem Kalendertag besteht laut Bescheid ein zahlbarer ALG-I-Anspruch.</p><p>Gemeint ist <strong>nicht</strong> der spätere Buchungs- oder Geldeingangstag auf Ihrem Konto. Die App berechnet ALG I ab dem hier gewählten Datum.</p><p>Die unten eingegebenen Zeiträume dienen der Minderung der Anspruchsdauer und der GKV/PV-Schätzung. Sie werden dem Zahlungsbeginn <strong>nicht nochmals hinzugerechnet</strong>. Der erste Leistungstag muss aber nach dem letzten Tag einer eingegebenen Sperr- oder Ruhezeit liegen.</p>',
    benefitReductionPeriodTooltip:
      '<p>Wählen Sie mit einem einzigen Kalender den im BA-Bescheid genannten <strong>ersten und letzten Tag der Sperrzeit</strong>. Beide Randtage werden mitgezählt. Beispiel: 01.07.–22.09. = 84 Kalendertage.</p><p>Die App mindert die Anspruchsdauer grundsätzlich um die so ermittelten Sperrzeittage. Bei genau <strong>84 Tagen (12 Wochen)</strong> wird der für Arbeitsaufgabe typische Fall vereinfacht nach § 148 Abs. 1 Nr. 4 SGB III abgebildet: Die Minderung beträgt mindestens ein Viertel der ursprünglichen Anspruchsdauer. Beispiel: 12 Monate Anspruch = 360 Tage; Minderung 90 statt 84 Tage.</p><p><strong>Sperrzeit und Ruhezeit dürfen sich überschneiden</strong>; sie werden nicht nacheinander addiert. Eine reine Sperrzeit begründet grundsätzlich GKV/PV-Pflichtversicherung, bei gleichzeitiger Ruhezeit gilt dieser Schutz jedoch nicht. Beginn, Ende und endgültige Minderung bestimmt die Bundesagentur für Arbeit.</p>',
    benefitSuspensionPeriodTooltip:
      '<p>Wählen Sie mit einem einzigen Kalender den im BA-Bescheid festgestellten <strong>ersten und letzten Tag der Ruhezeit nach § 158 SGB III</strong>. Beide Randtage werden mitgezählt.</p><p>Eine Ruhezeit kann gleichzeitig mit einer Sperrzeit laufen; die Zeiträume werden <strong>nicht hintereinander ausgeführt</strong>. Die Ruhezeit verschiebt die Zahlung, kürzt die Anspruchsdauer aber nicht.</p><p>Während der §-158-Ruhezeit besteht keine Pflichtversicherung über die Bundesagentur für Arbeit. Die App berücksichtigt den Zeitraum deshalb bei der vereinfachten GKV/PV-Selbstzahler-Schätzung. Ob Familienversicherung, freiwillige GKV oder eine andere Absicherung tatsächlich gilt und welche Beiträge die Krankenkasse festsetzt, muss mit der Krankenkasse geklärt werden.</p>'
  },
  validation: {
    newJobBeforeUnemployment: 'Beginn der neuen Arbeit darf nicht vor dem Beginn der Arbeitslosigkeit liegen.',
    algPaymentStartBeforeUnemployment: 'Der Beginn der ALG-I-Zahlung darf nicht vor dem Beginn der Arbeitslosigkeit liegen.',
    sperrzeitEndBeforeStart: 'Das Ende der Sperrzeit darf nicht vor ihrem Beginn liegen.',
    sperrzeitBeforeUnemployment: 'Die Sperrzeit darf nicht vor dem Beginn der Arbeitslosigkeit beginnen.',
    algPaymentStartNotAfterSperrzeit: 'Der Beginn der ALG-I-Zahlung muss nach dem Ende der Sperrzeit liegen.',
    ruhezeitEndBeforeStart: 'Das Ende der Ruhezeit darf nicht vor ihrem Beginn liegen.',
    ruhezeitBeforeUnemployment: 'Die Ruhezeit darf nicht vor dem Beginn der Arbeitslosigkeit beginnen.',
    algPaymentStartNotAfterRuhezeit: 'Der Beginn der ALG-I-Zahlung muss nach dem Ende der Ruhezeit liegen.',
    ruhezeitRequiresShortenedNoticePeriod:
      'Eine §-158-Ruhezeit widerspricht der Angabe, dass die ordentliche Kündigungsfrist eingehalten wurde. Bitte Bescheid oder Schalter prüfen.',
    benefitReductionExceedsDuration:
      'Die Minderung ({days} Tage) überschreitet die ursprüngliche Anspruchsdauer ({durationDays} Tage). Bitte Wert anpassen.',
    actualSocialInsuranceRequired: 'Bitte tragen Sie mindestens einen kumulierten Arbeitnehmeranteil ein oder deaktivieren Sie die genaue Eingabe.'
  },
  views: {
    chart: {
      title: 'Diagramm'
    }
  },
  chart: {
    szenario: {
      title: 'Nettoeinkommen (2 Jahre) bei Zusammenveranlagung',
      description:
        'Liniendiagramm: Summe des Familien-Nettoeinkommens über beide Steuerjahre in Abhängigkeit vom genauen Beginn der neuen Arbeit (Sweep über die in den Stammdaten festgelegte Gehaltsbandbreite). <strong>Der erste Punkt entspricht dem Beginn der Arbeitslosigkeit:</strong> Wird die neue Arbeit am selben Tag begonnen, entstehen 0 ALG-I-Tage; ein angebrochener erster Gehaltsmonat wird nach Kalendertagen geschätzt. Ab dem zweiten Punkt beginnt jedes Szenario am 1. des folgenden Monats, danach fortlaufend jeweils am Monatsersten. ALG I wird bis zum Vortag des Arbeitsbeginns berücksichtigt.<br><strong>Tipp:</strong> Mit der Maus über einen Punkt fahren, um Detailwerte (Δ ggü. Liegenbleiben, zusätzlich gearbeitete Monate, Ø pro zusätzlichem Monat) zu sehen. Mit den Buttons unter dem Diagramm einzelne Linien aus- bzw. einblenden.',
      xAxis: 'Beginn neue Arbeit',
      yAxis: 'Netto (2 Jahre)'
    },
    szenarioSplit: {
      title: 'Nettoeinkommen (2 Jahre) bei getrennter Veranlagung',
      description:
        'Wie oben, jedoch wird jede Person einzeln nach Grundtabelle § 32a EStG besteuert (getrennte Veranlagung § 26a EStG).<br><strong>Tipp:</strong> Mit der Maus über einen Punkt fahren für Detailwerte; mit den Buttons unter dem Diagramm einzelne Linien aus-/einblenden.',
      xAxis: 'Beginn neue Arbeit',
      yAxis: 'Netto (2 Jahre)'
    },
    szenarioSingle: {
      // Single-Modus (kein Ehepartner): nur eine Kurve, keine Veranlagungsart-Unterscheidung
      title: 'Nettoeinkommen (2 Jahre)',
      description:
        'Liniendiagramm: Summe des Nettoeinkommens über beide Steuerjahre in Abhängigkeit vom genauen Beginn der neuen Arbeit (Sweep über die in den Stammdaten festgelegte Gehaltsbandbreite). <strong>Der erste Punkt entspricht dem Beginn der Arbeitslosigkeit:</strong> Wird die neue Arbeit am selben Tag begonnen, entstehen 0 ALG-I-Tage; ein angebrochener erster Gehaltsmonat wird nach Kalendertagen geschätzt. Ab dem zweiten Punkt beginnt jedes Szenario am 1. des folgenden Monats, danach fortlaufend jeweils am Monatsersten. ALG I wird bis zum Vortag des Arbeitsbeginns berücksichtigt.<br><strong>Tipp:</strong> Mit der Maus über einen Punkt fahren, um Detailwerte (Δ ggü. Liegenbleiben, zusätzlich gearbeitete Monate, Ø pro zusätzlichem Monat) zu sehen. Mit den Buttons unter dem Diagramm einzelne Linien aus- bzw. einblenden.',
      xAxis: 'Beginn neue Arbeit',
      yAxis: 'Netto (2 Jahre)'
    },
    legend: {
      auszahlungPrefix: 'Auszahlung',
      referenceLabel: 'Liegenbleiben (Referenz)'
    },
    diff: {
      differenz: 'Differenz',
      maximum: 'Maximum'
    },
    tooltip: {
      // Tooltip-Zusatzzeilen pro Datenpunkt: Vergleich gegen Liegenbleiben + Ø pro zusätzlich gearbeitetem Monat
      diffVsLiegen: 'Δ ggü. Liegenbleiben: {amount}',
      extraMonths: 'Zusätzlich gearbeitet: {months} Monate',
      perMonth: 'Ø pro zusätzlichem Monat: {amount} ({verdict})',
      perMonthVerdict: {
        negative: 'nicht lohnenswert',
        low: 'kaum attraktiv (< 2.500 €)',
        mid: 'normal (2.500 – 3.000 €)',
        high: 'klar attraktiv (≥ 3.000 €)'
      }
    },
    summary: {
      // 动态结论：结合当前 snapshot 的最佳「找新工作」行与「躺平到底」基准对比
      heading: 'Vergleich: Neue Arbeit vs. Liegenbleiben',
      referenceIntro:
        'Die graue Linie ({jointValue} bei Zusammenveranlagung, {splitValue} bei getrennter Veranlagung) zeigt das Familien-Netto über 2 Jahre, wenn der Benutzer ab Beginn der Arbeitslosigkeit dauerhaft arbeitslos bleibt und die Abfindung erst im Folgejahr ({payDateFolgejahr}) ausgezahlt wird. Alle farbigen Linien stehen für „Neue Arbeit" — oberhalb der grauen Linie lohnt sich die Arbeitsaufnahme netto, unterhalb nicht.',
      referenceIntroSingle:
        'Die graue Linie ({value}) zeigt das Netto-Einkommen über 2 Jahre, wenn der Benutzer ab Beginn der Arbeitslosigkeit dauerhaft arbeitslos bleibt und die Abfindung erst im Folgejahr ({payDateFolgejahr}) ausgezahlt wird. Alle farbigen Linien stehen für „Neue Arbeit" — oberhalb der grauen Linie lohnt sich die Arbeitsaufnahme netto, unterhalb nicht.',
      // Beste Wahl nach „Rendite pro zusätzlich gearbeitetem Monat" (Δ Netto / Mehrarbeitsmonate).
      // Diese Bewertung beantwortet die Kernfrage „lohnt sich das eigentlich?".
      bestPerMonth:
        'Beste Wahl bei {veranlagungLabel}: Beginn am {start}, Monatsbrutto {gross}, Abfindungsauszahlung {payDate} — ergibt <strong>{perMonth} pro zusätzlich gearbeitetem Monat</strong> ({verdict}). Über {months} Monate Mehrarbeit sind das {delta} mehr Familien-Netto ({netto} insgesamt).',
      bestPerMonthSingle:
        'Beste Wahl: Beginn am {start}, Monatsbrutto {gross}, Abfindungsauszahlung {payDate} — ergibt <strong>{perMonth} pro zusätzlich gearbeitetem Monat</strong> ({verdict}). Über {months} Monate Mehrarbeit sind das {delta} mehr Netto-Einkommen ({netto} insgesamt).',
      perMonthVerdict: {
        negative: 'nicht lohnenswert',
        low: 'kaum attraktiv — unter Median-Vollzeit-Netto',
        mid: 'normal — nahe Median-Vollzeit-Netto',
        high: 'klar attraktiv — über Median-Vollzeit-Netto'
      },
      veranlagungJoint: 'Zusammenveranlagung',
      veranlagungSplit: 'getrennter Veranlagung',
      insightTitle: 'Worauf zu achten ist',
      insightFuenftel:
        'Die Fünftelregelung (§ 34 EStG) wirkt am stärksten, wenn das ordentliche zvE im Auszahlungsjahr niedrig ist — typischerweise bei Auszahlung im Folgejahr nach längerer Arbeitslosigkeit.',
      insightProgression:
        'Sobald wieder ein Gehalt fließt, verschiebt sich der Grenzsteuersatz nach oben und der Vorteil der Fünftelregelung schrumpft.',
      insightSv:
        'Auf neues Gehalt fallen zusätzlich KV / PV / RV / ALV (~ 21 % Arbeitnehmer-Anteil bis zur Beitragsbemessungsgrenze) an — sie reduzieren den Netto-Zugewinn weiter.',
      insightTimingTitle: 'Praktische Empfehlung',
      insightTimingPayDate:
        'Die Abfindung möglichst in das Jahr mit dem niedrigeren ordentlichen zvE legen — meist das Folgejahr nach Beginn der Arbeitslosigkeit.',
      insightTimingStart:
        'Wenn eine neue Arbeit aufgenommen wird, hängt der Netto-Vorteil vor allem vom <strong>Monatsbrutto</strong> ab — bei niedrigem Gehalt fällt er oft komplett weg. Ein <strong>früherer Beginn</strong> erhöht zwar das absolute Plus über zwei Jahre, senkt aber meist den Wert „Ø pro zusätzlichem Monat", weil entgangenes ALG und zusätzliche Sozialabgaben/Steuern mit eingerechnet werden.',
      benchmarkTitle: 'Bewertung „Ø pro zusätzlichem Monat" (Tooltip)',
      benchmarkBody:
        'Im Tooltip der einzelnen Datenpunkte wird der Wert <strong>Ø pro zusätzlichem Monat</strong> (= Δ Netto ÷ zusätzlich gearbeitete Monate) anhand folgender Schwellen bewertet: <strong>≤ 0 €</strong> nicht lohnenswert · <strong>0 – 2.500 €</strong> kaum attraktiv · <strong>2.500 – 3.000 €</strong> normal · <strong>≥ 3.000 €</strong> klar attraktiv. Der Bezugspunkt <strong>2.500 €/Monat</strong> entspricht dem geschätzten <strong>Median-Netto eines Vollzeitbeschäftigten</strong> in Deutschland (Destatis Verdiensterhebung 2023, Median-Brutto Vollzeit ≈ 3.978 €/Monat, Steuerklasse I). <strong>Hinweis:</strong> Bei höherem Lebensstandard oder höherem persönlichem Vergleichsgehalt verschiebt sich Ihre individuelle Schwelle nach oben — z. B. 5.000 €/Monat. Die Bewertung ist nur eine grobe Orientierung.'
    }
  },
  calculation: {
    // 计算过程视图：按 Steuerjahr 用 Accordion 分组，内部用 Timeline 逐步展示。
    pageTitle: 'Berechnungsprozess ({veranlagung})',
    pageIntro:
      'Schrittweise Herleitung der Einkommensteuer bei {veranlagung} — links die statische "Liegenbleiben"-Variante (Benutzer dauerhaft arbeitslos), rechts die interaktive "Neue Arbeit"-Variante.',
    pageDisclaimer:
      'Alle Berechnungen folgen dem deutschen Steuerrecht {taxYear} (EStG, SolzG, SGB V/VI/III, Beitragsbemessungsgrenzen-Verordnung {taxYear} inkl. Inflationsausgleichsgesetz). Für die Steuerjahre {y1} und {y2} werden mangels separat veröffentlichter Werte dieselben Tarife, Frei- und Pauschbeträge wie für {taxYear} angewandt.',
    scenarios: {
      liegen: 'Liegenbleiben',
      liegenSubtitle: 'Benutzer durchgehend arbeitslos (kein neuer Job)',
      neue: 'Neue Arbeit',
      neueSubtitle: 'Variabel: Beginn / Monatsbrutto'
    },
    sliders: {
      newJobStartDate: 'Beginn neue Arbeit (Benutzer)',
      newJobStartDateAriaLabel: 'Hinweis zum Beginn der neuen Arbeit',
      newJobStartDateTooltip:
        '<p>Wählen Sie den <strong>genauen ersten Arbeitstag</strong>. Das ALG I wird nur bis zum Vortag berechnet; am ersten Arbeitstag besteht in diesem Szenario kein ALG-I-Bezug mehr.</p><p><strong>Beispiel:</strong> Arbeitsbeginn am 15.09. → ALG I wird bis einschließlich 14.09. berücksichtigt.</p><p>Der Lohn im begonnenen Monat wird nach tatsächlichen Kalendertagen geschätzt; die Sozialversicherungs-BBG wird nach tatsächlichen SV-Tagen anteilig berechnet.</p>',
      monthlyGrossNewJob: 'Monatsbrutto neue Arbeit (Benutzer)',
      monthlyGrossNewJobAriaLabel: 'Hinweis zum Monatsbrutto und zur Teilmonatsberechnung',
      monthlyGrossNewJobTooltip:
        '<p>Der Wert ist das Brutto für einen <strong>vollständigen Monat</strong>. Bei Arbeitsbeginn im laufenden Monat schätzt die App den Lohn nach Kalendertagen: Monatsbrutto × Entgelttage ÷ Kalendertage des Monats.</p><p>Die tatsächliche Arbeitgeberabrechnung kann aufgrund von Arbeitsvertrag, Tarifvertrag oder einer Arbeitstage-Formel abweichen. Die anteiligen Sozialversicherungs-BBG werden gesetzlich nach tatsächlichen SV-Tagen berechnet: Jahres-BBG × SV-Tage ÷ 360.</p>',
      severancePaymentDate: 'Zahlungsdatum Abfindung',
      newJobFixedHint: 'Fest aus Eingabe „Neue Arbeit bereits gefunden" — Sweep deaktiviert.'
    },
    veranlagungsart: {
      label: 'Veranlagungsart',
      separate: 'Einzeln',
      joint: 'Zusammen',
      separateLong: 'getrennte Veranlagung',
      jointLong: 'Zusammenveranlagung',
      singleLong: 'Single'
    },
    accordion: {
      year: 'Steuerjahr {year}',
      summary: 'Gesamtsumme ({y1} + {y2})'
    },
    summary: {
      headline: 'Familien-Netto über 2 Jahre',
      headlineSingle: 'Netto-Einkommen über 2 Jahre',
      headlineHint: 'Summe aus Benutzer + Ehepartner, {y1} + {y2} — das Geld, das nach allen Steuern, SV-Beiträgen und Spenden auf dem Konto bleibt.',
      headlineHintSingle: 'Summe {y1} + {y2} — das Geld, das nach allen Steuern, SV-Beiträgen und Spenden auf dem Konto bleibt.',
      verdictNeue: 'Neue Arbeit bringt {amount} mehr Familien-Netto.',
      verdictNeueSingle: 'Neue Arbeit bringt {amount} mehr Netto-Einkommen.',
      verdictLiegen: 'Liegenbleiben wäre um {amount} besser — Neue Arbeit kostet netto.',
      verdictLiegenSingle: 'Liegenbleiben wäre um {amount} besser — Neue Arbeit kostet netto.',
      verdictEven: 'Beide Szenarien sind nahezu gleichwertig (Differenz {amount}).',
      verdictEvenSingle: 'Beide Szenarien sind nahezu gleichwertig (Differenz {amount}).',
      // Detail-Zeile unter der Headline: identische Bewertung wie im Diagramm-Tooltip
      // (Δ Netto ÷ zusätzlich gearbeitete Monate, Schwellen 2.500 / 3.000 € am Median-Vollzeit-Netto orientiert).
      perMonthDetail:
        'Bewertung pro Mehrarbeit: <strong>{perMonth} Ø pro zusätzlich gearbeitetem Monat</strong> ({verdict}). Über {months} Monate Mehrarbeit zwischen {start} und {end} ergeben das insgesamt {delta} mehr Netto. Schwellen (orientiert am Median-Vollzeit-Netto in Deutschland ≈ 2.500 €): ≤ 0 € nicht lohnenswert · 0–2.500 € kaum attraktiv · 2.500–3.000 € normal · ≥ 3.000 € klar attraktiv.',
      breakdown: 'Aufschlüsselung pro Szenario',
      breakdownJointHint:
        'Hinweis (Zusammenveranlagung): Bei der Aufteilung der gemeinsamen Festzus.-ESt + Soli auf Benutzer/Ehepartner wird der gemeinsame Steuerbetrag {proportional} zur jeweiligen Einzel-Tarif-ESt verteilt — nur zur Veranschaulichung der Personenspalten. Der rechtlich verbindliche Wert ist die {familySumme} (rechte Spalte).',
      colYear: 'Jahr',
      colBrutto: 'Brutto-Lohn',
      colAbfindung: 'Abfindung',
      colAlg: 'ALG I',
      colSv: 'SV-Beiträge',
      colSteuer: 'Steuer gesamt',
      colNetto: 'Familien-Netto',
      colNettoSingle: 'Netto-Einkommen',
      colSum: 'Summe {y1}+{y2}',
      colDiff: 'Δ Neue − Liegen',
      scenarioLiegen: 'Liegenbleiben',
      scenarioNeue: 'Neue Arbeit'
    },
    person: {
      user: 'Benutzer',
      spouse: 'Ehepartner'
    },
    groups: {
      zvE: {
        title: 'Gruppe 1: Ermittlung des zu versteuernden Einkommens (zvE)',
        legalBasis: '§ 2 EStG — Umfang der Besteuerung; Begriffsbestimmungen',
        incomeSection: 'Einkünfte',
        deductionSection: 'Sonderausgaben / Abzüge'
      },
      sozialabgaben: {
        title: 'Gruppe 2: Sozialversicherungsbeiträge (Arbeitnehmer-Anteil)',
        legalBasis:
          'SGB V/VI/XI/III — tatsächliche eingegebene AN-Jahressummen für alte Arbeit, sofern aktiviert; sonst Schätzung mit zeitanteiligen Beitragsbemessungsgrenzen {taxYear}',
        deductionSection: 'Beiträge'
      },
      est: {
        title: 'Gruppe 3: Einkommensteuer (Einzelveranlagung, Progressionsvorbehalt, Fünftelregelung, Günstigerprüfung) + Solidaritätszuschlag',
        legalBasis: '§§ 32a Abs. 1, 32b, 34, 31, 26a EStG, §§ 1 ff. SolzG — getrennte Veranlagung der Ehegatten',
        deductionSection: 'Zuschläge',
        alternativesSection: 'Hilfsgrößen (Aufschlüsselung & Günstigerprüfung)',
        alternativesHint:
          'Diese Werte fließen NICHT direkt in das Ergebnis (3) ein. 2.1–2.4 dienen der Günstigerprüfung KFB ↔ Kindergeld (§ 31 EStG, Ergebnis: 2.3 > 2.4 ⇒ 2.2 + 2.4, sonst 2.1). 2.5 ist die Aufschlüsselung der bereits in 2.1 enthaltenen Steuer auf die Abfindung (§ 34 EStG).'
      },
      netto: {
        title: 'Gruppe 4: Netto-Einkommen pro Person',
        legalBasis:
          'Vereinfachter wirtschaftlicher Netto-Betrag nach SV, Steuern und Spenden; steuerliche Netto-Einkünfte/Verluste können nicht zahlungswirksame Positionen enthalten',
        incomeSection: 'Zuflüsse',
        deductionSection: 'Abflüsse'
      }
    },
    steps: {
      // ① Bruttolohn (mit Untergliederung)
      grossWages: {
        title: 'Bruttolohn (alte + neue Arbeit)',
        legalBasis:
          '§ 19 EStG — Einkünfte aus nichtselbständiger Arbeit; neuer Teilmonatslohn als Kalendertage-Schätzung, tatsächliche Arbeitgeberabrechnung kann abweichen'
      },
      // Hinweis: ALG nicht in zvE, nur Progressionsvorbehalt
      arbeitslosengeld: {
        title: 'Arbeitslosengeld I (Progressionsvorbehalt)',
        note: 'ALG I ist steuerfrei und wird NICHT zum zvE addiert. Für den Steuersatz zählt es nur nach Abzug des nicht durch Arbeitslohn verbrauchten Arbeitnehmer-Pauschbetrags (§ 32b Abs. 2 EStG).'
      },
      incomeRelatedExpenses: {
        title: 'Werbungskosten (Arbeitnehmer-Pauschbetrag)',
        legalBasis:
          '§ 9a Satz 1 Nr. 1 Buchst. a EStG — max. {arbeitnehmerPauschbetrag}, begrenzt auf den Arbeitslohn; ungenutzter Teil mindert ALG für § 32b'
      },
      rentalIncomeNet: {
        title: 'Einkünfte aus Vermietung & Verpachtung',
        legalBasis:
          '§§ 2 Abs. 2, 21 EStG — vom Benutzer bereits berechnetes steuerliches Jahresergebnis nach Werbungskosten; kann positiv, 0 oder negativ sein. Die App berechnet AfA und Werbungskosten nicht selbst.'
      },
      otherIncomeNet: {
        title: 'Weitere steuerliche Einkünfte / Verluste',
        legalBasis:
          'Vom Benutzer bereits steuerlich geklärter Jahres-Nettobetrag; positive und negative Werte werden direkt dem Gesamtbetrag der Einkünfte und vereinfachten Cashflow zugerechnet. Sonderregeln zur Verlustverrechnung werden nicht geprüft.'
      },
      singleParentRelief: {
        title: 'Entlastungsbetrag für Alleinerziehende',
        legalBasis: '§ 24b EStG — {singleParentBase} + {singleParentAdditionalChild} je weiterem Kind, wenn in der Eingabe bestaetigt'
      },
      vorsorge: {
        title: 'Vorsorgeaufwendungen (Sonderausgaben)',
        legalBasis: '§ 10 Abs. 1 Nr. 2 + 3 EStG'
      },
      spenden: {
        title: 'Spenden / Sonderausgaben-Pauschbetrag',
        legalBasis: '§§ 10b, 10c EStG — max. abziehbare Spenden oder {sonderausgabenPauschbetragSingle} Pauschbetrag'
      },
      zvE: {
        title: 'zu versteuerndes Einkommen (zvE, ohne KFB)',
        legalBasis: '§ 2 Abs. 5 EStG — KFB wird erst bei der Günstigerprüfung berücksichtigt'
      },
      kv: {
        title: 'Krankenversicherung (KV-AN)',
        legalBasis:
          'Alte Arbeit: eingegebene kumulierte KV-AN-Jahressumme, sofern aktiviert; sonst min(Entgelt, zeitanteilige KV/PV-BBG) × AN-Satz. Neue Arbeit wird geschätzt. Danach ggf. freiwillige Selbstzahlung'
      },
      pv: {
        title: 'Pflegeversicherung (PV-AN)',
        legalBasis:
          'Alte Arbeit: eingegebene kumulierte PV-AN-Jahressumme, sofern aktiviert; sonst min(Entgelt, zeitanteilige KV/PV-BBG) × PV-AN-Satz. Teilmonat-BBG nach § 1 BVV aus SV-Tagen'
      },
      rv: {
        title: 'Rentenversicherung (RV-AN)',
        legalBasis:
          'Alte Arbeit: eingegebene kumulierte RV-AN-Jahressumme, sofern aktiviert; sonst min(Entgelt, zeitanteilige RV/ALV-BBG) × {rvEmployeeRate}. Teilmonat-BBG = Jahres-BBG × SV-Tage / 360'
      },
      alv: {
        title: 'Arbeitslosenversicherung (ALV-AN)',
        legalBasis:
          'Alte Arbeit: eingegebene kumulierte ALV-AN-Jahressumme, sofern aktiviert; sonst min(Entgelt, zeitanteilige RV/ALV-BBG) × {alvEmployeeRate}. Teilmonat-BBG = Jahres-BBG × SV-Tage / 360'
      },
      sozialabgabenGesamt: {
        title: 'Sozialabgaben gesamt (AN-Anteil)',
        legalBasis:
          '= KV + PV + RV + ALV — keine Eigenbeiträge während ALG-I-Bezug; ggf. KV/PV-Selbstzahlung während §-158-Ruhezeit oder nach ALG-I-Ende'
      },
      // Gruppe 3 — ESt (Einzelveranlagung, per Person)
      tariffIncomeTaxWithoutKFB: {
        title: 'Tarifliche ESt OHNE KFB',
        legalBasis: 'Grundtarif (§ 32a Abs. 1) + ProgrV für ALG nach APB-Abzug (§ 32b) + Fünftelregelung Abfindung (§ 34)'
      },
      tariffIncomeTaxWithKFB: {
        title: 'Tarifliche ESt MIT KFB-Hälfte',
        legalBasis: 'Wie 2.1, jedoch zvE − {kfbHalfPerChild} pro Kind (KFB-Hälfte)'
      },
      kfbSavings: {
        title: 'Steuerersparnis durch KFB-Hälfte',
        legalBasis: '= 2.1 − 2.2 — direkter Vergleichswert in der Günstigerprüfung'
      },
      childBenefitShare: {
        title: 'Kindergeld-Anteil (Jahr)',
        legalBasis: '{kindergeldHalfMonthlyPerChild}/Monat × 12 × Kinderzahl — Hälfte je Elternteil; bei KFB-Wahl Hinzurechnung (§ 31 Satz 4)'
      },
      abfindungSteuer: {
        title: 'Auf Abfindung entfallende Steuer',
        legalBasis: '§ 34 EStG — Zusatz nach Fünftelregelung (Aufschlüsselung; bereits in 2.1 / 2.2 enthalten)'
      },
      soli: {
        title: 'Solidaritätszuschlag',
        legalBasis: '§§ 1, 3, 4 SolzG i. V. m. § 51a EStG — Basis mit KFB; Freigrenze {soliSingleFreigrenze} / {soliJointFreigrenze}'
      },
      steuerGesamt: {
        title: 'Steuer gesamt',
        legalBasis:
          '= Festzus. ESt + Soli + Kirchensteuer; Soli/Kirchensteuer auf §-51a-Basis mit KFB (KiSt {kistRateByBw} BY/BW, sonst {kistRateOther})'
      },
      // Gruppe 4 — Netto-Einkommen pro Person
      bruttoeinnahmen: {
        title: 'Einnahmen und steuerliche Verluste (vereinfacht)',
        legalBasis: '= Brutto-Lohn + Abfindung + ALG I + V&V + weitere steuerliche Einkünfte/Verluste + Kindergeld-Anteil'
      },
      sozialabgabenAbfluss: {
        title: 'Sozialabgaben (AN-Anteil)',
        legalBasis: 'Bereits in Gruppe 2 ermittelt — wird hier als Geld-Abfluss übernommen'
      },
      steuerGesamtAbfluss: {
        title: 'Steuer gesamt (ESt + Soli)',
        legalBasis: 'Bereits in Gruppe 3 ermittelt — wird hier als Geld-Abfluss übernommen'
      },
      spendenAbfluss: {
        title: 'Spenden (tatsächlich gezahlt)',
        legalBasis: 'Freiwillige Ausgabe; bereits als Sonderausgabe in Gruppe 1 (0.5) berücksichtigt'
      },
      nettoEinkommen: {
        title: 'Netto-Einkommen pro Person',
        legalBasis: '= Einnahmen/Verluste − Abflüsse — vereinfachter wirtschaftlicher Jahres-Netto-Betrag; keine exakte Kontoliquidität'
      }
    },
    // 模板中固定显示的小标签 / 副行
    abfindungBoxTitle: 'Abfindung (§ 34 EStG, Fünftelregelung)',
    nettoSuffix: 'Netto',
    childUnit: { one: 'Kind', many: 'Kinder' },
    // Popover 内容：formula 数组 = 公式说明（无参数），detail 数组 = 数字代入（带 {var} 占位符）
    popover: {
      selfPaidPhaseRuhezeit: '§ 158 Ruhezeit',
      selfPaidPhasePostAlg: 'Nach ALG-I-Ende',
      kv: {
        formula: [
          'Krankenversicherung:',
          '',
          'Beschäftigung: min(tatsächliches Entgelt, zeitanteilige KV/PV-BBG) × ({kvGeneralRate} + Zusatzbeitrag) / 2.',
          'Für Teilmonate gilt: zeitanteilige BBG = Jahres-BBG × tatsächliche SV-Tage / 360.',
          'ALG-I-Bezug: keine Eigenzahlung, die Beiträge trägt die Bundesagentur für Arbeit.',
          'Während einer §-158-Ruhezeit besteht keine BA-Pflichtversicherung; eine gleichzeitig laufende Sperrzeit ändert daran nichts.',
          'Ruhezeit: Bei nicht eingehaltener ordentlicher Kündigungsfrist zählen letztes Monatsbrutto als Abfindungs-Lohnersatz + laufende beitragspflichtige Einnahmen.',
          'Nach ALG-I-Ende: Das alte Brutto wird nicht erneut angesetzt. Es zählen aktuelle beitragspflichtige Einnahmen; die Abfindung begrenzt nur eine mögliche Familienversicherungs-Sperre.',
          'Bemessungsgrundlage = min(KV/PV-BBG, max(Mindestbemessungsgrundlage, relevante Einnahmen)).',
          'BKK firmus 2026: {kvReducedRate} ermäßigter Satz + 2,18 % Zusatzbeitrag.',
          '',
          'RV/ALV entstehen in dieser Selbstzahlerphase nicht automatisch.'
        ],
        detailWithoutSelfPay: [
          'Beschäftigung / PKV laut Eingabe = {employment}',
          'KV-Selbstzahlung ohne BA-Pflichtversicherung = 0 €',
          '',
          '→ KV gesamt = {total}'
        ],
        detailWithSelfPay: [
          'Beschäftigung / PKV laut Eingabe = {employment}',
          '',
          'KV-Selbstzahlung ohne BA-Pflichtversicherung:',
          '{segments}',
          '',
          'Beitragstage gesamt (§ 223 SGB V) = {days} (= {months} Monate à 30 Tage)',
          'Selbstzahlung gesamt              = {selfPay}',
          '',
          '→ KV gesamt = {employment} + {selfPay} = {total}'
        ]
      },
      pv: {
        formula: [
          'Pflegeversicherung:',
          '',
          'Beschäftigung: min(tatsächliches Entgelt, zeitanteilige KV/PV-BBG) × PV-AN-Satz.',
          'Für Teilmonate gilt: zeitanteilige BBG = Jahres-BBG × tatsächliche SV-Tage / 360.',
          'Der PV-AN-Satz berücksichtigt Kinderlosenzuschlag, Kinderabschlag und Sachsen.',
          'Während einer §-158-Ruhezeit und gegebenenfalls nach ALG-I-Ende: volle PV-Selbstzahlung auf derselben Grundlage wie die freiwillige GKV.',
          'Für Selbstzahler gilt keine Arbeitgeber-/Sachsen-Aufteilung; maßgeblich ist der Mitgliedssatz nach Kinderstatus.',
          '',
          'RV/ALV entstehen in dieser Selbstzahlerphase nicht automatisch.'
        ],
        detailWithoutSelfPay: [
          'Beschäftigung / PKV laut Eingabe = {employment}',
          'PV-Selbstzahlung ohne BA-Pflichtversicherung = 0 €',
          '',
          '→ PV gesamt = {total}'
        ],
        detailWithSelfPay: [
          'Beschäftigung / PKV laut Eingabe = {employment}',
          '',
          'PV-Selbstzahlung ohne BA-Pflichtversicherung:',
          '{segments}',
          '',
          'Beitragstage gesamt (§ 223 SGB V) = {days} (= {months} Monate à 30 Tage)',
          'Selbstzahlung gesamt              = {selfPay}',
          '',
          '→ PV gesamt = {employment} + {selfPay} = {total}'
        ]
      },
      vorsorge: {
        formula: [
          'Vorsorgeaufwendungen = RV-AN + KV-Basis + PV',
          '',
          '   RV-AN: zu 100 % als Basisaltersvorsorge abzugsfähig (§ 10 Abs. 1 Nr. 2 EStG, seit 2023 voll)',
          '   KV Beschäftigung: nur {vorsorgeKvEmploymentDeductRate} ({vorsorgeKvKrankengeldAbschlag} Krankengeld-Anteil nicht abzugsfähig, § 10 Abs. 1 Nr. 3 Satz 4 EStG)',
          '   KV-Selbstzahlung ohne BA-Pflichtversicherung und Krankengeldanspruch: zu 100 % angesetzt',
          '   PV: zu 100 % abzugsfähig (§ 10 Abs. 1 Nr. 3 Buchst. a EStG)',
          '   ALV-AN: NICHT als Sonderausgabe abzugsfähig (nur „sonstige Vorsorge" im Pauschbetrag)',
          '',
          'Höchstbetragsprüfung wird hier vereinfacht weggelassen (für die hier vorliegenden Einkommen unkritisch).'
        ],
        detail: [
          'RV-AN                    = {rv}            (× 100 %)',
          'KV Beschäftigung          = {kvEmployment}',
          'KV Beschäftigung × {vorsorgeKvEmploymentDeductRate}   = {kvEmploymentDeduct}',
          'KV-Selbstzahlung ohne BA-Schutz = {kvSelfPaid}   (× 100 %)',
          'KV-Basis gesamt           = {kvDeduct}',
          'PV                        = {pv}            (× 100 %)',
          '',
          '→ Vorsorgeabzug           = {rv} + {kvDeduct} + {pv}',
          '                          = {total}'
        ]
      },
      fuenftel: {
        head: ['zvE_ord (ohne Abfindung) = {zvEOrd}', 'Abfindung                = {abfindung}', 'ALG (§ 32b, Auszahlung)  = {alg}'],
        progrVWithAlg: [
          'abzgl. ungenutzter Arbeitnehmer-Pauschbetrag = {apbDeduction}',
          'ALG für ProgrV = {algForProgression}',
          'ProgrV-Satz = ESt({zvEOrdPlain} + {algForProgressionPlain})/{sumPlain} = {ratePct} %',
          'Sockel-ESt  = {ratePct} % × {zvEOrdPlain} = {sockel}'
        ],
        progrVWithoutAlg: ['Sockel-ESt  = Grundtarif({zvEOrdPlain}) = {sockel}'],
        fuenftelWithAbf: [
          '1/5 Abfindung      = {fuenftelBetrag}',
          'ESt(zvE_ord + 1/5) = {estMitFuenftel}',
          'Zusatz § 34       = 5 × ({estMitPlain} − {sockelPlain}) = {zusatz}',
          '→ ESt = Sockel + Zusatz = {total}'
        ],
        fuenftelNegativeOrdinary: [
          '§ 34 Abs. 1 Satz 3: zvE_ord ist negativ, Gesamt-zvE aber positiv.',
          'Gesamt-zvE = zvE_ord + Abfindung = {totalZvE}',
          '1/5 Gesamt-zvE = {satz3Base}',
          'ESt(1/5 Gesamt-zvE) = {estSatz3Base}',
          '→ ESt = 5 × {estSatz3BasePlain} = {total}'
        ],
        fuenftelWithoutAbf: ['→ ESt = Sockel (keine Abfindung) = {sockel}']
      },
      tariffIncomeTaxWithoutKFB: {
        formula: [
          'tarifliche ESt = ESt(zvE_ord) + 5 × [ ESt(zvE_ord + Abfindung/5) − ESt(zvE_ord) ]',
          '   (§ 34 Abs. 1 EStG, Fünftelregelung)',
          '',
          'zvE_ord ist das ordentliche zvE OHNE Abfindung. Die Abfindung wird durch',
          'die Fünftelregelung separat behandelt und nur als Zusatzbetrag aufgeschlagen.',
          '',
          'ESt(·) mit ProgrV § 32b: ALG wird vorher um den nicht verbrauchten Arbeitnehmer-Pauschbetrag (§ 9a) gekürzt.',
          'bes. Steuersatz = Grundtarif(zvE + ALG_für_ProgrV) / (zvE + ALG_für_ProgrV)',
          'Grundtarif: Grundfreibetrag {grundfreibetrag}, danach 4 Zonen (§ 32a Abs. 1 EStG)'
        ]
      },
      tariffIncomeTaxWithKFB: {
        formula: [
          'Wie 2.1, jedoch zvE → zvE − KFB-Hälfte',
          'KFB-Hälfte = {kfbHalfPerChild} × Kinderzahl   (§ 32 Abs. 6 EStG, hier: {childCount} {childWord})'
        ],
        detailPrefix: ['KFB-Hälfte             = {kfbHalf}', 'zvE_ord − KFB-Hälfte   = {zvEminusKfb}', '']
      },
      kfbSavings: {
        formula: ['KFB-Steuerersparnis = ESt(2.1) − ESt(2.2)', 'Das ist der direkte Vergleichswert zur Kindergeld-Hälfte (§ 31 EStG).'],
        detail: ['2.1: {est21}', '2.2: {est22}', '→   {savings}']
      },
      childBenefitShare: {
        formula: ['Kindergeld-Anteil = ({kindergeldMonthlyPerChild} / 2) × 12 × Kinderzahl   (§ 31 EStG, hälftige Aufteilung bei Einzelveranlagung)'],
        detail: ['{kgHalf} €/Monat', '× 12 Monate × {childCount} {childWord}', '= {result}']
      },
      abfindungSteuer: {
        formula: [
          'Auf die Abfindung entfallende Steuer = Zusatz nach § 34 EStG',
          '   = 5 × [ ESt(zvE_ord + Abfindung/5) − ESt(zvE_ord) ]',
          '',
          'Effektiver Steuersatz auf Abfindung = Zusatz / Abfindung',
          '',
          'Referenz: KFB-freie Variante (wie 2.1) — entspricht der Sicht der',
          'Lohnsteuerbescheinigung. Hängt stark vom Auszahlungsjahr ab:',
          'In einem Jahr mit niedrigem zvE_ord (z. B. nach Liegenbleiben)',
          'startet die 1/5-Berechnung in einer flacheren Tarifzone → niedrigerer',
          'effektiver Steuersatz auf die Abfindung.',
          '',
          'Wert NICHT in Ergebnis (3) addieren — er ist bereits in 2.1 / 2.2 enthalten.',
          'Diese Zeile dient nur zur Aufschlüsselung „wie viel Steuer kostet die Abfindung?".'
        ],
        noAbfindung: 'keine Abfindung in diesem Jahr',
        detail: [
          'Abfindung           = {abfindung}',
          '1/5 Abfindung       = {fuenftel}',
          '',
          'Sockel-ESt(zvE_ord)            = {sockel}',
          'ESt(zvE_ord + 1/5 Abfindung)   = {mitFuenftel}',
          'Zusatz § 34 = 5 × ({mitPlain} − {sockelPlain})',
          '            = {zusatz}',
          '',
          '→ effektiver Steuersatz auf Abfindung',
          '   = {zusatzPlain} / {abfindungPlain}',
          '   = {ratePct} %'
        ]
      },
      soli: {
        formula: [
          'Solidaritätszuschlag {taxYear}:',
          '',
          '   Einzel: Wenn §-51a-Basis ≤ {soliSingleFreigrenze}  → Soli = 0 €  (Freigrenze)',
          '   Zusammen: Wenn §-51a-Basis ≤ {soliJointFreigrenze}  → Soli = 0 €  (Freigrenze)',
          '',
          '   Sonst: Soli = min( {soliRate} × Basis ; {soliMilderungszoneRate} × (Basis − Freigrenze) )',
          '          (Milderungszone bis ca. {soliSingleObergrenze} Einzel / {soliJointObergrenze} Zusammen; danach greift der Cap)',
          '',
          'Berechnungsbasis ist nach § 51a EStG die ESt mit Kinderfreibetrag, ohne Kindergeld-Hinzurechnung.',
          'Kirchensteuer wird im Ergebnis separat auf derselben §-51a-Basis addiert.'
        ],
        detailBelowFreigrenze: ['§-51a-Basis = {est}', '→ ≤ Freigrenze {freigrenze}', '→ Soli = 0 €'],
        detailAboveFreigrenze: [
          '§-51a-Basis = {est}',
          '',
          'Cap ({soliRate})        = {soliRate} × {estPlain} = {cap}',
          'Milderungszone ({milderungRate}) = {milderungRate} × ({estPlain} − {freigrenzePlain})',
          '                   = {milderung}',
          '',
          '→ Soli = min({capPlain}, {milderungPlain}) = {soli}',
          '   ({chosen})'
        ],
        jointAllocation: 'Zusammenveranlagung: oben steht die gemeinsame Soli-Basis; angezeigt wird hier der zugeordnete Anteil {allocated}.',
        capWins: 'Cap greift',
        milderungActive: 'Milderungszone aktiv'
      },
      steuerGesamt: {
        formula: [
          'Steuer gesamt (3) = festzus. ESt + Soli (2.6)',
          '   festzus. ESt entstammt der Günstigerprüfung § 31 EStG (siehe unten),',
          '   Soli wird in 2.6 separat ausgewiesen.',
          '',
          'Günstigerprüfung § 31 EStG (per Person bei Einzelveranlagung):',
          '',
          'Hintergrund: Kindergeld und Kinderfreibetrag (KFB) sind ALTERNATIVEN, sie werden NIE',
          'gleichzeitig gewährt. Während des Jahres zahlt die Familienkasse das Kindergeld bereits',
          'monatlich aus. Am Jahresende prüft das Finanzamt, welche Variante für die Familie',
          'günstiger ist:',
          '',
          '   Variante A — nur Kindergeld:',
          '      ESt        = 2.1 (ohne KFB)',
          '      Kindergeld bleibt vollständig in der Familie',
          '      → real an FA gezahlt = 2.1',
          '',
          '   Variante B — KFB + Hinzurechnung des Kindergelds:',
          '      ESt        = 2.2 (mit KFB → niedriger)',
          '      + 2.4      Kindergeld wird zur ESt HINZUGERECHNET (nicht versteuert!),',
          '                 damit es nicht zusätzlich zum KFB-Vorteil "doppelt" gewährt wird.',
          '                 Das Geld bleibt physisch in der Familie — auf der Steuerrechnung',
          '                 wird es nur "verrechnet".',
          '      → real an FA gezahlt = 2.2 + 2.4',
          '',
          'Vergleich (mathematisch äquivalent):',
          '   2.3 (= 2.1 − 2.2, Steuerersparnis durch KFB)  vs.  2.4 (Kindergeld)',
          '   Wenn 2.3 > 2.4 → KFB günstiger → festzus. ESt = 2.2 + 2.4',
          '   sonst         → Kindergeld günstiger → festzus. ESt = 2.1',
          '',
          'Wichtig: Kindergeld wird in keiner Variante als steuerpflichtiges Einkommen behandelt.',
          'In Variante B ist die "+ 2.4" lediglich die Hinzurechnung der bereits ausgezahlten',
          'Familienleistung, um Doppelförderung zu verhindern.'
        ],
        detailKfbWins: [
          'Vergleich:',
          '   2.3 KFB-Ersparnis  = {kfbSavings}',
          '   2.4 Kindergeld    = {childBenefitShare}',
          '   → KFB günstiger um {kfbDiff}',
          '',
          'Variante B (gewählt) — KFB + Hinzurechnung:',
          '   2.2 ESt mit KFB           = {est22}',
          '   + 2.4 Hinzurechnung KG    = {childBenefitShare}',
          '   = festzus. ESt           = {assessedIncomeTax}',
          '   §51a-Basis Soli/KiSt      = {zuschlagsteuerBaseIncomeTax}',
          '   + 2.6 Soli                = {soli}',
          '   + Kirchensteuer           = {kirchensteuer}',
          '   = Steuer gesamt          = {total}',
          '',
          'Vergleich zur Variante A: A hätte {est21} gekostet',
          '→ Familie spart {savings} gegenüber Variante A.',
          '',
          'Hinweis: Die {childBenefitShare} Kindergeld bleiben physisch im Konto.',
          'Sie werden hier nur in der Steuerrechnung verrechnet, NICHT versteuert.'
        ],
        detailKindergeldWins: [
          'Vergleich:',
          '   2.3 KFB-Ersparnis  = {kfbSavings}',
          '   2.4 Kindergeld    = {childBenefitShare}',
          '   → Kindergeld günstiger um {kgDiff}',
          '',
          'Variante A (gewählt) — nur Kindergeld:',
          '   2.1 ESt ohne KFB          = {est21}',
          '   = festzus. ESt           = {assessedIncomeTax}',
          '   §51a-Basis Soli/KiSt      = {zuschlagsteuerBaseIncomeTax}',
          '   + 2.6 Soli                = {soli}',
          '   + Kirchensteuer           = {kirchensteuer}',
          '   = Steuer gesamt          = {total}',
          '',
          'Kindergeld {childBenefitShare} bleibt vollständig in der Familie',
          '(keine Hinzurechnung, da kein KFB beansprucht wurde).'
        ],
        notes: {
          kfbWinsBadge: 'KFB günstiger → 2.2 + 2.4 = {est22} + {kg}',
          kindergeldWinsBadge: 'Kindergeld günstiger → nimmt 2.1 (Kindergeld {kg} bleibt)'
        }
      },
      bruttoeinnahmen: {
        formula: [
          'Bruttoeinnahmen = Brutto-Lohn + Abfindung + ALG I + Mieteinnahmen (V&V) + weitere steuerliche Einkünfte/Verluste + Kindergeld-Anteil',
          '',
          '   Brutto-Lohn       — alte + neue Tätigkeit (vor SV/Steuer)',
          '   Abfindung         — einmalig im Auszahlungsjahr (§ 34 EStG: Fünftelregelung nur steuerlich)',
          '   ALG I             — Auszahlung der Agentur für Arbeit (steuerfrei, ProgrV § 32b)',
          '   Mieteinnahmen     — V&V netto (vereinfacht)',
          '   Weitere Einkünfte — steuerlich geklärter Nettobetrag; negativ bei bestätigtem abzugsfähigem Verlust',
          '   Kindergeld-Anteil — Hälfte je Elternteil ({kindergeldHalfMonthlyPerChild} × 12 × Kinderzahl)',
          '',
          'Hinweis: Kindergeld wird hier als Cash-Zufluss berücksichtigt — unabhängig davon,',
          'ob steuerlich KFB oder Kindergeld günstiger war (siehe Gruppe 3).'
        ],
        detail: [
          'Brutto-Lohn        = {brutto}',
          'Abfindung          = {abfindung}',
          'ALG I              = {alg}',
          'Mieteinnahmen V&V  = {vuv}',
          'Weitere Eink./Verl.= {other}',
          'Kindergeld-Anteil  = {kindergeld}',
          '',
          '→ Bruttoeinnahmen  = {sum}'
        ]
      },
      nettoEinkommen: {
        formula: [
          'Netto-Einkommen = Bruttoeinnahmen − (Sozialabgaben + Steuer gesamt + Spenden)',
          '',
          'Dies ist ein vereinfachter wirtschaftlicher Jahres-Netto-Betrag.',
          'Steuerliche Netto-Einkünfte oder Verluste können AfA und andere nicht zahlungswirksame Positionen enthalten;',
          'der Wert ist deshalb nicht zwingend der reale Kontostand am Jahresende.',
          'Familien-Netto = Summe aus Benutzer + Ehepartner.'
        ],
        detail: [
          'Zuflüsse           = {zuflusse}',
          '   Brutto-Lohn      {brutto}',
          '   Abfindung        {abfindung}',
          '   ALG I            {alg}',
          '   V&V              {vuv}',
          '   Weitere Einkünfte {other}',
          '   Kindergeld       {kindergeld}',
          '',
          'Abflüsse           = {abflusse}',
          '   Sozialabgaben    {sv}',
          '   Steuer gesamt    {steuer}',
          '   Spenden          {spenden}',
          '',
          '→ Netto = {zuflusse} − {abflusse} = {netto}'
        ]
      }
    }
  }
} as const;
