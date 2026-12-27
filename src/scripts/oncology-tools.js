/**
 * 青囊传承 · 肿瘤评估与肿瘤治疗相关工具
 * 与 tools.js 中的其他工具保持同一数据结构；所有 calculate 均为纯函数。
 */

const num = (value) => Number(value);
const fmt = (value, digits = 1) => Number(value).toFixed(digits);

const ecogGrades = [
  { level: 0, short: '完全活动', desc: '能进行病前所有活动，无症状。' },
  { level: 1, short: '轻体力活动受限', desc: '能走动和从事轻体力或久坐工作，重体力活动受限。' },
  { level: 2, short: '能走动和自理，不能工作', desc: '能走动并完成全部自理，但不能从事任何工作；清醒时间超过 50% 可以起床活动。' },
  { level: 3, short: '仅能有限自理', desc: '仅能有限自理；清醒时间超过 50% 卧床或坐椅。' },
  { level: 4, short: '完全丧失自理能力', desc: '完全丧失自理能力，完全卧床或坐椅，不能进行任何活动。' },
  { level: 5, short: '死亡', desc: '死亡。' },
];

export const oncologyTools = [
  {
    id: 'calvert-carboplatin',
    name: '卡铂剂量 · Calvert 公式',
    shortName: '卡铂 AUC',
    category: '肿瘤评估',
    icon: 'flask',
    accent: 'amber',
    summary: '按目标 AUC 与肾功能估算卡铂总剂量，并可选择是否采用 FDA 的 GFR 上限建议。',
    keywords: ['卡铂', 'Calvert', 'AUC', 'GFR', '化疗剂量', '肿瘤'],
    time: '约 2 分钟',
    evidence:
      'Calvert AH, et al. Carboplatin dosage: prospective evaluation of a simple formula based on renal function. J Clin Oncol. 1989;7(11):1748–1756. DOI: 10.1200/JCO.1989.7.11.1748；NCI CTEP. Carboplatin dosing information letter. 2010.',
    sources: [
      { label: 'DOI · Calvert 1989 原始论文', url: 'https://doi.org/10.1200/JCO.1989.7.11.1748' },
      { label: 'NCI CTEP · 卡铂剂量安全信息（2010）', url: 'https://ctep.cancer.gov/content/docs/Carboplatin_Information_Letter.pdf' },
    ],
    clinicalNote:
      'Calvert 公式：卡铂总剂量（mg）= 目标 AUC（mg·min/mL）×（GFR + 25）。NCI CTEP 2010 年卡铂剂量安全信息建议，当以估算 GFR 替代实测 GFR 时，将 GFR 上限设为 125 mL/min，以减少过量风险；本工具可选择是否采用该封顶。输入应为 mL/min 的 GFR 或按药品说明书/机构规范使用的肌酐清除率，不能直接把按体表面积标准化的 eGFR 数值代入。目标 AUC、联合方案、肾功能动态变化、骨髓抑制和剂量取整均需由肿瘤专科医生核对。',
    fields: [
      { name: 'auc', label: '目标 AUC', type: 'number', unit: 'mg·min/mL', min: 1, max: 12, step: 0.1, placeholder: '例如 5 或 6' },
      { name: 'gfr', label: '肾功能（GFR/肌酐清除率）', type: 'number', unit: 'mL/min', min: 5, max: 300, step: 1, placeholder: '例如 60' },
      {
        name: 'mode',
        label: 'GFR 封顶口径',
        type: 'select',
        options: [
          { label: '按 FDA/NCI 建议：GFR 上限 125 mL/min', value: 'cap' },
          { label: '不封顶：严格按输入 GFR 计算', value: 'raw' },
        ],
      },
    ],
    calculate(values) {
      const auc = num(values.auc);
      const gfr = num(values.gfr);
      const capped = values.mode !== 'raw';
      const effectiveGfr = capped ? Math.min(gfr, 125) : gfr;
      const dose = auc * (effectiveGfr + 25);
      const rawDose = auc * (gfr + 25);
      const cappedDose = auc * (Math.min(gfr, 125) + 25);
      return {
        value: fmt(dose, 0),
        unit: 'mg',
        label: capped ? '按 GFR 封顶口径估算的卡铂总剂量' : '按输入 GFR 估算的卡铂总剂量',
        tone: 'info',
        interpretation: `目标 AUC ${auc}、采用 GFR ${fmt(effectiveGfr, 0)} mL/min 时，Calvert 公式估算卡铂总剂量约 ${fmt(dose, 0)} mg。`,
        details: [
          { label: '输入 GFR', value: `${fmt(gfr, 0)} mL/min` },
          { label: '采用的有效 GFR', value: `${fmt(effectiveGfr, 0)} mL/min${capped && gfr > 125 ? '（按 125 封顶）' : ''}` },
          { label: '未封顶剂量', value: `${fmt(rawDose, 0)} mg` },
          { label: '按 GFR 125 mL/min 封顶的剂量', value: `${fmt(cappedDose, 0)} mg` },
        ],
        note: '本工具只计算 Calvert 公式总剂量，不计算配制体积，也不替代处方审核。目标 AUC、GFR 的测量或估算方法、联合用药、肾功能动态变化和骨髓抑制均须按药品说明书、临床方案和机构规范核对。若使用 eGFR，需先确认是否已从 mL/min/1.73 m² 折算为绝对 GFR；未折算的数值不能直接代入。',
      };
    },
  },
  {
    id: 'ecog',
    name: 'ECOG 体能状态评分',
    shortName: 'ECOG',
    category: '肿瘤评估',
    icon: 'body',
    accent: 'jade',
    summary: '用 0–5 级量表评估肿瘤患者的日常活动能力，是治疗决策和临床试验分层的重要基础。',
    keywords: ['ECOG', '体能状态', 'Performance Status', '肿瘤', '功能评估'],
    time: '约 1 分钟',
    evidence: 'Oken MM, Creech RH, Tormey DC, et al. Toxicity and response criteria of the Eastern Cooperative Oncology Group. Am J Clin Oncol. 1982;5(6):649–655.',
    sources: [{ label: 'PubMed · ECOG 1982 原始文献（PMID 7165009）', url: 'https://pubmed.ncbi.nlm.nih.gov/7165009/' }],
    clinicalNote:
      'ECOG 体能状态（Performance Status）分级：0 完全活动；1 重体力活动受限但能走动和从事轻体力工作；2 能走动和自理但不能工作，白天超过 50% 时间可起床活动；3 仅能有限自理，卧床或坐椅超过 50%；4 完全卧床或坐椅；5 死亡。活动状态应由医生或经培训人员评估，不能替代对肿瘤负荷、器官功能、合并症及患者治疗意愿的综合判断。',
    fields: [
      {
        name: 'ecog',
        label: 'ECOG 体能状态',
        type: 'select',
        options: ecogGrades.map((grade) => ({ label: `${grade.level} · ${grade.short}`, value: String(grade.level) })),
      },
    ],
    calculate(values) {
      const score = num(values.ecog);
      const grade = ecogGrades[score];
      const tone = score <= 1 ? 'good' : score <= 3 ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: `ECOG ${score} · ${grade.short}`,
        tone,
        interpretation: `ECOG ${score} 分：${grade.desc}`,
        details: ecogGrades.map((item) => ({ label: `ECOG ${item.level}`, value: `${item.short}：${item.desc}` })),
        note: 'ECOG 反映功能状态，不等同于肿瘤分期，也不是治疗适应证本身。儿童通常使用 Lansky 等专用量表。临床决策需结合患者整体状况、治疗目标和多学科意见。',
      };
    },
  },
  {
    id: 'khorana',
    name: 'Khorana 静脉血栓风险评分',
    shortName: 'Khorana',
    category: '肿瘤评估',
    icon: 'drop',
    accent: 'coral',
    summary: '用于接受化疗的门诊肿瘤患者，按肿瘤部位、血常规与 BMI 评估静脉血栓栓塞（VTE）风险。',
    keywords: ['Khorana', 'VTE', '静脉血栓', '肿瘤', '化疗'],
    time: '约 2 分钟',
    evidence:
      'Khorana AA, et al. Development and validation of a predictive model for chemotherapy-associated thrombosis. Blood. 2008;111(10):4902–4907. DOI: 10.1182/blood-2007-10-116327；Lyman GH, et al. ASCO Guideline Update. J Clin Oncol. 2023;41(16):3063–3071. DOI: 10.1200/JCO.23.00294.',
    sources: [
      { label: 'DOI · Khorana 2008 原始论文', url: 'https://doi.org/10.1182/blood-2007-10-116327' },
      { label: 'DOI · ASCO 2023 肿瘤患者 VTE 指南更新', url: 'https://doi.org/10.1200/JCO.23.00294' },
    ],
    clinicalNote:
      'Khorana 评分：肿瘤部位（胃或胰腺腺癌 2 分；肺、淋巴瘤、妇科、膀胱或睾丸肿瘤 1 分；其他肿瘤 0 分）；化疗前血小板 ≥350×10⁹/L 计 1 分；血红蛋白 <10 g/dL 或使用促红细胞生成药物（ESA）计 1 分；化疗前白细胞 >11×10⁹/L 计 1 分；BMI ≥35 kg/m² 计 1 分。总分 0–6 分：0 分为低危，1–2 分为中危，≥3 分为高危。',
    fields: [
      {
        name: 'cancer',
        label: '肿瘤部位',
        type: 'select',
        options: [
          { label: '胃或胰腺腺癌（2 分）', value: 'very_high' },
          { label: '肺、淋巴瘤、妇科、膀胱或睾丸（1 分）', value: 'high' },
          { label: '其他部位（0 分）', value: 'other' },
        ],
      },
      { name: 'height', label: '身高', type: 'number', unit: 'cm', min: 120, max: 230, step: 0.1, placeholder: '例如 170' },
      { name: 'weight', label: '体重', type: 'number', unit: 'kg', min: 25, max: 350, step: 0.1, placeholder: '例如 60' },
      { name: 'platelet', label: '化疗前血小板计数', type: 'number', unit: '×10⁹/L', min: 10, max: 3000, step: 1, placeholder: '例如 250' },
      { name: 'hemoglobin', label: '化疗前血红蛋白', type: 'number', unit: 'g/L', min: 20, max: 250, step: 1, placeholder: '例如 125' },
      { name: 'leukocyte', label: '化疗前白细胞计数', type: 'number', unit: '×10⁹/L', min: 0.1, max: 200, step: 0.1, placeholder: '例如 6.0' },
      { name: 'esa', label: '正在使用促红细胞生成药物（ESA）', type: 'checkbox', hint: '与血红蛋白 <10 g/dL 合并为 1 分' },
    ],
    calculate(values) {
      const cancerLabels = {
        very_high: '胃或胰腺腺癌',
        high: '肺、淋巴瘤、妇科、膀胱或睾丸',
        other: '其他部位',
      };
      const cancerPoints = values.cancer === 'very_high' ? 2 : values.cancer === 'high' ? 1 : 0;
      const bmi = num(values.weight) / Math.pow(num(values.height) / 100, 2);
      const plateletPoints = num(values.platelet) >= 350 ? 1 : 0;
      const hemoglobinPoints = num(values.hemoglobin) < 100 || values.esa ? 1 : 0;
      const leukocytePoints = num(values.leukocyte) > 11 ? 1 : 0;
      const bmiPoints = bmi >= 35 ? 1 : 0;
      const score = cancerPoints + plateletPoints + hemoglobinPoints + leukocytePoints + bmiPoints;
      const risk = score === 0 ? '低危' : score <= 2 ? '中危' : '高危';
      const tone = score === 0 ? 'good' : score <= 2 ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: `Khorana ${score} 分 · ${risk}`,
        tone,
        interpretation: `Khorana 评分 ${score} 分，归为${risk}组；该评分用于门诊化疗人群的短期 VTE 风险分层，不能单独决定是否进行血栓预防。`,
        details: [
          { label: 'BMI', value: `${fmt(bmi, 1)} kg/m²（≥35 计 1 分）` },
          { label: '肿瘤部位', value: `${cancerLabels[values.cancer] || '其他'}（${cancerPoints} 分）` },
          { label: '血小板', value: `${fmt(num(values.platelet), 0)} ×10⁹/L（≥350 计 1 分，当前 ${plateletPoints} 分）` },
          { label: '血红蛋白/ESA', value: `${fmt(num(values.hemoglobin), 0)} g/L${values.esa ? '，正在使用 ESA' : ''}（<100 g/L 或使用 ESA 计 1 分，当前 ${hemoglobinPoints} 分）` },
          { label: '白细胞', value: `${fmt(num(values.leukocyte), 1)} ×10⁹/L（>11 计 1 分，当前 ${leukocytePoints} 分）` },
          { label: 'BMI 项', value: `${fmt(bmi, 1)} kg/m²（当前 ${bmiPoints} 分）` },
          { label: '总分', value: `${score} 分（0–6 分）` },
        ],
        note: '原始研究（2008）在约 2.5 个月内观察到 VTE 风险约：低危 0.8%、中危 1.8%、高危 7.1%（验证队列为 0.3%、2.0%、6.7%）。该模型在脑肿瘤、多发性骨髓瘤和肾癌中代表性不足；住院、手术或急性内科疾病患者有各自的 VTE 风险评估工具。ASCO 2023 指南建议对门诊实体瘤患者在开始新化疗前进行经过验证的风险评估，但是否预防性抗凝必须结合出血风险、药物相互作用和患者意愿，由医生决定。',
      };
    },
  },
  {
    id: 'mascc',
    name: 'MASCC 发热性中性粒细胞减少风险指数',
    shortName: 'MASCC',
    category: '肿瘤评估',
    icon: 'shield',
    accent: 'plum',
    summary: '用于发热性中性粒细胞减少的肿瘤患者，识别并发症低风险人群的 MASCC 风险指数。',
    keywords: ['MASCC', '发热性中性粒细胞减少', '粒细胞缺乏', '肿瘤', '感染风险'],
    time: '约 2 分钟',
    evidence:
      'Klastersky J, Paesmans M, Rubenstein EB, et al. The Multinational Association for Supportive Care in Cancer risk index: a multinational scoring system for identifying low-risk febrile neutropenic cancer patients. J Clin Oncol. 2000;18(16):3038–3051. DOI: 10.1200/JCO.2000.18.16.3038.',
    sources: [{ label: 'DOI · MASCC 2000 原始论文', url: 'https://doi.org/10.1200/JCO.2000.18.16.3038' }],
    clinicalNote:
      'MASCC 指数包括：发热性中性粒细胞减少的总体症状负担（无或轻微 5 分、中度 3 分、重度 0 分，三项不叠加）；无低血压（收缩压 >90 mmHg）5 分；无 COPD 4 分；实体瘤，或血液系统恶性肿瘤且无既往真菌感染 4 分；无脱水、不需静脉补液 3 分；发热起病时为门诊状态 3 分；年龄 <60 岁 2 分。最高 26 分，≥21 分为低危。这里的“既往真菌感染”包括已确诊或已接受经验性治疗的疑似真菌感染。',
    fields: [
      {
        name: 'burden',
        label: '发热性中性粒细胞减少的总体症状负担',
        type: 'select',
        options: [
          { label: '无或轻微症状（5 分）', value: 'mild' },
          { label: '中度症状（3 分）', value: 'moderate' },
          { label: '重度症状（0 分）', value: 'severe' },
        ],
      },
      { name: 'no_hypotension', label: '无低血压（收缩压 >90 mmHg）', type: 'checkbox', hint: '5 分' },
      { name: 'no_copd', label: '无慢性阻塞性肺疾病（COPD）', type: 'checkbox', hint: '4 分' },
      {
        name: 'tumor_type',
        label: '肿瘤类型',
        type: 'select',
        options: [
          { label: '实体瘤', value: 'solid' },
          { label: '血液系统恶性肿瘤（含淋巴瘤）', value: 'heme' },
        ],
      },
      { name: 'prior_fungal', label: '有既往真菌感染（确诊或经验性治疗）', type: 'checkbox', hint: '血液肿瘤合并既往感染时该 4 分项不计分' },
      { name: 'no_dehydration', label: '无脱水，不需静脉补液', type: 'checkbox', hint: '3 分' },
      { name: 'outpatient', label: '发热起病时为门诊状态', type: 'checkbox', hint: '3 分' },
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 55' },
    ],
    calculate(values) {
      const burdenPoints = { mild: 5, moderate: 3, severe: 0 }[values.burden] ?? 0;
      const tumorPoints = values.tumor_type === 'solid' || !values.prior_fungal ? 4 : 0;
      const score =
        burdenPoints
        + (values.no_hypotension ? 5 : 0)
        + (values.no_copd ? 4 : 0)
        + tumorPoints
        + (values.no_dehydration ? 3 : 0)
        + (values.outpatient ? 3 : 0)
        + (num(values.age) < 60 ? 2 : 0);
      const lowRisk = score >= 21;
      const tone = lowRisk ? 'good' : score >= 15 ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: lowRisk ? '低危（MASCC ≥21 分）' : '非低危（MASCC <21 分）',
        tone,
        interpretation: `MASCC 指数 ${score} 分（最高 26 分），${lowRisk ? '达到并发症低危阈值' : '未达到并发症低危阈值'}。`,
        details: [
          { label: '症状负担', value: `${burdenPoints} 分` },
          { label: '无低血压', value: `${values.no_hypotension ? 5 : 0} 分` },
          { label: '无 COPD', value: `${values.no_copd ? 4 : 0} 分` },
          { label: '肿瘤类型/既往真菌感染', value: `${tumorPoints} 分` },
          { label: '无脱水', value: `${values.no_dehydration ? 3 : 0} 分` },
          { label: '门诊起病', value: `${values.outpatient ? 3 : 0} 分` },
          { label: '年龄 <60 岁', value: `${num(values.age) < 60 ? 2 : 0} 分` },
          { label: '总分', value: `${score} 分` },
        ],
        note: 'MASCC 指数用于评估发热性中性粒细胞减少患者的并发症风险；≥21 分为低危，但是否适合门诊治疗或提前出院还取决于临床稳定性、能否及时复诊、粒细胞恢复预期、感染灶及当地指南。中性粒细胞减少伴发热是潜在急症，不能仅凭评分自行居家处理；应及时就医并按指南进行血培养和经验性抗感染治疗。',
      };
    },
  },
  {
    id: 'albi',
    name: 'ALBI 肝功能分级',
    shortName: 'ALBI',
    category: '肿瘤评估',
    icon: 'flask',
    accent: 'sky',
    summary: '基于白蛋白与总胆红素的 ALBI 评分，对肝细胞癌等患者的肝功能进行客观分级。',
    keywords: ['ALBI', '白蛋白', '胆红素', '肝癌', '肝功能'],
    time: '约 1 分钟',
    evidence: 'Johnson PJ, Berhane S, Kagebayashi C, et al. Assessment of liver function in patients with hepatocellular carcinoma: a new evidence-based approach—the ALBI grade. J Clin Oncol. 2015;33(6):550–558. DOI: 10.1200/JCO.2014.57.9151.',
    sources: [{ label: 'DOI · ALBI 2015 原始论文', url: 'https://doi.org/10.1200/JCO.2014.57.9151' }],
    clinicalNote:
      'ALBI 评分 = −0.085 × 白蛋白（g/L）+ 0.66 × log10[总胆红素（μmol/L）]。ALBI 1 级：≤ −2.60；2 级：> −2.60 且 ≤ −1.39；3 级：> −1.39。该评分最初在肝细胞癌中建立并验证，以两个客观实验室指标评估肝功能；不能替代 Child-Pugh、MELD 或完整的肝功能评估。',
    fields: [
      { name: 'bilirubin', label: '总胆红素', type: 'number', unit: 'μmol/L', min: 1, max: 1000, step: 0.1, placeholder: '例如 20' },
      { name: 'albumin', label: '血清白蛋白', type: 'number', unit: 'g/L', min: 5, max: 60, step: 0.1, placeholder: '例如 40' },
    ],
    calculate(values) {
      const bilirubin = num(values.bilirubin);
      const albumin = num(values.albumin);
      const score = -0.085 * albumin + 0.66 * Math.log10(bilirubin);
      const grade = score <= -2.6 ? 1 : score <= -1.39 ? 2 : 3;
      const tone = grade === 1 ? 'good' : grade === 2 ? 'watch' : 'alert';
      return {
        value: fmt(score, 2),
        unit: '分',
        label: `ALBI ${grade}级`,
        tone,
        interpretation: `ALBI 评分 ${fmt(score, 2)}，对应 ALBI ${grade}级（1级 ≤ −2.60；2级 > −2.60 且 ≤ −1.39；3级 > −1.39）。`,
        details: [
          { label: '总胆红素', value: `${fmt(bilirubin, 1)} μmol/L` },
          { label: '血清白蛋白', value: `${fmt(albumin, 1)} g/L` },
          { label: '计算公式', value: '−0.085 × 白蛋白(g/L) + 0.66 × log10(总胆红素 μmol/L)' },
          { label: 'ALBI 分级切点', value: '1级 ≤ −2.60；2级 > −2.60 且 ≤ −1.39；3级 > −1.39' },
        ],
        note: 'ALBI 标准最初在肝细胞癌队列中建立；在急性肝衰竭、严重胆汁淤积或合并其他系统疾病时准确性可能下降。评分升高提示肝功能较差，但治疗选择仍需结合肿瘤分期、门静脉高压、腹水、肝性脑病、肾功能和患者整体情况，不能单独决定治疗。',
      };
    },
  },
  {
    id: 'child-pugh',
    name: 'Child-Pugh 肝功能分级',
    shortName: 'Child-Pugh',
    category: '肿瘤评估',
    icon: 'flask',
    accent: 'violet',
    summary: '结合总胆红素、白蛋白、INR、腹水与肝性脑病计算 Child-Pugh 分级，常用于肝硬化及肝癌治疗评估。',
    keywords: ['Child-Pugh', '肝硬化', '肝功能', '腹水', '肝性脑病', '肝癌'],
    time: '约 2 分钟',
    evidence: 'Pugh RN, Murray-Lyon IM, Dawson JL, Pietroni MC, Williams R. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg. 1973;60(8):646–649. DOI: 10.1002/bjs.1800600817.',
    sources: [{ label: 'DOI · Pugh 1973 原始论文', url: 'https://doi.org/10.1002/bjs.1800600817' }],
    clinicalNote:
      'Child-Pugh 五项指标：总胆红素（<34 μmol/L 1 分；34–51 μmol/L 2 分；>51 μmol/L 3 分）、白蛋白（>35 g/L 1 分；28–35 g/L 2 分；<28 g/L 3 分）、INR（<1.7 1 分；1.7–2.3 2 分；>2.3 3 分）、腹水（无 1 分、轻度 2 分、中重度 3 分）和肝性脑病（无 1 分、1–2 级 2 分、3–4 级 3 分）。总分 5–6 分 A 级，7–9 分 B 级，10–15 分 C 级。',
    fields: [
      { name: 'bilirubin', label: '总胆红素', type: 'number', unit: 'μmol/L', min: 1, max: 1000, step: 0.1, placeholder: '例如 20' },
      { name: 'albumin', label: '血清白蛋白', type: 'number', unit: 'g/L', min: 5, max: 60, step: 0.1, placeholder: '例如 38' },
      { name: 'inr', label: '国际标准化比值（INR）', type: 'number', unit: '', min: 0.5, max: 10, step: 0.1, placeholder: '例如 1.2' },
      {
        name: 'ascites',
        label: '腹水',
        type: 'select',
        options: [
          { label: '无', value: 'none' },
          { label: '轻度', value: 'mild' },
          { label: '中重度', value: 'moderate' },
        ],
      },
      {
        name: 'encephalopathy',
        label: '肝性脑病',
        type: 'select',
        options: [
          { label: '无', value: 'none' },
          { label: '1–2 级', value: 'mild' },
          { label: '3–4 级', value: 'moderate' },
        ],
      },
    ],
    calculate(values) {
      const bilirubin = num(values.bilirubin);
      const albumin = num(values.albumin);
      const inr = num(values.inr);
      const bilirubinPoints = bilirubin < 34 ? 1 : bilirubin <= 51 ? 2 : 3;
      const albuminPoints = albumin > 35 ? 1 : albumin >= 28 ? 2 : 3;
      const inrPoints = inr < 1.7 ? 1 : inr <= 2.3 ? 2 : 3;
      const ascitesPoints = { none: 1, mild: 2, moderate: 3 }[values.ascites] ?? 1;
      const encephalopathyPoints = { none: 1, mild: 2, moderate: 3 }[values.encephalopathy] ?? 1;
      const score = bilirubinPoints + albuminPoints + inrPoints + ascitesPoints + encephalopathyPoints;
      const cls = score <= 6 ? 'A' : score <= 9 ? 'B' : 'C';
      const tone = cls === 'A' ? 'good' : cls === 'B' ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: `Child-Pugh ${cls}级`,
        tone,
        interpretation: `Child-Pugh 总分 ${score} 分，对应 ${cls}级（A 级 5–6 分；B 级 7–9 分；C 级 10–15 分）。`,
        details: [
          { label: '总胆红素', value: `${fmt(bilirubin, 1)} μmol/L（${bilirubinPoints} 分）` },
          { label: '血清白蛋白', value: `${fmt(albumin, 1)} g/L（${albuminPoints} 分）` },
          { label: 'INR', value: `${fmt(inr, 1)}（${inrPoints} 分）` },
          { label: '腹水', value: `${ascitesPoints} 分` },
          { label: '肝性脑病', value: `${encephalopathyPoints} 分` },
          { label: '总分', value: `${score} 分` },
        ],
        note: 'Child-Pugh 分级用于评估肝硬化严重程度和部分手术/治疗风险；“腹水”和“肝性脑病”是带主观性的临床判断，INR 也会受抗凝药、维生素 K 缺乏等影响。该评分不能替代 MELD/MELD-Na，亦不适用于急性肝衰竭的独立评估；治疗决策须结合肿瘤状态、门静脉高压、肾功能和患者整体情况。',
      };
    },
  },
  {
    id: 'ipi',
    name: 'IPI 国际预后指数',
    shortName: 'IPI',
    category: '肿瘤评估',
    icon: 'microscope',
    accent: 'coral',
    summary: '用于侵袭性非霍奇金淋巴瘤（如弥漫大 B 细胞淋巴瘤）的基线预后分层。',
    keywords: ['IPI', '淋巴瘤', 'DLBCL', '预后', 'LDH', 'Ann Arbor'],
    time: '约 2 分钟',
    evidence: 'The International Non-Hodgkin\'s Lymphoma Prognostic Factors Project. A predictive model for aggressive non-Hodgkin\'s lymphoma. N Engl J Med. 1993;329(14):987–994. DOI: 10.1056/NEJM199309303291402.',
    sources: [{ label: 'DOI · IPI 1993 原始论文', url: 'https://doi.org/10.1056/NEJM199309303291402' }],
    clinicalNote:
      'IPI 的五项不良因素：年龄 >60 岁、乳酸脱氢酶（LDH）高于正常上限、ECOG 体能状态 ≥2、Ann Arbor 分期 III–IV 期、结外受累部位 >1 个。每项 1 分，总分 0–5 分：0–1 分低危、2 分低-中危、3 分高-中危、4–5 分高危。该模型最初建立在接受含蒽环类方案、未使用利妥昔单抗的侵袭性非霍奇金淋巴瘤患者中；现代免疫化疗时代预后已改善，需谨慎解读历史生存率。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 65' },
      { name: 'ldh', label: 'LDH 高于正常上限', type: 'checkbox', hint: '1 分' },
      {
        name: 'ecog',
        label: 'ECOG 体能状态',
        type: 'select',
        options: ecogGrades.slice(0, 5).map((grade) => ({ label: `${grade.level} · ${grade.short}`, value: String(grade.level) })),
      },
      { name: 'stage', label: 'Ann Arbor III–IV 期', type: 'checkbox', hint: '1 分' },
      { name: 'extranodal', label: '结外受累部位 >1 个', type: 'checkbox', hint: '1 分' },
    ],
    calculate(values) {
      const age = num(values.age);
      const ecog = num(values.ecog);
      const points = [];
      let score = 0;
      if (age > 60) { score += 1; points.push('年龄 >60 岁'); }
      if (values.ldh) { score += 1; points.push('LDH > 正常上限'); }
      if (ecog >= 2) { score += 1; points.push('ECOG ≥2'); }
      if (values.stage) { score += 1; points.push('Ann Arbor III–IV 期'); }
      if (values.extranodal) { score += 1; points.push('结外受累 >1 个'); }
      const groups = [
        { min: 0, max: 1, label: '低危', os: '73%' },
        { min: 2, max: 2, label: '低-中危', os: '51%' },
        { min: 3, max: 3, label: '高-中危', os: '43%' },
        { min: 4, max: 5, label: '高危', os: '26%' },
      ];
      const group = groups.find((item) => score >= item.min && score <= item.max);
      const tone = score <= 1 ? 'good' : score === 2 ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: `IPI ${score} 分 · ${group.label}`,
        tone,
        interpretation: `IPI ${score} 分，属${group.label}组；原始研究（利妥昔单抗前时代）5 年总生存率约 ${group.os}。`,
        details: [
          { label: '当前风险因素', value: points.length > 0 ? points.join('、') : '无' },
          { label: '风险组', value: group.label },
          { label: '原始研究 5 年总生存率', value: group.os },
          { label: '年龄 / ECOG', value: `${fmt(age, 0)} 岁 / ECOG ${ecog}` },
        ],
        note: 'IPI 不适用于霍奇金淋巴瘤或惰性淋巴瘤，也不用于已经治疗的复发/难治性疾病的再分期。现代利妥昔单抗时代的绝对生存率高于原始研究数据，部分中心也会使用 NCCN-IPI 等更新模型。预后评分不能单独决定治疗强度。',
      };
    },
  },
  {
    id: 'damico',
    name: "D'Amico 前列腺癌风险分层",
    shortName: "D'Amico",
    category: '肿瘤评估',
    icon: 'body',
    accent: 'plum',
    summary: '结合临床 T 分期、PSA 与 Gleason 评分，对临床局限性前列腺癌进行低、中、高危分层。',
    keywords: ["D'Amico", '前列腺癌', 'PSA', 'Gleason', '风险分层', '肿瘤'],
    time: '约 1 分钟',
    evidence: "D'Amico AV, Whittington R, Malkowicz SB, et al. Biochemical outcome after radical prostatectomy, external beam radiation therapy, or interstitial radiation therapy for clinically localized prostate cancer. JAMA. 1998;280(11):969–974. DOI: 10.1001/jama.280.11.969.",
    sources: [{ label: 'DOI · D’Amico 1998 原始论文', url: 'https://doi.org/10.1001/jama.280.11.969' }],
    clinicalNote:
      "D'Amico 分层：低危需同时满足临床 T1–T2a、PSA ≤10 ng/mL、Gleason ≤6；中危为 T2b 或 Gleason 7 或 PSA 10–20 ng/mL；高危为 T2c 或 Gleason 8–10 或 PSA >20 ng/mL（任一）。本工具以“同时满足低危三项条件”判为低危，以任一高危条件判为高危，其余判为中危。入参应来自临床分期和病理报告；本工具不适用于 T3 及以上、淋巴结阳性或转移性前列腺癌。",
    fields: [
      {
        name: 'tstage',
        label: '临床 T 分期',
        type: 'select',
        options: [
          { label: 'T1–T2a', value: 't1_t2a' },
          { label: 'T2b', value: 't2b' },
          { label: 'T2c', value: 't2c' },
        ],
      },
      { name: 'psa', label: 'PSA', type: 'number', unit: 'ng/mL', min: 0.1, max: 500, step: 0.1, placeholder: '例如 8' },
      {
        name: 'gleason',
        label: 'Gleason 评分（病理报告）',
        type: 'select',
        options: [6, 7, 8, 9, 10].map((value) => ({ label: `${value}`, value: String(value) })),
      },
    ],
    calculate(values) {
      const psa = num(values.psa);
      const gleason = num(values.gleason);
      let risk = '低危';
      if (values.tstage === 't2c' || psa > 20 || gleason >= 8) {
        risk = '高危';
      } else if (!(values.tstage === 't1_t2a' && psa <= 10 && gleason <= 6)) {
        risk = '中危';
      }
      const tLabels = { t1_t2a: 'T1–T2a', t2b: 'T2b', t2c: 'T2c' };
      const tone = risk === '低危' ? 'good' : risk === '中危' ? 'watch' : 'alert';
      return {
        value: risk,
        unit: '风险分层',
        label: `D’Amico ${risk}风险`,
        tone,
        interpretation: `按 D’Amico 标准，临床分期 ${tLabels[values.tstage]}、PSA ${fmt(psa, 1)} ng/mL、Gleason ${gleason} 分，归为${risk}风险组。`,
        details: [
          { label: '临床 T 分期', value: tLabels[values.tstage] || values.tstage },
          { label: 'PSA', value: `${fmt(psa, 1)} ng/mL` },
          { label: 'Gleason 评分', value: `${gleason} 分` },
          { label: '高、中、低危判定', value: '低危需 T1–T2a、PSA ≤10、Gleason ≤6 同时满足；中危为 T2b 或 Gleason 7 或 PSA 10–20；高危为 T2c 或 Gleason 8–10 或 PSA >20。' },
        ],
        note: 'D’Amico 分层最初用于临床局限性前列腺癌的生化复发风险，未包括 T3 及以上或转移性疾病。当前 NCCN/EAU 等指南还会细分为有利/不利中危，并结合 ISUP 分级分组、MRI 和分子检测；本工具仅提供传统三分层，不能单独决定主动监测、手术、放疗或系统治疗。',
      };
    },
  },
];
