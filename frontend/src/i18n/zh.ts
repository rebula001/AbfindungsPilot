// 中文文案集合：键结构与 de.ts 完全对应
// 涉及德国税法 / 社保的专有名词（§ 32a EStG、ALG I、Soli、KFB、KV/PV/RV/ALV、GKV/PKV、zvE、ProgrV、Fünftelregelung 等）
// 一律保留德文/缩写，并以中文括注，便于在德国税务语境中精确对应。
export default {
  app: {
    name: '离职补偿指南',
    logoAlt: '离职补偿指南图表标'
  },
  nav: {
    input: '数据输入',
    calculation: '计算过程',
    chart: '图表',
    menuLabel: '主菜单：数据输入、计算过程、图表'
  },
  layout: {
    showInputPanel: '展开「数据输入」',
    hideInputPanel: '收起「数据输入」',
    showCalculationPanel: '显示「计算过程」',
    showChartPanel: '显示「图表」'
  },
  emptyState: {
    title: '尚未保存任何数据',
    intro: '要查看您的个人计算结果，请按以下步骤操作：',
    step1: '在左侧打开「数据输入」面板。',
    step2: '填写您的个人信息和财务数据。',
    step3: '点击「保存数据」——计算过程和图表会立即出现。',
    disclaimerTitle: '重要法律提示',
    disclaimerBody:
      '本应用<strong>免费</strong>提供，仅用于<strong>非约束性的参考</strong>。所有计算均为基于 {taxYear} 年德国税法的简化估算，<strong>不能代替税务、法律或财务咨询</strong>。我们对结果的准确性、完整性或时效性<strong>不承担任何责任</strong>——尤其是因使用本结果而产生的任何经济损失。如需具有约束力的结论，请咨询<strong>税务顾问 (Steuerberater)</strong> 或您所在的税务局 (Finanzamt)。<br><br><strong>数据隐私：</strong>您输入的所有数据仅保存在本地浏览器缓存中（3 小时），任何时候都不会上传到任何服务器。'
  },
  workspace: {
    sections: {
      basic: '基础数据',
      income: '收入与支出'
    }
  },
  form: {
    yes: '是',
    no: '否',
    submit: '保存数据',
    reset: '重置',
    requiredField: '必填项',
    savedToastSummary: '数据已保存',
    savedToastDetail: '您输入的数据已保存到本地浏览器缓存，仅用于本地计算。不会上传任何个人数据到服务器。缓存有效期 3 小时。',
    resetToastSummary: '缓存已清除',
    resetToastDetail: '本地缓存已清空，所有字段已恢复为默认值。',
    familyType: '家庭状况',
    familyTypeSingle: '单身 (Single)',
    familyTypeFamily: '家庭 (Familie)',
    spouseSection: '配偶 (Ehepartner)',
    taxClassOwn: '您的工资税等级 (Steuerklasse)',
    taxClassFactor: '工资税卡上的因子 (Faktor)',
    taxClassFactorAriaLabel: '关于因子的提示（IV 类带因子）',
    taxClassFactorTooltip:
      '<p>工资税等级 <strong>IV mit Faktor</strong>（带因子的 IV 类）中的<strong>因子 (Faktor)</strong> 把双方配偶的<strong>每月工资税预扣额 (Lohnsteuer-Vorauszahlung)</strong> 在全年中更公平地分摊。</p><p><strong>说明：</strong>本应用计算的是<strong>年度所得税 (Jahres-Einkommensteuer)</strong> 的核定 (Veranlagung)，并不是月工资税。因此该因子<strong>不会</strong>影响最终结果——这里仅为参考，不会传入计算引擎。</p>',
    taxClassInfoAriaLabel: '关于工资税等级的提示',
    churchTax: '是否缴纳教会税 (Kirchensteuer)',
    churchTaxInfoAriaLabel: '关于教会税的提示',
    federalState: '您所在的联邦州 (Bundesland)',
    federalStatePlaceholder: '选择联邦州',
    healthInsurance: '医疗保险 (Krankenversicherung)',
    healthInsuranceInfoAriaLabel: '关于医疗保险的提示',
    healthInsuranceRate: '医疗保险费率',
    healthInsuranceRateInfoAriaLabel: '关于医疗保险费率的提示',
    baseHealthInsuranceRate: '一般保险费率 (Allgemeiner Beitragssatz)',
    privateHealthInsuranceAnnual: '私人医疗保险费 / 年',
    privateCareInsuranceAnnual: '私人护理保险费 / 年',
    privateInsuranceDeductibleAriaLabel: '关于可抵扣金额的提示',
    hasChildren: '是否有子女？',
    careInsuranceInfoAriaLabel: '关于护理保险 (Pflegeversicherung) 的提示',
    childrenUnder25: '25 岁以下子女人数',
    singleParentRelief: '您是单亲抚养人吗？',
    singleParentReliefAriaLabel: '关于单亲减负额 (Entlastungsbetrag) 的提示',
    childAllowance: '子女免税额 (Kinderfreibetrag, KFB)',
    childAllowanceInfoAriaLabel: '关于 KFB 的提示',
    childBenefitMonthlyPerChild: '儿童金 (Kindergeld) 每月每个孩子',
    childBenefitInfoAriaLabel: '关于 Kindergeld 的提示',
    age: '您的年龄',
    pensionInsurance: '养老保险 (Rentenversicherung)',
    pensionInsuranceInfoAriaLabel: '关于养老保险的提示',
    unemploymentInsurance: '失业保险 (Arbeitslosenversicherung)',
    unemploymentInsuranceInfoAriaLabel: '关于失业保险的提示',
    hasNewJob: '已找到新工作',
    hasNewJobAriaLabel: '关于「已找到新工作」选项的提示',
    hasNewJobTooltip:
      '<p><strong>启用</strong>：新工作的开始日期与月度毛工资视为<strong>固定值</strong>。计算和图表只使用这两个值（一条直线，而不是扫描）。计算视图中的滑块会被锁定。</p><p><strong>未启用</strong>：尚无具体的工作。系统会基于<strong>工资带宽</strong>（最小 / 最大 / 步长）和失业开始后的 17 个月进行扫描；图表上每一档工资为一条曲线，计算视图允许任意组合试算。</p>',
    salaryRangeSection: '工资带宽 (Sweep，用于图表)',
    salaryRangeSectionAriaLabel: '关于工资带宽的提示',
    salaryRangeSectionTooltip:
      '<p>这三个值（<strong>最小</strong>、<strong>最大</strong>、<strong>步长</strong>）会生成一组新工作可能的<strong>月毛工资</strong>—— 例如 5.000 €、5.500 €、…、8.000 €。</p><ul><li><strong>用途：</strong>每个值在<strong>图表</strong>中绘制为一条独立颜色的曲线，并在<strong>计算视图</strong>中作为可选档位。</li><li><strong>部分月：</strong>如果不是月初入职，首月工资按日历天数估算；真实雇主工资单可能因合同或Tarifvertrag而不同。</li><li><strong>规则：</strong>最多生成 <strong>7 档</strong>。如果 (Max − Min) / 步长 > 6，步长会自动向上调整。</li><li><strong>原因：</strong>折线图中超过 7 条线视觉上几乎无法区分；同时调色板基于 7 种区分度高的彩虹色（红 · 橙 · 黄 · 绿 · 青 · 蓝 · 紫）。</li></ul><p>提示：要更精细的分辨率，请缩小带宽 (Max − Min)；要更宽的概览，请增大步长。</p>',
    expectedMonthlySalaryMin: '最低月工资',
    expectedMonthlySalaryMax: '最高月工资',
    expectedMonthlySalaryStep: '步长',
    newJobStartDate: '新工作开始日期',
    newJobMonthlySalary: '新工作月毛工资',
    newJobMonthlySalaryAriaLabel: '关于月毛工资和部分月计算的提示',
    newJobMonthlySalaryTooltip:
      '<p>请输入完整月份约定的<strong>月毛工资</strong>。</p><p>如果新工作在月中开始，App 按日历天数估算部分月工资：<strong>月毛工资 × 有工资权利的日历天数 ÷ 当月日历天数</strong>。例如 6 月 22 日开始、月薪 6.000 €：6.000 € × 9 ÷ 30 = 1.800 €。</p><p><strong>重要：</strong>德国私人劳动关系并不存在适用于所有雇主的统一部分月工资公式。劳动合同、Tarifvertrag 或企业工资核算可能按实际工作日计算，因此真实工资单可能不同。</p><p>社保部分月会另外按照实际 SV-Tage 处理，相应 BBG 按年度 BBG × SV 天数 ÷ 360 折算。</p>',
    oldEmploymentSection: '旧劳动关系与 Abfindung',
    unemploymentSection: '失业金 (Arbeitslosengeld)',
    unemploymentHealthInsuranceSection: '失业期间的医疗与护理保险',
    unemploymentHealthInsuranceSectionAriaLabel: '关于失业期间医疗和护理保险的说明',
    unemploymentHealthInsuranceSectionTooltip:
      '<p><strong>每一个保险过渡期都应单独确认。</strong></p><ol><li><strong>正常领取 ALG I：</strong>法定医保通常由 BA 承担。</li><li><strong>只有 Sperrzeit：</strong>原则上不会自动导致自付；如果同时存在 §158 Ruhezeit，则按 Ruhezeit 处理。</li><li><strong>§158 Ruhezeit：</strong>如果不能加入 Familienversicherung、没有其他强制保险或其他机构承担，就应立即联系 Krankenkasse，并可能需要自付。</li><li><strong>ALG I 已结束、被拒绝或中断：</strong>没有新工作、Familienversicherung、Jobcenter 或其他保障时，可能需要 freiwillige GKV/PV 自付。</li><li><strong>Familienversicherung：</strong>持续收入和 Abfindung 可能暂时阻止免费家庭保险，必须取得 Krankenkasse 的书面确认。</li><li><strong>PKV：</strong>适用单独规则，本 App 的这组 GKV 估算不计算 BA 对 PKV 的补贴。</li></ol><p><strong>计算模型：</strong>月额依据 <strong>BKK firmus 2026</strong> 费率表：KV 优惠费率 14.0% + Zusatzbeitrag 2.18%，加法定 PV 费率，最低核算基数 {minimumVoluntaryKvAssessmentMonthly}，最高为 KV/PV-BBG {bbgKvPvMonthly}。未遵守正常解约通知期并存在 §158 Ruhezeit 时，才在该 Ruhezeit 内把 Abfindung 的工资补偿部分按最后月工资纳入。ALG I 结束后不会重新使用旧工资，只按当前医保应计收入计算，并至少采用法定最低基数。</p><p>App 不会对保险身份、Familienversicherung 或最终保费作出具有约束力的决定。请让 Krankenkasse 书面确认自付的起止日期和金额。后续模型年份在官方参数加入前暂沿用 2026 数值。</p><p><strong>ALV：</strong>普通失业期间不会自动产生个人 ALV 缴费；自愿失业保险不在计算范围内。</p><p><a href="https://www.bkk-firmus.de/fileadmin/user_upload/mitglied/Beitragstabelle_2026_freiwillig_Versicherte.pdf" target="_blank" rel="noopener noreferrer">BKK firmus 2026 freiwillig Versicherte 费率表</a></p><p><a href="https://www.arbeitsagentur.de/datei/merkblatt-fuer-arbeitslose_ba036520.pdf" target="_blank" rel="noopener noreferrer">联邦劳动局《失业人员手册》</a></p>',
    abfindungGross: 'Abfindung（解约金，毛额）',
    unemploymentDate: '失业开始日期',
    possibleSeverancePaymentDates: 'Abfindung 可能的发放日期',
    possibleSeverancePaymentDatesAriaLabel: '关于可能发放日期的提示',
    possibleSeverancePaymentDatesTooltip:
      '<p>由<strong>失业开始日期</strong>推导得出 —— 应用会比较两种发放时点的税负：</p><ul><li><strong>同年发放</strong>（失业当月 15 日）：Abfindung 与当年工资叠加 → 累进效应更强。</li><li><strong>次年发放</strong>（1 月 15 日）：次年的 zvE（应税所得）通常较低 → <strong>Fünftelregelung（五分之一规则，§ 34 EStG）</strong>效果更好。</li></ul>',
    oldEmployerIncomeCurrentYear: '原雇主毛工资合计（当年）',
    oldEmployerIncomeCurrentYearAriaLabel: '关于原雇主毛工资的提示',
    oldEmployerIncomeCurrentYearTooltip:
      '<p>失业当年从原雇主获得的<strong>毛工资 (Bruttoarbeitslohn)</strong> 总额 —— 区间为 <strong>1 月 1 日至失业开始前一天</strong>。</p><p>例：失业开始于 {exampleUnemploymentDateIso} → 此处填入 {exampleOldJobStartIso} 至 {exampleOldJobEndIso} 的毛工资（含休假/圣诞补贴，不含 Abfindung）。</p><p>如果没有启用“使用实际社会保险缴费”，App 会根据工资总额和实际 SV-Tage 估算雇员社保。完整月按 30 天，最后一个部分月按实际日历天数计算。</p>',
    useActualSocialInsurance: '输入实际社保缴费',
    actualSocialInsuranceAriaLabel: '关于输入实际雇员社保累计值的说明',
    actualSocialInsuranceTooltip:
      '<p><strong>重要：</strong>每一项保险都必须填写<strong>雇员承担部分的累计总和</strong>。旧工作填写从当年 1 月 1 日至失业开始前一天的总和；配偶填写 App 所计算完整年度的总和。这里不是填写某一个月的单月扣款。</p><p><strong>关闭：</strong>App 根据毛工资、法定雇员费率和按时间折算的 BBG 估算 KV、PV、RV 和 ALV。例如从 08 月 08 日开始失业，会采用 7 × 30 + 7 = 217 个 SV-Tage。但一次性奖金、工资变化或特殊核算仍可能造成偏差。</p><p><strong>开启：</strong>请从失业前最后一张工资单或 Lohnsteuerbescheinigung 中读取<strong>年度累计 / Jahressumme 雇员承担部分</strong>。不要填写 Arbeitgeberanteil。四项输入只替换旧工作或配偶持续工作的社保估算；所得税和现金流仍使用毛工资总额。</p><p>如果是私人医疗保险，此选项不显示，继续使用单独的年度私人医疗和护理保险输入。</p>',
    healthInsuranceEmployeeAnnual: '医疗保险 KV-AN',
    careInsuranceEmployeeAnnual: '护理保险 PV-AN',
    pensionInsuranceEmployeeAnnual: '养老保险 RV-AN',
    unemploymentInsuranceEmployeeAnnual: '失业保险 ALV-AN',
    lastMonthlyGrossBeforeUnemployment: '失业前最后一个月毛工资',
    lastMonthlyGrossBeforeUnemploymentAriaLabel: '关于失业前最后月工资的提示',
    lastMonthlyGrossBeforeUnemploymentTooltip:
      '<p>该月工资<strong>只用于</strong>计算未遵守雇主正常解约通知期、并存在 §158 Ruhezeit 时，Abfindung 工资补偿部分的医保缴费基数。</p><p>ALG I 领取结束以后，不会再次使用旧工作的最后月工资作为缴费基数；届时只考虑当前需要缴费的收入，并至少采用法定最低核算基数。</p><p>如果这里填 0 €，计算会退回使用旧工作平均月毛工资。例如 {exampleUnemploymentDateIso} 开始失业，则用 1-7 月旧工作毛工资合计除以 {exampleWorkedMonths}。</p>',
    ordinaryEmployerNoticePeriodObserved: '已遵守雇主的正常解约通知期',
    ordinaryEmployerNoticePeriodObservedAriaLabel: '关于正常解约通知期的说明',
    ordinaryEmployerNoticePeriodObservedTooltip:
      '<p><strong>开启：</strong>雇主正常解约通知期已经遵守，Abfindung 不作为工资补偿计入自愿 GKV/PV 缴费基数。</p><p><strong>关闭：</strong>如果 BA 通知中存在 §158 Ruhezeit，Abfindung 的工资补偿部分可能只在这段 Ruhezeit 内进入缴费基数。最终仍以 Krankenkasse 的书面核定为准。</p>',
    otherContributoryHealthInsuranceIncomeMonthly: '其他医保应计收入 / 月',
    otherContributoryHealthInsuranceIncomeMonthlyAriaLabel: '关于其他医保应计收入的说明',
    otherContributoryHealthInsuranceIncomeMonthlyTooltip:
      '<p>这里只填写 Krankenkasse 在 freiwillige GKV/PV 中认定的其他<strong>持续性应计收入</strong>，例如养老金、企业年金、资本收入或持续性的自雇收入。</p><p>上方 V&V 的正数会按照本人份额自动折算为月额加入。负数 V&V 在本简化模型中不会抵减其他医保收入。税务区的“其他应税收入/亏损”不会自动带入，因为它是否属于医保应计收入取决于具体情况。</p>',
    healthInsuranceDuringRuhezeitMonthly: '§158 Ruhezeit 期间 / 月',
    healthInsuranceAfterAlgMonthly: 'ALG I 结束后 / 月',
    healthInsuranceAssessmentBase: '缴费核算基数',
    healthInsuranceKvMonthly: '医疗保险',
    healthInsurancePvMonthly: '护理保险',
    healthInsuranceTotalMonthly: '每月自付合计',
    unemploymentBenefitDaily: 'ALG I（失业金）/ 日',
    unemploymentBenefitMonthly: 'ALG I（失业金）/ 月',
    unemploymentBenefitAriaLabel: '关于 ALG I 输入和计算的提示',
    unemploymentBenefitTooltip:
      '<p>请填写批准通知书 (Bewilligungsbescheid) 或联邦劳工局官方计算器给出的<strong>每日给付金额</strong>。</p><p>App 会自动显示月额，即<strong>日额 × 30</strong>。根据 § 154 SGB III，覆盖完整日历月时固定按 30 天计算；不足完整月份时按实际具有领取资格的日历天数计算，例如 08 月 05 日至 08 月 31 日为 27 天。</p><p><a href="https://www.pub.arbeitsagentur.de/start.html" target="_blank" rel="noopener noreferrer">联邦劳工局官方 ALG I 计算器</a><br><span>https://www.pub.arbeitsagentur.de/start.html</span></p>',
    alvInsuranceMonthsLast5Years: '过去 5 年缴纳失业保险的月数',
    alvInsuranceMonthsLast5YearsAriaLabel: '关于 ALG I 保险月份数的提示',
    unemploymentBenefitDurationMonths: 'ALG I 领取期限',
    unemploymentBenefitPaymentStartDate: 'BA 通知中的 ALG I 正式起付日期',
    unemploymentBenefitPaymentStartAriaLabel: '关于 ALG I 正式起付日期的说明',
    hasBenefitReductionPeriod: '封锁期 (Sperrzeit)',
    benefitReductionPeriod: 'Sperrzeit 起止日期',
    benefitReductionPeriodDays: 'Sperrzeit 总天数',
    benefitReductionDays: '领取期限减少',
    hasBenefitSuspensionPeriod: '休止期 (Ruhezeit，§ 158 SGB III)',
    benefitSuspensionPeriod: 'Ruhezeit 起止日期',
    benefitSuspensionPeriodDays: 'Ruhezeit 总天数',
    rentalIncomeSection: '出租与租赁 (Vermietung & Verpachtung, V&V)',
    rentalIncomeYearly: '租金收入 / 年（净额）',
    rentalIncomeYearlyAriaLabel: '关于租金收入的提示',
    rentalIncomeYearlyTooltip:
      '<p>这里不是填写收到的租金总额，而是填写已经计算完成的<strong>出租与租赁年度税务净收入</strong>：相关收入减去税务上允许扣除的 Werbungskosten，例如贷款利息、AfA 折旧、维修费、不可转嫁的 Hausgeld、管理费和保险费。</p><p>结果可以是<strong>正数、0 或负数</strong>。例如允许扣除的费用和 AfA 超过租金收入时，结果可能为负数。重大维修或现代化改造费用能否在当年直接扣除，还是必须通过 AfA 分年处理，需要用户在输入前按照税法正确计算；App 不负责判断。</p><p>请从您的 <strong>Anlage V</strong>、Steuerbescheid 或退税软件中读取最终结果。例如 <strong>WISO Steuer</strong> 可以引导用户填写出租收入和费用，并据此生成 Anlage V。</p><p><strong>产品边界：</strong>本 App 不是报税软件，不自行计算出租收入、AfA 或 Werbungskosten。输入值会直接用于税款和 Netto 估算；由于 AfA 等项目不产生实际现金支出，App 显示的流动性可能与真实现金流不同。夫妻共同拥有房产时，数值按下方比例分配。</p>',
    sharedIncomeUserShare: '本人 / 配偶分摊比例',
    sharedIncomeSpouseShare: '配偶分摊比例',
    donationSection: '捐赠 (Spenden)',
    donationSectionAriaLabel: '关于捐赠的提示',
    donationSectionTooltip:
      '<p>对享受税收优惠的接收方的<strong>捐赠 (Spenden)</strong> 可作为特别支出 (Sonderausgaben) 抵扣（§ 10b EStG）。</p><ul><li><strong>抵扣上限</strong>：最多<strong>总收入额 (Gesamtbetrag der Einkünfte) 的 20 %</strong> 或营业额、工资合计的 4 ‰。</li><li>未被采计的金额可结转至以后年度。</li><li><strong>对政党的捐赠</strong>另行处理（§ 34g EStG）。</li></ul>',
    donationYearly: '捐赠 / 年',
    sharedDonationUserShare: '本人 / 配偶分摊比例',
    sharedDonationSpouseShare: '配偶分摊比例',
    spouseGrossIncomeYearly: '配偶毛收入 / 年',
    otherIncomeYearly: '其他应税收入 / 可抵扣亏损',
    otherIncomeYearlyAriaLabel: '关于其他应税收入和可抵扣亏损的说明',
    otherIncomeYearlyTooltip:
      '<p>请填写已经计算完成的<strong>年度税务净额</strong>：正数表示其他应税收入，负数表示已经确认可以在本年度抵扣的税务亏损。该数值会同时增加或减少 App 中的应税所得和简化 Netto 现金流。</p><p><strong>可能的情况：</strong></p><ul><li>已经计算好的自由职业或自雇净收益/亏损；</li><li>已经计算好的营业净收益/亏损；</li><li>养老金或其他定期收入中已经确定的应税部分；</li><li>其他已经最终计算并按普通所得税率计税的净额。</li></ul><p><strong>不要填写：</strong>日常生活费、购物、贷款本金偿还或其他私人支出；已经在上方填写的工资、Abfindung、ALG I、出租净收入或捐赠；通常适用 Abgeltungsteuer 的资本收入；尚未由退税软件、Steuerbescheid 或税务顾问确认可在本年度抵扣的 Verlustvortrag，或受特殊亏损抵扣限制的项目。</p><p><strong>产品边界：</strong>App 不判断具体收入类别或亏损抵扣规则，只应填写已经完成税务确认的最终数值。如果其中含有 AfA 等非现金项目，App 显示的流动性可能与真实现金流不同。夫妻模式下沿用上方 V&V 的本人/配偶分摊比例。</p>',
    insuranceStatutoryMandatory: '法定强制参保 (gesetzlich pflichtversichert)',
    insurancePrivate: '私人保险 (privat versichert)',
    insuranceVoluntaryStatutory: '自愿法定参保 (freiwillig gesetzlich versichert)',
    socialNotMandatory: '非法定强制参保',
    socialStatutoryMandatory: '法定强制参保',
    socialEmployerOnly: '仅雇主强制部分',
    socialEmployeeOnly: '仅雇员强制部分',
    monthsSuffix: ' 个月',
    daysSuffix: ' 天',
    taxClassFactorLabel: 'IV mit Faktor',
    taxClassInfoTitle: '德国工资税等级 (Lohnsteuerklassen)',
    taxClassInfoIntro: '工资税等级决定了每月从毛工资中预扣多少工资税。',
    taxClassInfoClasses: [
      '<strong>I</strong>: 单身、离异、长期分居',
      '<strong>II</strong>: 单亲（享有 Entlastungsbetrag 减负额）',
      '<strong>III</strong>: 已婚（主收入方）—— 配偶为 V 类',
      '<strong>IV</strong>: 已婚且双方收入相近',
      '<strong>IV mit Faktor</strong>: 已婚，按因子在月度间更公平分摊',
      '<strong>V</strong>: 已婚（低收入方）—— 配偶为 III 类',
      '<strong>VI</strong>: 第二份及以上工作'
    ],
    healthInsuranceInfoTooltip:
      '<p><strong>法定医疗保险 (gesetzliche Krankenversicherung, GKV)</strong> 是雇员低于<strong>年工资上限 (Jahresarbeitsentgeltgrenze, JAEG)</strong> 时的强制保险 —— {taxYear} 年为 {jaegYearly} 毛额/年（§ 6 Abs. 1 Nr. 1 SGB V）。长期高于此线者可转入<strong>私人医疗保险 (PKV)</strong> 或自愿留在 GKV。</p><p><strong>法定强制参保</strong>：JAEG 以下雇员的标准方案 —— 雇主与雇员各承担一半。</p><p><strong>自愿法定参保</strong>：JAEG 以上仍留在 GKV（如转回者、自雇者）。</p><p><strong>私人保险</strong>：PKV 替代 GKV；保费视风险与方案而定，雇主补贴最多为 GKV 最高保费的一半。</p>',
    churchTaxInfoTooltip:
      '<p>教会税在 Bayern / Baden-Württemberg 通常为所得税核算基数的 <strong>{kistRateByBw}</strong>，其他州通常为 <strong>{kistRateOther}</strong>。</p><p>有子女时，App 对 Soli / Kirchensteuer 使用 <strong>§ 51a EStG</strong> 下的核算基数：考虑 Kinderfreibetrag 后的 Einkommensteuer，不包含 Kindergeld 加回。</p><p><strong>家庭模式：</strong>App 默认夫妻双方的教会税状态相同；不单独建模“只有一方缴纳教会税”的情况。</p>',
    healthInsuranceRateInfoTooltip:
      '<p><strong>GKV 保险费率</strong>由两部分组成：</p><ul><li><strong>一般费率：{kvGeneralRate}</strong>（§ 241 SGB V）—— 固定，雇主与雇员各负担一半。</li><li><strong>各保险公司额外保费 (Zusatzbeitrag)</strong>（§ 242a SGB V）—— 各家保险公司自行制定。{taxYear} 年平均约 {kvAverageAdditionalRate}；请填写您所在保险公司的具体值。自 2019 年起也由双方平摊。</li></ul><p>雇员部分 = ({kvGeneralRate} + Zusatzbeitrag) ÷ 2，并受核算上限 (Beitragsbemessungsgrenze, BBG) 限制（{taxYear}: {bbgKvPvMonthly}/月）。</p>',
    careInsuranceInfoTooltip:
      '<p><strong>护理保险 (Pflegeversicherung) {taxYear}</strong>：核算工资在 BBG（{bbgKvPvMonthly}/月）以内的部分，费率为 {pvTotalWithChild}（无子女者 {pvChildlessTotal}）。</p><p>雇主与雇员各负担一半（雇员通常 {pvEmployeeWithChild}），萨克森州除外：萨克森州雇员费率为 {pvEmployeeWithChildSachsen}。无子女者额外的 {pvChildlessSurcharge} 附加费<strong>不</strong>由雇主分担。</p><p>25 岁以下子女可减轻雇员负担：免除无子女附加费；自第 2 个孩子起每增加一个孩子，PV 缴费率降低 {pvChildDiscount}（最多 {pvChildDiscountMaxChildren} 个孩子）。</p>',
    privateInsuranceDeductibleTooltip:
      '<p>仅私人 KV/PV 的<strong>基础部分 (Basisanteil)</strong> 可作为 Sonderausgabe 抵扣。</p><p>舒适和可选项目不在抵扣范围内。</p><p><strong>关于失业期的简化说明：</strong>领取 ALG I 期间，联邦劳工局 (BA) 会为 PKV 投保人提供最高相当于虚拟 GKV 缴费的补贴（§ 174 SGB III）—— 因此您此处填写的基础部分在失业月份事实上大部分会被覆盖。本应用仍然按全年基础保费计算，不扣除 BA 补贴。这会略微高估「躺平」情景下的 PKV 成本，从而让 Netto 结果偏向保守（倾向于「找新工作更划算」）。</p>',
    singleParentReliefTooltip:
      '<p><strong>§ 24b EStG</strong>：仅当至少一个有 Kindergeld 或 Kinderfreibetrag 资格的孩子属于您的家庭，并且您没有和另一名成年人成立共同生活家庭时适用。</p><p>{taxYear} 年：第一个孩子 <strong>{singleParentBase}</strong>，每增加一个孩子再加 <strong>{singleParentAdditionalChild}</strong>。只有您在这里确认符合条件时，App 才会把该金额纳入计算。</p>',
    childAllowanceInfoTooltip:
      '<p><strong>子女免税额 (Kinderfreibetrag, KFB + BEA = {kfbFullPerChild} / 子女, {taxYear})</strong> 在「优惠核查 (Günstigerprüfung)」中替代 Kindergeld。</p><p>0,5 = 父母各一半，1,0 = 全部转移到此人。</p><p><strong>说明：</strong>本应用目前在 Einzelveranlagung（单独核定）下始终按<strong>父母各一半</strong>处理，在 Zusammenveranlagung（共同报税）下使用<strong>整额 KFB</strong>。其他转移情形（§ 32 Abs. 6 EStG）<strong>暂不</strong>纳入计算，仅供参考。</p>',
    childBenefitInfoTooltip:
      '<p><strong>Kindergeld（儿童金）</strong> {taxYear}: 每个孩子 {kindergeldMonthlyPerChild}/月 (= {kindergeldYearlyPerChild}/年)。</p>',
    pensionInsuranceInfoTooltip:
      '<p><strong>法定养老保险 (gesetzliche Rentenversicherung)</strong> 是德国社保体系的一支，主要为雇员提供养老保障。</p><p>德国原则上<strong>强制参保</strong>。例外包括公务员、法官、军人及其他公共机构雇员，以及许多自雇者（通过 Versorgungswerk 或私人养老金独立保障）。</p><p><strong>强制参保</strong>：雇员标准方案 —— 雇员部分从毛工资中预扣。</p><p><strong>非强制参保</strong>：公务员、无 RV 义务的自雇者 —— 无雇员缴费。</p>',
    unemploymentInsuranceInfoTooltip:
      '<p><strong>失业保险 (Arbeitslosenversicherung)</strong> 在求职期间提供收入保障，并资助联邦劳工局的咨询与中介服务。</p><p>原则上对所有受雇人员<strong>强制参保</strong>；例外包括自雇者及在欧盟以外地区受雇者。</p><p><strong>{taxYear} 年费率：{alvTotalRate}</strong>（应税毛工资）—— 雇主与雇员各负担一半（各 {alvEmployeeRate}）。</p><p><strong>强制参保</strong>：雇员标准方案。</p><p><strong>非强制参保</strong>：如公务员、自雇者 —— 无 ALG I 领取权。</p>',
    alvInsuranceMonthsLast5YearsTooltip:
      '<p>根据 <strong>§ 147 SGB III</strong>，ALG I 领取期限取决于年龄，以及过去 5 年内缴纳失业保险的<strong>累计</strong>月份数。</p><p>这些月份<strong>不要求连续</strong>，中间可以有间断；关键是累计月数。同时，基本领取权还需要满足 Anwartschaftszeit（通常为过去 30 个月内至少 12 个月）。</p>',
    unemploymentBenefitDurationTooltip:
      '<p>这里显示的是根据 <strong>§ 147 SGB III</strong> 由年龄和保险月份确定、尚未扣除 Sperrzeit 的原始 ALG I 领取期限。</p><ul><li>12 / 16 / 20 / 24 个保险月 → 6 / 8 / 10 / 12 个月 ALG I</li><li>满 50 岁 + 30 个保险月 → 15 个月</li><li>满 55 岁 + 36 个保险月 → 18 个月</li><li>满 58 岁 + 48 个保险月 → 24 个月</li></ul><p>根据 § 339 SGB III，一个法定领取月按 30 个日历日折算。启用 Sperrzeit 后，减少的领取天数会在下方单独显示并从计算中扣除。</p>',
    unemploymentBenefitPaymentStartTooltip:
      '<p>请从联邦劳工局 (BA) 的通知书中填写<strong>首个正式给付日</strong>，即通知书认定从这个日历日开始存在可支付的 ALG I 权利。</p><p>这里<strong>不是</strong>填写钱实际汇入银行账户的日期。App 会从所选日期开始计算 ALG I。</p><p>下方输入的 Sperrzeit / Ruhezeit 用于减少领取期限和估算 GKV/PV，不会再次叠加到这个起付日期上；但正式起付日必须晚于所填 Sperrzeit 和 Ruhezeit 中较晚的结束日期。</p>',
    benefitReductionPeriodTooltip:
      '<p>请在一个日历组件中选择 BA 通知书所列的 <strong>Sperrzeit 第一天和最后一天</strong>，首尾两天都计入。例如 07 月 01 日至 09 月 22 日共 84 个日历日。</p><p>App 原则上按 Sperrzeit 的实际天数减少领取期限。恰好为 <strong>84 天（12 周）</strong>时，会简化采用 Arbeitsaufgabe 的典型规则：根据 § 148 Abs. 1 Nr. 4 SGB III，减少值至少为原始领取期限的四分之一。例如原领取期限 12 个月即 360 天，则减少 90 天而不是 84 天。</p><p><strong>Sperrzeit 和 Ruhezeit 可以重叠</strong>，不会先后相加。只有 Sperrzeit 时通常仍有 GKV/PV 强制保险；如果同时存在 Ruhezeit，该保障不适用。具体起止日期和最终减少天数以 BA 决定为准。</p>',
    benefitSuspensionPeriodTooltip:
      '<p>请在一个日历组件中选择 BA 通知书确定的 <strong>§ 158 SGB III Ruhezeit 第一天和最后一天</strong>，首尾两天都计入。</p><p>Ruhezeit 可以与 Sperrzeit 同时运行，两段时间<strong>不会先后执行</strong>。Ruhezeit 会推迟 ALG I 支付，但本身不减少领取期限。</p><p>§158 Ruhezeit 期间不存在由联邦劳工局承担的强制医保。App 因此把这段日期纳入简化 GKV/PV 自付估算。最终能否使用 Familienversicherung、是否需要 freiwillige GKV，以及保险公司实际核定的金额，仍需向 Krankenkasse 确认。</p>'
  },
  validation: {
    newJobBeforeUnemployment: '新工作开始日期不得早于失业开始日期。',
    algPaymentStartBeforeUnemployment: 'ALG I 正式起付日期不得早于失业开始日期。',
    sperrzeitEndBeforeStart: 'Sperrzeit 结束日期不得早于开始日期。',
    sperrzeitBeforeUnemployment: 'Sperrzeit 不得早于失业开始日期。',
    algPaymentStartNotAfterSperrzeit: 'ALG I 正式起付日期必须晚于 Sperrzeit 结束日期。',
    ruhezeitEndBeforeStart: 'Ruhezeit 结束日期不得早于开始日期。',
    ruhezeitBeforeUnemployment: 'Ruhezeit 不得早于失业开始日期。',
    algPaymentStartNotAfterRuhezeit: 'ALG I 正式起付日期必须晚于 Ruhezeit 结束日期。',
    ruhezeitRequiresShortenedNoticePeriod: '§158 Ruhezeit 与“已遵守正常解约通知期”的选择相矛盾，请检查 BA 通知或开关。',
    benefitReductionExceedsDuration: '领取期限减少值（{days} 天）超过原始 ALG I 领取期限（{durationDays} 天），请调整输入。',
    actualSocialInsuranceRequired: '请至少填写一项年度累计雇员社保金额，或者关闭精确输入。'
  },
  views: {
    chart: {
      title: '图表'
    }
  },
  chart: {
    szenario: {
      title: 'Zusammenveranlagung（共同报税）下两年净收入',
      description:
        '折线图：按照新工作准确开始日期，对比两个税务年度的家庭 Netto 总额（按基础数据中的工资带宽进行 Sweep）。<strong>横轴第一个点就是失业开始当天：</strong>如果同一天开始新工作，则 ALG I 为 0 天；开始工作的部分首月工资按日历天数估算。从第二个点开始使用下一个月的 1 日，之后依次使用每个月 1 日，代表从完整工资月开始工作。ALG I 均计算至新工作开始前一天。<br><strong>提示：</strong>将鼠标悬停在某个点上查看明细（Δ 相对躺平、额外工作月数、每月 Ø）。点击图下方按钮可隐藏/显示某条曲线。',
      xAxis: '新工作开始日期',
      yAxis: 'Netto（两年）'
    },
    szenarioSplit: {
      title: 'getrennte Veranlagung（分开报税）下两年净收入',
      description:
        '同上，但每人单独按基础税表 § 32a EStG 计税（分开报税 § 26a EStG）。<br><strong>提示：</strong>将鼠标悬停在数据点上查看明细；用图下方按钮隐藏/显示曲线。',
      xAxis: '新工作开始日期',
      yAxis: 'Netto（两年）'
    },
    szenarioSingle: {
      title: '两年净收入',
      description:
        '折线图：按照新工作准确开始日期，对比两个税务年度的 Netto 总额（按基础数据中的工资带宽进行 Sweep）。<strong>横轴第一个点就是失业开始当天：</strong>如果同一天开始新工作，则 ALG I 为 0 天；开始工作的部分首月工资按日历天数估算。从第二个点开始使用下一个月的 1 日，之后依次使用每个月 1 日，代表从完整工资月开始工作。ALG I 均计算至新工作开始前一天。<br><strong>提示：</strong>将鼠标悬停在某个点上查看明细（Δ 相对躺平、额外工作月数、每月 Ø）。点击图下方按钮可隐藏/显示曲线。',
      xAxis: '新工作开始日期',
      yAxis: 'Netto（两年）'
    },
    legend: {
      auszahlungPrefix: '发放',
      referenceLabel: '躺平 (Liegenbleiben，参照线)'
    },
    diff: {
      differenz: '差额',
      maximum: '最大值'
    },
    tooltip: {
      diffVsLiegen: 'Δ 相对躺平: {amount}',
      extraMonths: '额外工作: {months} 个月',
      perMonth: '每多工作一个月 Ø: {amount} ({verdict})',
      perMonthVerdict: {
        negative: '不划算',
        low: '吸引力很低 (< 2.500 €)',
        mid: '一般 (2.500 – 3.000 €)',
        high: '明显划算 (≥ 3.000 €)'
      }
    },
    summary: {
      heading: '对比：找新工作 vs. 躺平',
      referenceIntro:
        '灰线（共同报税 {jointValue}，分开报税 {splitValue}）显示：本人自失业开始持续保持失业、Abfindung 在次年 ({payDateFolgejahr}) 才发放时，两年的家庭 Netto。所有彩色曲线代表「找新工作」—— 在灰线上方表示找新工作 Netto 更优，下方则相反。',
      referenceIntroSingle:
        '灰线 ({value}) 显示：本人自失业开始持续保持失业、Abfindung 在次年 ({payDateFolgejahr}) 才发放时，两年的 Netto 收入。所有彩色曲线代表「找新工作」—— 在灰线上方表示找新工作 Netto 更优，下方则相反。',
      bestPerMonth:
        '{veranlagungLabel}下的最佳选择：开始日期 {start}，月毛工资 {gross}，Abfindung 发放 {payDate} —— 即 <strong>{perMonth} / 每多工作一个月</strong>（{verdict}）。{months} 个月的额外工作可多得家庭 Netto {delta}（合计 {netto}）。',
      bestPerMonthSingle:
        '最佳选择：开始日期 {start}，月毛工资 {gross}，Abfindung 发放 {payDate} —— 即 <strong>{perMonth} / 每多工作一个月</strong>（{verdict}）。{months} 个月的额外工作可多得 Netto {delta}（合计 {netto}）。',
      perMonthVerdict: {
        negative: '不划算',
        low: '吸引力很低 —— 低于全职中位数 Netto',
        mid: '一般 —— 接近全职中位数 Netto',
        high: '明显划算 —— 高于全职中位数 Netto'
      },
      veranlagungJoint: '共同报税 (Zusammenveranlagung)',
      veranlagungSplit: '分开报税 (getrennte Veranlagung)',
      insightTitle: '需要注意的点',
      insightFuenftel: 'Fünftelregelung（§ 34 EStG，五分之一规则）在发放年度的常规 zvE 较低时效果最强 —— 通常出现在长时间失业后于次年发放的情形。',
      insightProgression: '一旦再有工资收入，边际税率上移，Fünftelregelung 的优势就会缩小。',
      insightSv: '新工资还会产生 KV / PV / RV / ALV 缴费（雇员部分约 21 %，至 BBG 为止）—— 它们会进一步压缩 Netto 增量。',
      insightTimingTitle: '实操建议',
      insightTimingPayDate: '尽量把 Abfindung 安排到常规 zvE 较低的年度 —— 通常是失业开始后的次年。',
      insightTimingStart:
        '是否找新工作，Netto 优势主要取决于<strong>月毛工资</strong> —— 工资低时往往完全消失。<strong>更早开始</strong>虽然两年绝对增量更大，但通常会拉低「每多工作一个月 Ø」的数值，因为损失的 ALG 与额外的社保/税也会被计入。',
      benchmarkTitle: '「每多工作一个月 Ø」的评级（Tooltip）',
      benchmarkBody:
        '在每个数据点的 Tooltip 中，<strong>每多工作一个月 Ø</strong>（= Δ Netto ÷ 额外工作月数）按以下阈值评级：<strong>≤ 0 €</strong> 不划算 · <strong>0 – 2.500 €</strong> 吸引力很低 · <strong>2.500 – 3.000 €</strong> 一般 · <strong>≥ 3.000 €</strong> 明显划算。基准 <strong>2.500 €/月</strong>对应德国估计的<strong>全职雇员中位数 Netto</strong>（Destatis 2023 年薪资调查，全职毛中位数 ≈ 3.978 €/月，Steuerklasse I）。<strong>说明：</strong>若您的生活水准或个人参照工资更高，您的个人阈值会上移 —— 例如 5.000 €/月。该评级仅作粗略参考。'
    }
  },
  calculation: {
    pageTitle: '计算流程 ({veranlagung})',
    pageIntro:
      '逐步推导 {veranlagung} 下的所得税 (Einkommensteuer) —— 左侧是静态的「躺平 (Liegenbleiben)」方案（本人持续失业），右侧是交互式的「找新工作」方案。',
    pageDisclaimer:
      '所有计算遵循 {taxYear} 年德国税法 (EStG, SolzG, SGB V/VI/III, {taxYear} 年 BBG 条例，含通胀调整法)。由于 {y1} 与 {y2} 年度尚无单独发布的数值，相关税表、免税额和起征额均沿用 {taxYear} 年的数值。',
    scenarios: {
      liegen: '躺平 (Liegenbleiben)',
      liegenSubtitle: '本人持续失业（无新工作）',
      neue: '找新工作',
      neueSubtitle: '可变：开始日期 / 月毛工资'
    },
    sliders: {
      newJobStartDate: '新工作开始日期（本人）',
      newJobStartDateAriaLabel: '关于新工作开始日期的提示',
      newJobStartDateTooltip:
        '<p>请选择新工作的<strong>准确首个工作日</strong>。ALG I 只计算至其前一天；从新工作开始当天起，本情景不再计算 ALG I。</p><p><strong>示例：</strong>09 月 15 日开始工作 → ALG I 计算至 09 月 14 日（含）。</p><p>开始工作当月的工资按实际日历天数比例估算；社保 BBG 按实际 SV-Tage 折算。</p>',
      monthlyGrossNewJob: '新工作月毛工资（本人）',
      monthlyGrossNewJobAriaLabel: '关于月毛工资和部分月计算的提示',
      monthlyGrossNewJobTooltip:
        '<p>这里填写的是<strong>完整月份</strong>的月毛工资。月中入职时，App 按日历天数估算：月毛工资 × 有工资权利的日历天数 ÷ 当月日历天数。</p><p>真实雇主核算可能根据劳动合同、Tarifvertrag 或工作日公式有所不同。部分月社保 BBG 按法定实际 SV-Tage 计算：年度 BBG × SV 天数 ÷ 360。</p>',
      severancePaymentDate: 'Abfindung 发放日期',
      newJobFixedHint: '由「已找到新工作」输入项固定 —— Sweep 已禁用。'
    },
    veranlagungsart: {
      label: '核定方式 (Veranlagungsart)',
      separate: '分别',
      joint: '合并',
      separateLong: '分开报税 getrennte Veranlagung',
      jointLong: '共同报税 Zusammenveranlagung',
      singleLong: '单身 (Single)'
    },
    accordion: {
      year: '税务年度 {year}',
      summary: '总计 ({y1} + {y2})'
    },
    summary: {
      headline: '两年家庭 Netto',
      headlineSingle: '两年 Netto 收入',
      headlineHint: '本人 + 配偶 在 {y1} + {y2} 的合计 —— 扣除所有税款、社保和捐赠后实际到账的金额。',
      headlineHintSingle: '{y1} + {y2} 合计 —— 扣除所有税款、社保和捐赠后实际到账的金额。',
      verdictNeue: '找新工作能多带来 {amount} 家庭 Netto。',
      verdictNeueSingle: '找新工作能多带来 {amount} Netto 收入。',
      verdictLiegen: '躺平要好 {amount} —— 找新工作 Netto 更低。',
      verdictLiegenSingle: '躺平要好 {amount} —— 找新工作 Netto 更低。',
      verdictEven: '两种情景几乎等价（差额 {amount}）。',
      verdictEvenSingle: '两种情景几乎等价（差额 {amount}）。',
      perMonthDetail:
        '按额外工作量评估：<strong>{perMonth} 每多工作一个月 Ø</strong>（{verdict}）。在 {start} 至 {end} 之间额外工作 {months} 个月，合计多得 Netto {delta}。阈值（参照德国全职中位数 Netto ≈ 2.500 €）：≤ 0 € 不划算 · 0–2.500 € 吸引力很低 · 2.500–3.000 € 一般 · ≥ 3.000 € 明显划算。',
      breakdown: '各情景明细',
      breakdownJointHint:
        '提示（共同报税）：在把共同的 Festzus.-ESt + Soli 分摊给本人 / 配偶时，共同税额按各自单独的 Tarif-ESt 进行 {proportional}（按比例）分配 —— 仅用于直观展示个人列。具有法律约束力的数值是右侧的 {familySumme}。',
      colYear: '年度',
      colBrutto: '毛工资',
      colAbfindung: 'Abfindung',
      colAlg: 'ALG I',
      colSv: 'SV 缴费',
      colSteuer: '税款合计',
      colNetto: '家庭 Netto',
      colNettoSingle: 'Netto 收入',
      colSum: '{y1}+{y2} 合计',
      colDiff: 'Δ 找新工作 − 躺平',
      scenarioLiegen: '躺平',
      scenarioNeue: '找新工作'
    },
    person: {
      user: '本人',
      spouse: '配偶'
    },
    groups: {
      zvE: {
        title: '第 1 组：应税所得 (zvE) 的确定',
        legalBasis: '§ 2 EStG —— 课税范围；定义',
        incomeSection: '收入 (Einkünfte)',
        deductionSection: 'Sonderausgaben / 抵扣项'
      },
      sozialabgaben: {
        title: '第 2 组：社会保险缴费 (雇员部分)',
        legalBasis: 'SGB V/VI/XI/III —— 开启时旧工作使用实际输入的年度累计雇员部分；否则按 {taxYear} 年时间比例 BBG 估算',
        deductionSection: '缴费'
      },
      est: {
        title: '第 3 组：所得税 (单独核定 / Progressionsvorbehalt / Fünftelregelung / Günstigerprüfung) + 团结税 (Soli)',
        legalBasis: '§§ 32a Abs. 1, 32b, 34, 31, 26a EStG, §§ 1 ff. SolzG —— 配偶分开报税',
        deductionSection: '附加税',
        alternativesSection: '辅助量（明细 & 优惠核查）',
        alternativesHint:
          '这些值<strong>不</strong>直接计入结果 (3)。2.1–2.4 用于 KFB ↔ Kindergeld 的 Günstigerprüfung（§ 31 EStG，结果：2.3 > 2.4 ⇒ 2.2 + 2.4，否则 2.1）。2.5 是已包含在 2.1 中、Abfindung 部分税额的拆解（§ 34 EStG）。'
      },
      netto: {
        title: '第 4 组：每人 Netto 收入',
        legalBasis: '扣除社保、税款和捐赠后的简化年度经济净额；税务净收入或亏损可能包含非现金项目',
        incomeSection: '现金流入',
        deductionSection: '现金流出'
      }
    },
    steps: {
      grossWages: {
        title: '毛工资（旧 + 新工作）',
        legalBasis: '§ 19 EStG —— 非独立劳动所得；新工作部分月工资按日历天数估算，真实雇主工资单可能不同'
      },
      arbeitslosengeld: {
        title: 'ALG I（Progressionsvorbehalt 累进保留）',
        note: 'ALG I 免税，<strong>不</strong>计入 zvE。计算税率时，会先扣除未被工资使用掉的 Arbeitnehmer-Pauschbetrag (§ 32b Abs. 2 EStG)，剩余部分才进入 Progressionsvorbehalt。'
      },
      incomeRelatedExpenses: {
        title: 'Werbungskosten（雇员定额扣除）',
        legalBasis: '§ 9a Satz 1 Nr. 1 Buchst. a EStG —— 最高 {arbeitnehmerPauschbetrag}，但不超过工资；未用部分用于降低 § 32b 的 ALG 基数'
      },
      rentalIncomeNet: {
        title: '出租与租赁收入 (V&V)',
        legalBasis:
          '§§ 2 Abs. 2、21 EStG —— 使用用户已经计算好的、扣除 Werbungskosten 后的年度税务结果；可以为正数、0 或负数。App 不自行计算 AfA 或 Werbungskosten。'
      },
      otherIncomeNet: {
        title: '其他应税收入 / 可抵扣亏损',
        legalBasis: '使用用户已经完成税务确认的年度净额；正数和负数直接进入收入合计及简化现金流。App 不检查特殊亏损抵扣规则。'
      },
      singleParentRelief: {
        title: '单亲减负额 (Entlastungsbetrag)',
        legalBasis: '§ 24b EStG —— 第一个孩子 {singleParentBase}，每增加一个孩子 +{singleParentAdditionalChild}；仅在输入中确认符合条件时计算'
      },
      vorsorge: {
        title: 'Vorsorgeaufwendungen（养老/医疗/护理预扣，Sonderausgaben）',
        legalBasis: '§ 10 Abs. 1 Nr. 2 + 3 EStG'
      },
      spenden: {
        title: '捐赠 / Sonderausgaben-Pauschbetrag',
        legalBasis: '§§ 10b, 10c EStG —— 可扣捐赠额或 {sonderausgabenPauschbetragSingle} 定额扣除，两者取较高值'
      },
      zvE: {
        title: '应税所得 zvE（不含 KFB）',
        legalBasis: '§ 2 Abs. 5 EStG —— KFB 在 Günstigerprüfung 中才考虑'
      },
      kv: {
        title: '医疗保险 (KV-AN)',
        legalBasis: '旧工作：开启时使用输入的 KV-AN 年度累计值；否则按 min(工资, 时间比例 KV/PV BBG) × 雇员费率估算。新工作继续估算，之后可能另有自付'
      },
      pv: {
        title: '护理保险 (PV-AN)',
        legalBasis: '旧工作：开启时使用输入的 PV-AN 年度累计值；否则按 min(工资, 时间比例 KV/PV BBG) × PV 雇员费率估算；部分月按实际 SV 天数'
      },
      rv: {
        title: '养老保险 (RV-AN)',
        legalBasis:
          '旧工作：开启时使用输入的 RV-AN 年度累计值；否则按 min(工资, 时间比例 RV/ALV BBG) × {rvEmployeeRate} 估算；部分月 BBG = 年度 BBG × SV 天数 / 360'
      },
      alv: {
        title: '失业保险 (ALV-AN)',
        legalBasis:
          '旧工作：开启时使用输入的 ALV-AN 年度累计值；否则按 min(工资, 时间比例 RV/ALV BBG) × {alvEmployeeRate} 估算；部分月 BBG = 年度 BBG × SV 天数 / 360'
      },
      sozialabgabenGesamt: {
        title: '社保合计（雇员部分）',
        legalBasis: '= KV + PV + RV + ALV —— 领取 ALG I 期间个人不自付；§158 Ruhezeit 或 ALG I 结束后可能有 KV/PV 自付'
      },
      tariffIncomeTaxWithoutKFB: {
        title: '不含 KFB 的 Tarif-ESt',
        legalBasis: '基础税表 (§ 32a Abs. 1) + ALG 扣除未用 APB 后的 ProgrV (§ 32b) + Abfindung 的 Fünftelregelung (§ 34)'
      },
      tariffIncomeTaxWithKFB: {
        title: '含 KFB 半额的 Tarif-ESt',
        legalBasis: '同 2.1，但 zvE 减 {kfbHalfPerChild} / 子女（KFB 半额）'
      },
      kfbSavings: {
        title: 'KFB 半额带来的税款节省',
        legalBasis: '= 2.1 − 2.2 —— Günstigerprüfung 中的直接比较值'
      },
      childBenefitShare: {
        title: 'Kindergeld 份额（年）',
        legalBasis: '{kindergeldHalfMonthlyPerChild}/月 × 12 × 子女数 —— 父母各一半；选择 KFB 时予以加回 (§ 31 Satz 4)'
      },
      abfindungSteuer: {
        title: 'Abfindung 对应的税款',
        legalBasis: '§ 34 EStG —— Fünftelregelung 后的额外部分（拆解；已包含在 2.1 / 2.2 中）'
      },
      soli: {
        title: '团结税 Solidaritätszuschlag',
        legalBasis: '§§ 1, 3, 4 SolzG 结合 § 51a EStG —— 含 KFB 的基数；起征点 {soliSingleFreigrenze} / {soliJointFreigrenze}'
      },
      steuerGesamt: {
        title: '税款合计',
        legalBasis: '= Festzus. ESt + Soli + Kirchensteuer；Soli/教会税使用含 KFB 的 §51a 基数（教会税 BY/BW {kistRateByBw}, 其他 {kistRateOther}）'
      },
      bruttoeinnahmen: {
        title: '收入与税务亏损合计（简化）',
        legalBasis: '= 毛工资 + Abfindung + ALG I + V&V + 其他应税收入/可抵扣亏损 + Kindergeld 半份'
      },
      sozialabgabenAbfluss: {
        title: '社保（雇员部分）',
        legalBasis: '已在第 2 组中得出 —— 此处作为现金流出沿用'
      },
      steuerGesamtAbfluss: {
        title: '税款合计 (ESt + Soli)',
        legalBasis: '已在第 3 组中得出 —— 此处作为现金流出沿用'
      },
      spendenAbfluss: {
        title: '捐赠（实际支付）',
        legalBasis: '自愿支出；已作为 Sonderausgabe 在第 1 组 (0.5) 中扣除'
      },
      nettoEinkommen: {
        title: '每人 Netto 收入',
        legalBasis: '= 收入/亏损 − 流出 —— 简化年度经济净额，不代表精确的年末账户余额'
      }
    },
    abfindungBoxTitle: 'Abfindung（§ 34 EStG, Fünftelregelung 五分之一规则）',
    nettoSuffix: 'Netto',
    childUnit: { one: '个孩子', many: '个孩子' },
    popover: {
      selfPaidPhaseRuhezeit: '§158 Ruhezeit',
      selfPaidPhasePostAlg: 'ALG I 结束后',
      kv: {
        formula: [
          '医疗保险：',
          '',
          '就业期间：min(实际工资, 按期间折算的 KV/PV BBG) × ({kvGeneralRate} + Zusatzbeitrag) / 2。',
          '部分月：按期间折算的 BBG = 年度 BBG × 实际 SV 天数 / 360。',
          '领取 ALG I 期间：个人不自付，费用由 Bundesagentur für Arbeit 承担。',
          '§158 Ruhezeit 期间没有 BA 强制医保；即使同时存在 Sperrzeit，也仍按 Ruhezeit 处理。',
          'Ruhezeit：未遵守正常解约通知期时，基数包括最后月工资代表的 Abfindung 工资补偿部分，以及当前医保应计收入。',
          'ALG I 结束后：不会重新使用旧工资；只计算当前医保应计收入，Abfindung 只用于确定 Familienversicherung 可能被阻止多久。',
          '核算基数 = min(KV/PV-BBG, max(最低核算基数, 医保应计收入))。',
          'BKK firmus 2026：{kvReducedRate} 优惠费率 + 2.18% Zusatzbeitrag。',
          '',
          '这段自付期不会自动产生 RV/ALV 强制缴费。'
        ],
        detailWithoutSelfPay: ['就业期间 / PKV 输入保费 = {employment}', '无 BA 强制医保期间的 KV 自付 = 0 €', '', '→ KV 合计 = {total}'],
        detailWithSelfPay: [
          '就业期间 / PKV 输入保费 = {employment}',
          '',
          '无 BA 强制医保期间的 KV 自付：',
          '{segments}',
          '',
          '总缴费天数 (§ 223 SGB V) = {days}（相当于 {months} 个30天月）',
          '自付合计                 = {selfPay}',
          '',
          '→ KV 合计 = {employment} + {selfPay} = {total}'
        ]
      },
      pv: {
        formula: [
          '护理保险：',
          '',
          '就业期间：min(实际工资, 按期间折算的 KV/PV BBG) × PV 雇员费率。',
          '部分月：按期间折算的 BBG = 年度 BBG × 实际 SV 天数 / 360。',
          'PV 雇员费率会考虑无子女附加费、多子女折扣和萨克森规则。',
          '§158 Ruhezeit 期间以及 ALG I 结束后的可能自付期：按同一核算基础估算 PV 全额自付。',
          '自付时不再有雇主/萨克森分摊，按成员本人子女状态的全额费率计算。',
          '',
          '这段自付期不会自动产生 RV/ALV 强制缴费。'
        ],
        detailWithoutSelfPay: ['就业期间 / PKV 输入保费 = {employment}', '无 BA 强制医保期间的 PV 自付 = 0 €', '', '→ PV 合计 = {total}'],
        detailWithSelfPay: [
          '就业期间 / PKV 输入保费 = {employment}',
          '',
          '无 BA 强制医保期间的 PV 自付：',
          '{segments}',
          '',
          '总缴费天数 (§ 223 SGB V) = {days}（相当于 {months} 个30天月）',
          '自付合计                 = {selfPay}',
          '',
          '→ PV 合计 = {employment} + {selfPay} = {total}'
        ]
      },
      vorsorge: {
        formula: [
          'Vorsorgeaufwendungen = RV-AN + KV-Basis + PV-AN',
          '',
          '   RV-AN: 100 % 作为基础养老金抵扣（§ 10 Abs. 1 Nr. 2 EStG，自 2023 全额）',
          '   就业期间 KV: 仅 {vorsorgeKvEmploymentDeductRate}（{vorsorgeKvKrankengeldAbschlag} Krankengeld 部分不可抵扣，§ 10 Abs. 1 Nr. 3 Satz 4 EStG）',
          '   无 BA 强制医保期间的 KV 自付: 无 Krankengeld Anspruch，按 100 % 计入',
          '   PV-AN: 100 % 抵扣（§ 10 Abs. 1 Nr. 3 Buchst. a EStG）',
          '   ALV-AN: 不作为 Sonderausgabe 抵扣（仅在「其他 Vorsorge」定额中）',
          '',
          '此处简化省略上限测算（在本应用涉及的收入水平下不敏感）。'
        ],
        detail: [
          'RV-AN                    = {rv}            (× 100 %)',
          '就业期间 KV              = {kvEmployment}',
          '就业期间 KV × {vorsorgeKvEmploymentDeductRate} = {kvEmploymentDeduct}',
          '无 BA 强制医保的 KV 自付   = {kvSelfPaid}    (× 100 %)',
          'KV-Basis 合计             = {kvDeduct}',
          'PV-AN                     = {pv}            (× 100 %)',
          '',
          '→ Vorsorge 抵扣           = {rv} + {kvDeduct} + {pv}',
          '                          = {total}'
        ]
      },
      fuenftel: {
        head: ['zvE_ord（不含 Abfindung） = {zvEOrd}', 'Abfindung                = {abfindung}', 'ALG (§ 32b，发放额)      = {alg}'],
        progrVWithAlg: [
          '减：未使用的 Arbeitnehmer-Pauschbetrag = {apbDeduction}',
          '进入 ProgrV 的 ALG = {algForProgression}',
          'ProgrV 税率 = ESt({zvEOrdPlain} + {algForProgressionPlain})/{sumPlain} = {ratePct} %',
          '基础 ESt    = {ratePct} % × {zvEOrdPlain} = {sockel}'
        ],
        progrVWithoutAlg: ['基础 ESt    = 基础税表({zvEOrdPlain}) = {sockel}'],
        fuenftelWithAbf: [
          '1/5 Abfindung      = {fuenftelBetrag}',
          'ESt(zvE_ord + 1/5) = {estMitFuenftel}',
          '§ 34 增量          = 5 × ({estMitPlain} − {sockelPlain}) = {zusatz}',
          '→ ESt = 基础 + 增量 = {total}'
        ],
        fuenftelNegativeOrdinary: [
          '§ 34 Abs. 1 Satz 3：zvE_ord 为负，但总 zvE 为正。',
          '总 zvE = zvE_ord + Abfindung = {totalZvE}',
          '总 zvE 的 1/5 = {satz3Base}',
          'ESt(总 zvE 的 1/5) = {estSatz3Base}',
          '→ ESt = 5 × {estSatz3BasePlain} = {total}'
        ],
        fuenftelWithoutAbf: ['→ ESt = 基础（无 Abfindung） = {sockel}']
      },
      tariffIncomeTaxWithoutKFB: {
        formula: [
          'Tarif-ESt = ESt(zvE_ord) + 5 × [ ESt(zvE_ord + Abfindung/5) − ESt(zvE_ord) ]',
          '   (§ 34 Abs. 1 EStG, Fünftelregelung)',
          '',
          'zvE_ord 是不含 Abfindung 的常规 zvE。Abfindung 通过 Fünftelregelung',
          '单独处理，仅以增量形式叠加。',
          '',
          'ESt(·) 含 ProgrV § 32b：ALG 先扣除未使用的 Arbeitnehmer-Pauschbetrag (§ 9a)。',
          '特别税率 = 基础税表(zvE + 进入 ProgrV 的 ALG) / (zvE + 进入 ProgrV 的 ALG)',
          '基础税表：起征点 {grundfreibetrag}，之后 4 个区段（§ 32a Abs. 1 EStG）'
        ]
      },
      tariffIncomeTaxWithKFB: {
        formula: ['同 2.1，但 zvE → zvE − KFB 半额', 'KFB 半额 = {kfbHalfPerChild} × 子女数（§ 32 Abs. 6 EStG，此处 {childCount} {childWord}）'],
        detailPrefix: ['KFB 半额               = {kfbHalf}', 'zvE_ord − KFB 半额     = {zvEminusKfb}', '']
      },
      kfbSavings: {
        formula: ['KFB 节税 = ESt(2.1) − ESt(2.2)', '这是与 Kindergeld 半份的直接比较值（§ 31 EStG）。'],
        detail: ['2.1: {est21}', '2.2: {est22}', '→   {savings}']
      },
      childBenefitShare: {
        formula: ['Kindergeld 半份 = ({kindergeldMonthlyPerChild} / 2) × 12 × 子女数（§ 31 EStG，单独核定下父母各一半）'],
        detail: ['{kgHalf} €/月', '× 12 个月 × {childCount} {childWord}', '= {result}']
      },
      abfindungSteuer: {
        formula: [
          'Abfindung 对应的税款 = § 34 EStG 增量',
          '   = 5 × [ ESt(zvE_ord + Abfindung/5) − ESt(zvE_ord) ]',
          '',
          'Abfindung 的有效税率 = 增量 / Abfindung',
          '',
          '参考：不含 KFB 的版本（与 2.1 一致）—— 对应工资税单的视角。',
          '与发放年度高度相关：在 zvE_ord 较低的年度（如躺平之后），',
          '1/5 计算从更平缓的税表区段开始 → Abfindung 的有效税率更低。',
          '',
          '此值<strong>不要</strong>加入结果 (3) —— 它已包含在 2.1 / 2.2 中。',
          '本行仅用于回答「Abfindung 究竟交了多少税」。'
        ],
        noAbfindung: '本年度无 Abfindung',
        detail: [
          'Abfindung           = {abfindung}',
          '1/5 Abfindung       = {fuenftel}',
          '',
          '基础 ESt(zvE_ord)              = {sockel}',
          'ESt(zvE_ord + 1/5 Abfindung)   = {mitFuenftel}',
          '§ 34 增量 = 5 × ({mitPlain} − {sockelPlain})',
          '         = {zusatz}',
          '',
          '→ Abfindung 有效税率',
          '   = {zusatzPlain} / {abfindungPlain}',
          '   = {ratePct} %'
        ]
      },
      soli: {
        formula: [
          '团结税 Solidaritätszuschlag {taxYear}：',
          '',
          '   单独核定：若 §51a 基数 ≤ {soliSingleFreigrenze}  → Soli = 0 €（起征点）',
          '   共同核定：若 §51a 基数 ≤ {soliJointFreigrenze}  → Soli = 0 €（起征点）',
          '',
          '   否则：Soli = min( {soliRate} × 基数 ; {soliMilderungszoneRate} × (基数 − 起征点) )',
          '          （减缓段至约 {soliSingleObergrenze} 单人 / {soliJointObergrenze} 共同；之后由上限主导）',
          '',
          '根据 § 51a EStG，计算基础是考虑 Kinderfreibetrag 后的 ESt，不包含 Kindergeld 加回。',
          '教会税在税款合计中使用同一 §51a 基数单独加上。'
        ],
        detailBelowFreigrenze: ['§51a 基数 = {est}', '→ ≤ 起征点 {freigrenze}', '→ Soli = 0 €'],
        detailAboveFreigrenze: [
          '§51a 基数 = {est}',
          '',
          '上限 ({soliRate})        = {soliRate} × {estPlain} = {cap}',
          '减缓段 ({milderungRate}) = {milderungRate} × ({estPlain} − {freigrenzePlain})',
          '                   = {milderung}',
          '',
          '→ Soli = min({capPlain}, {milderungPlain}) = {soli}',
          '   ({chosen})'
        ],
        jointAllocation: '共同报税：上方显示共同 Soli 基数；此格显示分摊到本人的金额 {allocated}。',
        capWins: '上限起作用',
        milderungActive: '减缓段生效'
      },
      steuerGesamt: {
        formula: [
          '税款合计 (3) = festzus. ESt + Soli (2.6)',
          '   festzus. ESt 来自 Günstigerprüfung § 31 EStG（见下），',
          '   Soli 在 2.6 单列。',
          '',
          'Günstigerprüfung § 31 EStG（单独核定下按人计算）：',
          '',
          '背景：Kindergeld 与 Kinderfreibetrag (KFB) 是替代关系，永远<strong>不会</strong>同时享受。',
          '年度内 Familienkasse 按月先行发放 Kindergeld。年终 Finanzamt 比较两种方案对家庭哪个更有利：',
          '',
          '   方案 A —— 仅 Kindergeld:',
          '      ESt        = 2.1（不含 KFB）',
          '      Kindergeld 完整保留在家庭中',
          '      → 实际向 FA 交 = 2.1',
          '',
          '   方案 B —— KFB + 加回 Kindergeld:',
          '      ESt        = 2.2（含 KFB → 更低）',
          '      + 2.4      Kindergeld 加回到 ESt（不是缴税！），',
          '                 以避免与 KFB 同时受益的「双重补贴」。',
          '                 钱实际仍留在家庭 —— 仅在税单上做对冲。',
          '      → 实际向 FA 交 = 2.2 + 2.4',
          '',
          '比较（数学上等价）：',
          '   2.3（= 2.1 − 2.2，KFB 节税）  vs.  2.4（Kindergeld）',
          '   若 2.3 > 2.4 → KFB 更优 → festzus. ESt = 2.2 + 2.4',
          '   否则        → Kindergeld 更优 → festzus. ESt = 2.1',
          '',
          '重要：任何方案下 Kindergeld 都<strong>不</strong>作为应税收入处理。',
          '方案 B 中的「+ 2.4」只是把已发放的家庭补贴在税单上对冲，避免双重补贴。'
        ],
        detailKfbWins: [
          '比较：',
          '   2.3 KFB 节税       = {kfbSavings}',
          '   2.4 Kindergeld    = {childBenefitShare}',
          '   → KFB 更优 {kfbDiff}',
          '',
          '方案 B（已选）—— KFB + 加回：',
          '   2.2 含 KFB 的 ESt        = {est22}',
          '   + 2.4 Kindergeld 加回    = {childBenefitShare}',
          '   = festzus. ESt          = {assessedIncomeTax}',
          '   §51a 基数 Soli/教会税     = {zuschlagsteuerBaseIncomeTax}',
          '   + 2.6 Soli               = {soli}',
          '   + 教会税                 = {kirchensteuer}',
          '   = 税款合计               = {total}',
          '',
          '与方案 A 对比：A 需 {est21}',
          '→ 家庭相对方案 A 节省 {savings}。',
          '',
          '说明：{childBenefitShare} 的 Kindergeld 实际仍在账户中。',
          '这里只是在税单上对冲，并<strong>未</strong>对其征税。'
        ],
        detailKindergeldWins: [
          '比较：',
          '   2.3 KFB 节税       = {kfbSavings}',
          '   2.4 Kindergeld    = {childBenefitShare}',
          '   → Kindergeld 更优 {kgDiff}',
          '',
          '方案 A（已选）—— 仅 Kindergeld:',
          '   2.1 不含 KFB 的 ESt       = {est21}',
          '   = festzus. ESt           = {assessedIncomeTax}',
          '   §51a 基数 Soli/教会税      = {zuschlagsteuerBaseIncomeTax}',
          '   + 2.6 Soli                = {soli}',
          '   + 教会税                  = {kirchensteuer}',
          '   = 税款合计                = {total}',
          '',
          'Kindergeld {childBenefitShare} 完整保留在家庭',
          '（未享 KFB，故无需加回）。'
        ],
        notes: {
          kfbWinsBadge: 'KFB 更优 → 2.2 + 2.4 = {est22} + {kg}',
          kindergeldWinsBadge: 'Kindergeld 更优 → 取 2.1（Kindergeld {kg} 保留）'
        }
      },
      bruttoeinnahmen: {
        formula: [
          '毛收入 = 毛工资 + Abfindung + ALG I + 租金收入 (V&V) + 其他应税收入/可抵扣亏损 + Kindergeld 半份',
          '',
          '   毛工资            —— 旧 + 新工作（社保/税前）',
          '   Abfindung         —— 仅在发放年度一次性发放（§ 34 EStG: 仅税务上 Fünftelregelung）',
          '   ALG I             —— 联邦劳工局发放（免税，ProgrV § 32b）',
          '   租金收入          —— V&V 净额（简化）',
          '   其他收入/亏损     —— 已完成税务确认的净额；确认可抵扣的亏损填负数',
          '   Kindergeld 半份   —— 父母各一半 ({kindergeldHalfMonthlyPerChild} × 12 × 子女数)',
          '',
          '说明：Kindergeld 在此作为现金流入计入 —— 与税务上是 KFB 还是 Kindergeld 更优无关（见第 3 组）。'
        ],
        detail: [
          '毛工资             = {brutto}',
          'Abfindung          = {abfindung}',
          'ALG I              = {alg}',
          '租金收入 V&V       = {vuv}',
          '其他收入/亏损      = {other}',
          'Kindergeld 半份    = {kindergeld}',
          '',
          '→ 毛收入合计       = {sum}'
        ]
      },
      nettoEinkommen: {
        formula: [
          'Netto 收入 = 毛收入 − (社保 + 税款合计 + 捐赠)',
          '',
          '这是简化的年度经济净额。',
          '税务净收入或亏损可能包含 AfA 等不产生真实现金流的项目，',
          '因此该数值不一定等于年末账户中的真实余额。',
          '家庭 Netto = 本人 + 配偶之和。'
        ],
        detail: [
          '流入               = {zuflusse}',
          '   毛工资           {brutto}',
          '   Abfindung        {abfindung}',
          '   ALG I            {alg}',
          '   V&V              {vuv}',
          '   其他收入/亏损    {other}',
          '   Kindergeld       {kindergeld}',
          '',
          '流出               = {abflusse}',
          '   社保             {sv}',
          '   税款合计         {steuer}',
          '   捐赠             {spenden}',
          '',
          '→ Netto = {zuflusse} − {abflusse} = {netto}'
        ]
      }
    }
  }
} as const;
