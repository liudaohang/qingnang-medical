/**
 * 青囊传承 · 临床计算与单位换算工具定义
 * 所有 calculate 均为纯函数，只在浏览器本地计算，不上传任何输入。
 */

import { oncologyTools } from './oncology-tools.js';
import { nutritionTools } from './nutrition-tools.js';

const num = (value) => Number(value);
const fmt = (value, digits = 1) => Number(value).toFixed(digits);
const adultNote = '仅适用于成人；儿童、孕妇、运动员及特殊体型人群需选用相应标准。';

export const tools = [
  {
    id: 'bmi',
    name: '体质指数 BMI',
    shortName: 'BMI',
    category: '体格与营养',
    icon: 'scale',
    accent: 'jade',
    summary: '根据身高和体重计算体质指数，并按中国成人标准给出体重范围提示。',
    keywords: ['肥胖', '超重', '体重', '营养', '体格'],
    time: '约 1 分钟',
    evidence: '《成人体重判定》WS/T 428—2013；世界卫生组织成人 BMI 分类（切点不同）',
    sources: [{ label: 'WHO · Obesity and overweight', url: 'https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight' }],
    clinicalNote:
      '中国成人：BMI <18.5 为体重过低，18.5–23.9 为正常，24.0–27.9 为超重，≥28.0 为肥胖。WHO 成人超重切点为 ≥25.0、肥胖为 ≥30.0。BMI 不能区分脂肪与肌肉，也不能替代个体化营养和代谢评估。',
    fields: [
      { name: 'height', label: '身高', type: 'number', unit: 'cm', min: 80, max: 250, step: 0.1, placeholder: '例如 170' },
      { name: 'weight', label: '体重', type: 'number', unit: 'kg', min: 10, max: 400, step: 0.1, placeholder: '例如 65' },
    ],
    calculate(values) {
      const height = num(values.height) / 100;
      const weight = num(values.weight);
      const bmi = weight / (height * height);
      let label = '正常范围';
      let tone = 'good';
      if (bmi < 18.5) {
        label = '体重过低';
        tone = 'watch';
      } else if (bmi < 24) {
        label = '正常范围';
        tone = 'good';
      } else if (bmi < 28) {
        label = '超重';
        tone = 'watch';
      } else {
        label = '肥胖';
        tone = 'alert';
      }
      return {
        value: fmt(bmi, 1),
        unit: 'kg/m²',
        label,
        tone,
        interpretation: `按中国成人标准，该 BMI 属于“${label}”范围。`,
        details: [{ label: 'WHO 成人切点下', value: bmi < 25 ? '低于超重切点' : bmi < 30 ? '超重范围（≥25）' : '肥胖范围（≥30）' }],
        note: adultNote,
      };
    },
  },
  {
    id: 'bsa',
    name: '体表面积 BSA',
    shortName: 'BSA',
    category: '体格与营养',
    icon: 'body',
    accent: 'sky',
    summary: 'Mosteller 公式估算成人体表面积，常用于药物剂量与生理指标标准化。',
    keywords: ['体表面积', 'Mosteller', '剂量', '肿瘤', '儿科'],
    time: '约 1 分钟',
    evidence: 'Mosteller RD. Simplified calculation of body-surface area. N Engl J Med. 1987.',
    sources: [{ label: 'PubMed · Mosteller BSA 文献检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Mosteller+simplified+calculation+of+body-surface+area' }],
    clinicalNote:
      'Mosteller 公式：BSA (m²) = √[身高(cm) × 体重(kg) ÷ 3600]。该公式使用方便，但在极端身高体重、肥胖或水肿状态下误差可能增大；具体药物剂量须按药品说明书和机构规范。',
    fields: [
      { name: 'height', label: '身高', type: 'number', unit: 'cm', min: 50, max: 250, step: 0.1, placeholder: '例如 170' },
      { name: 'weight', label: '体重', type: 'number', unit: 'kg', min: 1, max: 400, step: 0.1, placeholder: '例如 65' },
    ],
    calculate(values) {
      const bsa = Math.sqrt((num(values.height) * num(values.weight)) / 3600);
      return {
        value: fmt(bsa, 2),
        unit: 'm²',
        label: 'Mosteller 估算值',
        tone: 'info',
        interpretation: '已按身高与体重估算体表面积，结果四舍五入至两位小数。',
        details: [{ label: '计算公式', value: '√[身高(cm) × 体重(kg) ÷ 3600]' }],
        note: '不替代具体药物的剂量计算规范；儿童、水肿及极端体型需谨慎解读。',
      };
    },
  },
  {
    id: 'egfr-ckd-epi-2021',
    name: 'eGFR · CKD-EPI 2021',
    shortName: 'eGFR',
    category: '肾功能与用药',
    icon: 'kidney',
    accent: 'plum',
    summary: '无种族系数的 2021 CKD-EPI 肌酐公式估算成人 eGFR，并显示 KDIGO G 分期。',
    keywords: ['肾小球滤过率', '肌酐', 'CKD', '肾功能', 'KDIGO'],
    time: '约 2 分钟',
    evidence: 'Inker LA, et al. New Creatinine- and Cystatin C–Based Equations to Estimate GFR without Race. N Engl J Med. 2021;385:1737–1749.',
    sources: [{ label: 'DOI · CKD-EPI 2021 原始论文', url: 'https://doi.org/10.1056/NEJMoa2102953' }],
    clinicalNote:
      '2021 CKD-EPI 肌酐公式：eGFR = 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^−1.200 × 0.9938^年龄 × 1.012（女性）。女性 κ=0.7、α=−0.241；男性 κ=0.9、α=−0.302。仅适用于成人，不适用于急性肾损伤、妊娠或极端肌肉量人群。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 60' },
      { name: 'sex', label: '生理性别', type: 'select', options: [{ label: '女性', value: 'female' }, { label: '男性', value: 'male' }] },
      { name: 'creatinine', label: '血肌酐（Scr）', type: 'number', unit: '', min: 0.1, max: 5000, step: 0.01, placeholder: '例如 1.0（请留意所选单位）' },
      { name: 'unit', label: '肌酐单位', type: 'select', options: [{ label: 'mg/dL', value: 'mgdl' }, { label: 'μmol/L', value: 'umol' }] },
    ],
    calculate(values) {
      const age = num(values.age);
      const female = values.sex === 'female';
      const scr = values.unit === 'umol' ? num(values.creatinine) / 88.4 : num(values.creatinine);
      const kappa = female ? 0.7 : 0.9;
      const alpha = female ? -0.241 : -0.302;
      const egfr = 142 * Math.pow(Math.min(scr / kappa, 1), alpha) * Math.pow(Math.max(scr / kappa, 1), -1.2) * Math.pow(0.9938, age) * (female ? 1.012 : 1);
      let stage = 'G1';
      let label = 'G1 · 正常或偏高';
      let tone = 'good';
      if (egfr < 15) {
        stage = 'G5'; label = 'G5 · 肾衰竭范围'; tone = 'alert';
      } else if (egfr < 30) {
        stage = 'G4'; label = 'G4 · 重度下降'; tone = 'alert';
      } else if (egfr < 45) {
        stage = 'G3b'; label = 'G3b · 中重度下降'; tone = 'alert';
      } else if (egfr < 60) {
        stage = 'G3a'; label = 'G3a · 轻中度下降'; tone = 'watch';
      } else if (egfr < 90) {
        stage = 'G2'; label = 'G2 · 轻度下降'; tone = 'good';
      }
      return {
        value: fmt(egfr, 1),
        unit: 'mL/min/1.73m²',
        label,
        tone,
        interpretation: `估算 eGFR 为 ${fmt(egfr, 1)} mL/min/1.73m²，对应 KDIGO ${stage} 范围。`,
        details: [
          { label: '换算后血肌酐', value: `${fmt(scr, 2)} mg/dL（${fmt(scr * 88.4, 1)} μmol/L）` },
          { label: 'KDIGO G 分期', value: stage },
        ],
        note:
          'CKD 诊断和分期还需结合白蛋白尿、肾脏影像或病理等肾损伤证据及持续时间。G1–G2 单独并不等于慢性肾病；结果可能受饮食、药物、肌肉量及检测方法影响。',
      };
    },
  },
  {
    id: 'cockcroft-gault',
    name: '肌酐清除率 · Cockcroft-Gault',
    shortName: 'CrCl',
    category: '肾功能与用药',
    icon: 'flask',
    accent: 'amber',
    summary: '按 Cockcroft-Gault 公式估算肌酐清除率，为药物剂量调整提供参考。',
    keywords: ['肌酐清除率', 'CrCl', 'Cockcroft', '药物剂量', '肾功能'],
    time: '约 2 分钟',
    evidence: 'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31–41.',
    sources: [{ label: 'PubMed · Cockcroft-Gault 原始文献', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Cockcroft+and+Gault+prediction+of+creatinine+clearance+from+serum+creatinine' }],
    clinicalNote:
      '男性 CrCl (mL/min) = [(140 − 年龄) × 体重(kg)] ÷ [72 × Scr(mg/dL)]；女性结果 × 0.85。体重应使用何种指标（实际、理想或调整体重）取决于患者体型和具体药品说明书。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 60' },
      { name: 'sex', label: '生理性别', type: 'select', options: [{ label: '女性', value: 'female' }, { label: '男性', value: 'male' }] },
      { name: 'weight', label: '体重（按药品说明书选择实际/理想体重）', type: 'number', unit: 'kg', min: 20, max: 400, step: 0.1, placeholder: '例如 70' },
      { name: 'creatinine', label: '血肌酐（Scr）', type: 'number', unit: '', min: 0.1, max: 5000, step: 0.01, placeholder: '例如 1.0（请留意所选单位）' },
      { name: 'unit', label: '肌酐单位', type: 'select', options: [{ label: 'mg/dL', value: 'mgdl' }, { label: 'μmol/L', value: 'umol' }] },
    ],
    calculate(values) {
      const age = num(values.age);
      const weight = num(values.weight);
      const scr = values.unit === 'umol' ? num(values.creatinine) / 88.4 : num(values.creatinine);
      const female = values.sex === 'female';
      const crcl = (((140 - age) * weight) / (72 * scr)) * (female ? 0.85 : 1);
      let tone = 'info';
      let label = '估算肌酐清除率';
      if (crcl < 30) {
        tone = 'alert';
        label = '重度降低范围（<30 mL/min）';
      } else if (crcl < 60) {
        tone = 'watch';
        label = '中度降低范围（30–59 mL/min）';
      } else if (crcl >= 90) {
        tone = 'good';
        label = '≥90 mL/min';
      } else {
        tone = 'good';
        label = '60–89 mL/min';
      }
      return {
        value: fmt(crcl, 1),
        unit: 'mL/min',
        label,
        tone,
        interpretation: `Cockcroft-Gault 估算肌酐清除率约 ${fmt(crcl, 1)} mL/min（未按体表面积标准化）。`,
        details: [
          { label: '换算后血肌酐', value: `${fmt(scr, 2)} mg/dL` },
          { label: '性别系数', value: female ? '× 0.85' : '× 1.00' },
        ],
        note:
          '该公式不是 eGFR 分期公式，主要用于药物剂量调整且不同药物说明书的体重选择和切点可能不同。老年、肥胖、水肿、急性肾损伤或极端肌肉量时结果可能不准确。',
      };
    },
  },
  {
    id: 'cha2ds2-vasc',
    name: 'CHA₂DS₂-VASc 评分',
    shortName: 'CHA₂DS₂-VASc',
    category: '心血管评估',
    icon: 'heart',
    accent: 'coral',
    summary: '用于非瓣膜性心房颤动患者的卒中风险分层，逐项勾选危险因素并自动计分。',
    keywords: ['房颤', '卒中风险', '抗凝', 'CHA2DS2-VASc'],
    time: '约 2 分钟',
    evidence: 'Lip GYH, et al. Refining clinical risk stratification for predicting stroke and thromboembolism in atrial fibrillation. Chest. 2010；ESC 房颤指南持续引用。',
    sources: [{ label: 'PubMed · CHA₂DS₂-VASc 原始文献', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Refining+clinical+risk+stratification+for+predicting+stroke+and+thromboembolism+in+atrial+fibrillation' }],
    clinicalNote:
      '评分不是抗凝决策本身。血栓栓塞风险随评分升高，但女性性别单独 1 分不应视为独立高危因素；是否抗凝需结合指南、出血风险、患者意愿与可逆危险因素。本工具不适用于中重度二尖瓣狭窄或机械瓣患者。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 68' },
      { name: 'female', label: '女性', type: 'checkbox', hint: '性别类别，1 分' },
      { name: 'chf', label: '充血性心力衰竭 / 左室功能不全', type: 'checkbox', hint: '1 分' },
      { name: 'hypertension', label: '高血压', type: 'checkbox', hint: '1 分' },
      { name: 'diabetes', label: '糖尿病', type: 'checkbox', hint: '1 分' },
      { name: 'stroke', label: '卒中 / TIA / 血栓栓塞病史', type: 'checkbox', hint: '2 分' },
      { name: 'vascular', label: '血管疾病（心肌梗死、外周动脉疾病或主动脉斑块）', type: 'checkbox', hint: '1 分' },
    ],
    calculate(values) {
      const age = num(values.age);
      const parts = [];
      let score = 0;
      if (values.chf) { score += 1; parts.push('心力衰竭 +1'); }
      if (values.hypertension) { score += 1; parts.push('高血压 +1'); }
      if (age >= 75) { score += 2; parts.push('年龄≥75 +2'); }
      else if (age >= 65) { score += 1; parts.push('年龄65–74 +1'); }
      if (values.diabetes) { score += 1; parts.push('糖尿病 +1'); }
      if (values.stroke) { score += 2; parts.push('卒中/TIA/血栓栓塞 +2'); }
      if (values.vascular) { score += 1; parts.push('血管疾病 +1'); }
      if (values.female) { score += 1; parts.push('女性 +1'); }
      const tone = score === 0 ? 'good' : score <= 2 ? 'watch' : 'alert';
      return {
        value: String(score),
        unit: '分',
        label: '卒中风险评分',
        tone,
        interpretation:
          score === 0
            ? '未勾选危险因素，评分为 0 分（男性）或仅因女性得 1 分时，总体血栓栓塞风险较低；仍需由医生结合指南评估。'
            : `总分 ${score} 分；风险因素越多，房颤相关卒中风险通常越高，但不直接等同于个体必然发生卒中。`,
        details: [{ label: '评分构成', value: parts.length ? parts.join(' · ') : '无计分项' }],
        note:
          '女性性别单独 1 分通常不作为独立抗凝指征。评分不能替代处方，不适用于瓣膜性房颤；请由医生结合最新指南、出血风险和患者意愿个体化决策。',
      };
    },
  },
  {
    id: 'has-bled',
    name: 'HAS-BLED 出血风险评分',
    shortName: 'HAS-BLED',
    category: '心血管评估',
    icon: 'drop',
    accent: 'coral',
    summary: '评估房颤抗凝患者的出血危险因素，帮助识别和纠正可干预的出血风险。',
    keywords: ['出血风险', '抗凝', '房颤', 'HAS-BLED'],
    time: '约 2 分钟',
    evidence: 'Pisters R, et al. A novel user-friendly score (HAS-BLED) to assess 1-year risk of major bleeding in patients with atrial fibrillation. Chest. 2010.',
    sources: [{ label: 'PubMed · HAS-BLED 原始文献', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=novel+user-friendly+score+HAS-BLED+to+assess+1-year+risk+of+major+bleeding' }],
    clinicalNote:
      'H：未控制高血压（收缩压 >160 mmHg）；A：肾功能或肝功能异常各 1 分；S：卒中史；B：出血史或易出血倾向；L：INR 不稳定；E：年龄 >65 岁；D：合用抗血小板药/NSAIDs 或饮酒过量。高评分用于识别可纠正危险因素和加强随访，不是停用抗凝药的理由。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 70' },
      { name: 'hypertension', label: '未控制的高血压（收缩压 >160 mmHg）', type: 'checkbox', hint: '1 分' },
      { name: 'renal', label: '肾功能异常（透析、肾移植或肌酐显著升高）', type: 'checkbox', hint: '1 分' },
      { name: 'liver', label: '肝功能异常（肝硬化或生化显著异常）', type: 'checkbox', hint: '1 分' },
      { name: 'stroke', label: '卒中病史', type: 'checkbox', hint: '1 分' },
      { name: 'bleeding', label: '出血史或易出血倾向', type: 'checkbox', hint: '1 分' },
      { name: 'labile_inr', label: 'INR 不稳定（如使用华法林时 TTR 低）', type: 'checkbox', hint: '1 分' },
      { name: 'drugs', label: '合用抗血小板药或 NSAIDs', type: 'checkbox', hint: '1 分' },
      { name: 'alcohol', label: '过量饮酒', type: 'checkbox', hint: '1 分' },
    ],
    calculate(values) {
      const age = num(values.age);
      let score = 0;
      const parts = [];
      const add = (cond, points, label) => {
        if (cond) { score += points; parts.push(`${label} +${points}`); }
      };
      add(values.hypertension, 1, '未控制高血压');
      add(values.renal, 1, '肾功能异常');
      add(values.liver, 1, '肝功能异常');
      add(values.stroke, 1, '卒中史');
      add(values.bleeding, 1, '出血史/倾向');
      add(values.labile_inr, 1, 'INR不稳定');
      add(age > 65, 1, '年龄>65');
      add(values.drugs, 1, '抗血小板药/NSAIDs');
      add(values.alcohol, 1, '过量饮酒');
      const tone = score >= 3 ? 'alert' : score >= 1 ? 'watch' : 'good';
      return {
        value: String(score),
        unit: '分',
        label: score >= 3 ? '出血危险因素较多（≥3 分）' : score >= 1 ? '存在可干预的出血危险因素' : '未勾选出血危险因素',
        tone,
        interpretation:
          score >= 3
            ? `评分 ${score} 分，提示出血风险因素较多。应核对并纠正可干预因素、加强随访，但不应仅凭评分停用抗凝治疗。`
            : `评分 ${score} 分。仍需动态评估血压、合并用药、肾功能和出血事件。`,
        details: [{ label: '评分构成', value: parts.length ? parts.join(' · ') : '无计分项' }],
        note: 'HAS-BLED 评分不是停药依据，也不能替代临床判断；评分≥3 提示需更密切随访和纠正可干预危险因素。',
      };
    },
  },
  {
    id: 'curb-65',
    name: 'CURB-65 肺炎严重度评分',
    shortName: 'CURB-65',
    category: '呼吸与急诊',
    icon: 'lungs',
    accent: 'sky',
    summary: '从意识、尿素、呼吸频率、血压和年龄五个维度评估社区获得性肺炎严重程度。',
    keywords: ['肺炎', 'CAP', '严重度', 'CURB-65', '急诊'],
    time: '约 2 分钟',
    evidence: 'Lim WS, et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax. 2003.',
    sources: [{ label: 'PubMed · CURB-65 原始研究', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Defining+community+acquired+pneumonia+severity+on+presentation+to+hospital+CURB-65' }],
    clinicalNote:
      '五项各 1 分：意识障碍、血尿素 >7 mmol/L、呼吸频率 ≥30 次/分、收缩压 <90 或舒张压 ≤60 mmHg、年龄 ≥65 岁。评分 0–1 分通常对应较低严重度，2 分需综合评估，≥3 分提示较重。',
    fields: [
      { name: 'age', label: '年龄', type: 'number', unit: '岁', min: 18, max: 120, step: 1, placeholder: '例如 70' },
      { name: 'confusion', label: '新发意识障碍 / 定向障碍', type: 'checkbox', hint: '1 分' },
      { name: 'urea', label: '血尿素氮 >7 mmol/L（约 BUN >19.6 mg/dL）', type: 'checkbox', hint: '1 分' },
      { name: 'resp', label: '呼吸频率 ≥30 次/分', type: 'checkbox', hint: '1 分' },
      { name: 'bp', label: '收缩压 <90 mmHg 或舒张压 ≤60 mmHg', type: 'checkbox', hint: '1 分' },
    ],
    calculate(values) {
      const age = num(values.age);
      let score = 0;
      const parts = [];
      const add = (cond, label) => { if (cond) { score += 1; parts.push(`${label} +1`); } };
      add(values.confusion, '意识障碍');
      add(values.urea, '尿素升高');
      add(values.resp, '呼吸频率≥30');
      add(values.bp, '低血压');
      add(age >= 65, '年龄≥65');
      const tone = score >= 3 ? 'alert' : score === 2 ? 'watch' : 'good';
      const label = score >= 3 ? '较高严重度（建议住院评估）' : score === 2 ? '中等严重度（需综合评估）' : '较低严重度';
      return {
        value: String(score),
        unit: '分',
        label,
        tone,
        interpretation:
          score >= 3
            ? `${score} 分提示病情可能较重，通常需住院甚至重症监护评估。`
            : score === 2
              ? '2 分属于中等风险，需结合氧合、生命体征、合并症与社会支持决定处置地点。'
              : `${score} 分通常属于低危，但是否门诊治疗仍需综合临床判断。`,
        details: [{ label: '评分构成', value: parts.length ? parts.join(' · ') : '无计分项' }],
        note: 'CURB-65 只是严重度辅助工具，不能替代氧合评估、影像、病原学与临床综合判断；免疫抑制、脓毒症或低氧患者即使低分也可能需要住院。',
      };
    },
  },
  {
    id: 'qsofa',
    name: 'qSOFA 快速筛查',
    shortName: 'qSOFA',
    category: '呼吸与急诊',
    icon: 'pulse',
    accent: 'coral',
    summary: '对疑似感染患者快速识别呼吸、意识和循环三个床旁风险指标。',
    keywords: ['脓毒症', 'Sepsis', 'qSOFA', '感染', '急诊'],
    time: '约 1 分钟',
    evidence: 'Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    sources: [{ label: 'DOI · Sepsis-3 共识', url: 'https://doi.org/10.1001/jama.2016.0287' }],
    clinicalNote: 'qSOFA 三项各 1 分：呼吸频率 ≥22 次/分、意识状态改变（GCS <15）、收缩压 ≤100 mmHg。评分 ≥2 提示预后风险较高，应进一步评估器官功能障碍。',
    fields: [
      { name: 'resp', label: '呼吸频率 ≥22 次/分', type: 'checkbox', hint: '1 分' },
      { name: 'mental', label: '意识状态改变（GCS <15）', type: 'checkbox', hint: '1 分' },
      { name: 'sbp', label: '收缩压 ≤100 mmHg', type: 'checkbox', hint: '1 分' },
    ],
    calculate(values) {
      let score = 0;
      const parts = [];
      if (values.resp) { score += 1; parts.push('呼吸频率≥22 +1'); }
      if (values.mental) { score += 1; parts.push('意识改变 +1'); }
      if (values.sbp) { score += 1; parts.push('收缩压≤100 +1'); }
      const high = score >= 2;
      return {
        value: String(score),
        unit: '分',
        label: high ? 'qSOFA 阳性（≥2 分）' : '未达 qSOFA 阳性阈值',
        tone: high ? 'alert' : 'good',
        interpretation: high
          ? '存在至少两项风险指标，提示疑似感染患者发生不良结局的风险升高，应尽快完成全面评估并排查器官功能障碍。'
          : '当前未达到 qSOFA 阳性阈值，但不能据此排除脓毒症；临床高度怀疑时仍应继续评估。',
        details: [{ label: '评分构成', value: parts.length ? parts.join(' · ') : '无计分项' }],
        note: 'qSOFA 不是脓毒症的单独诊断标准，也不替代 SOFA 评分、乳酸、感染证据和临床判断；不推荐单独作为筛查工具排除脓毒症。',
      };
    },
  },
  {
    id: 'gcs',
    name: '格拉斯哥昏迷评分 GCS',
    shortName: 'GCS',
    category: '神经评估',
    icon: 'brain',
    accent: 'violet',
    summary: '通过睁眼、语言和运动三部分反应计算 GCS 总分，并给出严重程度提示。',
    keywords: ['意识', '昏迷', 'GCS', '神经', '急诊'],
    time: '约 2 分钟',
    evidence: 'Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974.',
    sources: [{ label: 'PubMed · GCS 原始文献', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Assessment+of+coma+and+impaired+consciousness+a+practical+scale+Teasdale+Jennett' }],
    clinicalNote:
      'GCS 总分 3–15 分：13–15 轻度，9–12 中度，≤8 重度昏迷范围。气管插管、语言障碍或镇静会影响语言评分，应在记录中注明并尽量记录各分项。',
    fields: [
      {
        name: 'eye', label: '睁眼反应（E）', type: 'select',
        options: [
          { label: '4 分 · 自发睁眼', value: '4' }, { label: '3 分 · 呼唤后睁眼', value: '3' },
          { label: '2 分 · 疼痛刺激后睁眼', value: '2' }, { label: '1 分 · 无睁眼反应', value: '1' },
        ],
      },
      {
        name: 'verbal', label: '语言反应（V）', type: 'select',
        options: [
          { label: '5 分 · 定向力正常', value: '5' }, { label: '4 分 · 言语混乱', value: '4' },
          { label: '3 分 · 不恰当的词语', value: '3' }, { label: '2 分 · 只能发出难以理解的声音', value: '2' },
          { label: '1 分 · 无语言反应', value: '1' },
        ],
      },
      {
        name: 'motor', label: '运动反应（M）', type: 'select',
        options: [
          { label: '6 分 · 遵嘱运动', value: '6' }, { label: '5 分 · 疼痛定位', value: '5' },
          { label: '4 分 · 疼痛回避', value: '4' }, { label: '3 分 · 异常屈曲（去皮质）', value: '3' },
          { label: '2 分 · 异常伸展（去大脑）', value: '2' }, { label: '1 分 · 无运动反应', value: '1' },
        ],
      },
    ],
    calculate(values) {
      const eye = num(values.eye);
      const verbal = num(values.verbal);
      const motor = num(values.motor);
      const total = eye + verbal + motor;
      let label = '轻度意识障碍范围';
      let tone = 'good';
      if (total <= 8) { label = '重度意识障碍范围'; tone = 'alert'; }
      else if (total <= 12) { label = '中度意识障碍范围'; tone = 'watch'; }
      return {
        value: String(total),
        unit: '分',
        label,
        tone,
        interpretation: `GCS E${eye} V${verbal} M${motor}，总分 ${total}/15。`,
        details: [
          { label: '睁眼反应 E', value: `${eye} / 4` },
          { label: '语言反应 V', value: `${verbal} / 5` },
          { label: '运动反应 M', value: `${motor} / 6` },
        ],
        note: '总分 ≤8 提示严重意识障碍，需紧急评估气道保护。气管插管患者语言项常记为 1 分（或按机构规范标注），应同时记录分项及干扰因素。',
      };
    },
  },
  {
    id: 'hba1c',
    name: 'HbA1c 单位换算',
    shortName: 'HbA1c',
    category: '检验换算',
    icon: 'convert',
    accent: 'amber',
    summary: '在 NGSP（%）与 IFCC（mmol/mol）两种糖化血红蛋白单位之间互相换算。',
    keywords: ['糖化血红蛋白', 'HbA1c', 'NGSP', 'IFCC', '糖尿病'],
    time: '约 1 分钟',
    evidence: 'IFCC–NGSP 主方程：NGSP(%) = 0.09148 × IFCC(mmol/mol) + 2.152；本工具使用等价式 mmol/mol = (% − 2.15) × 10.929。',
    sources: [{ label: 'NGSP · IFCC 单位换算', url: 'https://www.ngsp.org/ifccngsp.asp' }],
    clinicalNote: '两种单位描述的是同一检测结果，仅用于报告换算；不同检测方法、血红蛋白变异体和临床状态会影响 HbA1c 的解读。',
    fields: [
      { name: 'value', label: 'HbA1c 数值', type: 'number', unit: '', min: 1, max: 300, step: 0.1, placeholder: '例如 7.0（请留意所选单位）' },
      { name: 'unit', label: '输入单位', type: 'select', options: [{ label: '%（NGSP）', value: 'percent' }, { label: 'mmol/mol（IFCC）', value: 'mmol' }] },
    ],
    calculate(values) {
      const input = num(values.value);
      const fromPercent = values.unit === 'percent';
      const percent = fromPercent ? input : input / 10.929 + 2.15;
      const mmol = fromPercent ? (input - 2.15) * 10.929 : input;
      return {
        value: fromPercent ? fmt(mmol, 1) : fmt(percent, 2),
        unit: fromPercent ? 'mmol/mol（IFCC）' : '%（NGSP）',
        label: '单位换算结果',
        tone: 'info',
        interpretation: `${fromPercent ? `${fmt(input, 1)}%` : `${fmt(input, 1)} mmol/mol`} 相当于 ${fromPercent ? `${fmt(mmol, 1)} mmol/mol` : `${fmt(percent, 2)}%`}。`,
        details: [
          { label: 'NGSP', value: `${fmt(percent, 2)} %` },
          { label: 'IFCC', value: `${fmt(mmol, 1)} mmol/mol` },
        ],
        note: '本工具只换算单位，不判断血糖控制是否达标。HbA1c 目标应个体化，并结合原始报告、检测方法和临床情况由医生解读。',
      };
    },
  },
  {
    id: 'glucose',
    name: '血糖单位换算',
    shortName: '血糖',
    category: '检验换算',
    icon: 'convert',
    accent: 'coral',
    summary: '在 mg/dL 与 mmol/L 两种常用血糖单位之间互相换算。',
    keywords: ['血糖', '葡萄糖', 'mg/dL', 'mmol/L', '换算'],
    time: '约 1 分钟',
    evidence: '葡萄糖摩尔质量换算：1 mmol/L = 18.0182 mg/dL。',
    sources: [],
    clinicalNote: '换算采用葡萄糖分子量 180.182 g/mol。仅用于单位转换，不提供高低血糖诊断或危急值判定；请结合标本类型（血浆/全血）、空腹状态及实验室参考范围。',
    fields: [
      { name: 'value', label: '血糖数值', type: 'number', unit: '', min: 0.1, max: 2000, step: 0.01, placeholder: '例如 7.0（请留意所选单位）' },
      { name: 'unit', label: '输入单位', type: 'select', options: [{ label: 'mmol/L', value: 'mmol' }, { label: 'mg/dL', value: 'mgdl' }] },
    ],
    calculate(values) {
      const input = num(values.value);
      const fromMmol = values.unit === 'mmol';
      const mmol = fromMmol ? input : input / 18.0182;
      const mgdl = fromMmol ? input * 18.0182 : input;
      return {
        value: fromMmol ? fmt(mgdl, 1) : fmt(mmol, 2),
        unit: fromMmol ? 'mg/dL' : 'mmol/L',
        label: '单位换算结果',
        tone: 'info',
        interpretation: `${fmt(input, 2)} ${fromMmol ? 'mmol/L' : 'mg/dL'} ≈ ${fromMmol ? `${fmt(mgdl, 1)} mg/dL` : `${fmt(mmol, 2)} mmol/L`}。`,
        details: [
          { label: 'mmol/L', value: fmt(mmol, 2) },
          { label: 'mg/dL', value: fmt(mgdl, 1) },
        ],
        note: '仅作单位换算，不用于自行判断或调整降糖治疗；低血糖症状或极值结果请立即按临床流程处理。',
      };
    },
  },
  {
    id: 'creatinine',
    name: '血肌酐单位换算',
    shortName: '肌酐换算',
    category: '检验换算',
    icon: 'convert',
    accent: 'violet',
    summary: '在 mg/dL 与 μmol/L 两种血肌酐报告单位之间互相换算。',
    keywords: ['肌酐', 'creatinine', 'mg/dL', 'μmol/L', '换算'],
    time: '约 1 分钟',
    evidence: '血肌酐换算关系：1 mg/dL = 88.4 μmol/L。',
    sources: [],
    clinicalNote: '换算系数 88.4 对应肌酐分子量。不同实验室、酶法与苦味酸法、肌肉量和标本处理可影响结果，参考范围以检验报告为准。',
    fields: [
      { name: 'value', label: '血肌酐数值', type: 'number', unit: '', min: 0.01, max: 3000, step: 0.01, placeholder: '例如 1.0' },
      { name: 'unit', label: '输入单位', type: 'select', options: [{ label: 'mg/dL', value: 'mgdl' }, { label: 'μmol/L', value: 'umol' }] },
    ],
    calculate(values) {
      const input = num(values.value);
      const fromMg = values.unit === 'mgdl';
      const mgdl = fromMg ? input : input / 88.4;
      const umol = fromMg ? input * 88.4 : input;
      return {
        value: fromMg ? fmt(umol, 1) : fmt(mgdl, 2),
        unit: fromMg ? 'μmol/L' : 'mg/dL',
        label: '单位换算结果',
        tone: 'info',
        interpretation: `${fmt(input, 2)} ${fromMg ? 'mg/dL' : 'μmol/L'} ≈ ${fromMg ? `${fmt(umol, 1)} μmol/L` : `${fmt(mgdl, 2)} mg/dL`}。`,
        details: [
          { label: 'mg/dL', value: fmt(mgdl, 2) },
          { label: 'μmol/L', value: fmt(umol, 1) },
        ],
        note: '换算后可用于 eGFR 或 Cockcroft-Gault 工具。肌酐结果异常请结合年龄、体重、尿检与临床背景由医生评估。',
      };
    },
  },
  {
    id: 'corrected-calcium',
    name: '白蛋白校正血钙',
    shortName: '校正血钙',
    category: '检验换算',
    icon: 'flask',
    accent: 'sky',
    summary: '按血清白蛋白浓度校正总钙，辅助解读低白蛋白状态下的钙水平。',
    keywords: ['血钙', '白蛋白', '校正钙', '钙代谢', '检验'],
    time: '约 1 分钟',
    evidence: 'Payne RB, et al. Interpretation of serum calcium in patients with abnormal serum proteins. Br Med J. 1973；校正公式：校正钙(mmol/L) = 实测总钙 + 0.02 × [40 − 白蛋白(g/L)]。',
    sources: [{ label: 'PubMed · Payne 血清钙校正文献', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Interpretation+of+serum+calcium+in+patients+with+abnormal+serum+proteins' }],
    clinicalNote: '本工具采用 SI 单位：总钙 mmol/L、白蛋白 g/L。校正钙仅是估算，在慢性肾病、酸碱失衡、危重症或白蛋白显著异常时不可靠；应以离子钙、白蛋白校正公式适用性和临床综合判断为准。',
    fields: [
      { name: 'calcium', label: '实测总钙', type: 'number', unit: 'mmol/L', min: 0.5, max: 5, step: 0.01, placeholder: '例如 2.00' },
      { name: 'albumin', label: '血清白蛋白', type: 'number', unit: 'g/L', min: 5, max: 80, step: 0.1, placeholder: '例如 30' },
    ],
    calculate(values) {
      const calcium = num(values.calcium);
      const albumin = num(values.albumin);
      const corrected = calcium + 0.02 * (40 - albumin);
      return {
        value: fmt(corrected, 2),
        unit: 'mmol/L',
        label: '白蛋白校正总钙估算值',
        tone: 'info',
        interpretation: `按 Payne 公式校正后血钙约 ${fmt(corrected, 2)} mmol/L（${fmt(corrected * 4.008, 2)} mg/dL）。`,
        details: [
          { label: '校正公式', value: '实测总钙 + 0.02 × (40 − 白蛋白 g/L)' },
          { label: '换算为 mg/dL', value: fmt(corrected * 4.008, 2) },
          { label: '校正增量', value: `${corrected - calcium >= 0 ? '+' : ''}${fmt(corrected - calcium, 2)} mmol/L` },
        ],
        note: '校正值不能替代离子钙或临床判断；低钙症状明显、慢性肾脏病、酸碱紊乱或危重患者应结合离子钙及心电监护等综合处理。',
      };
    },
  },
  {
    id: 'plasma-osmolality',
    name: '血浆渗透压估算',
    shortName: '渗透压',
    category: '检验换算',
    icon: 'flask',
    accent: 'jade',
    summary: '根据血钠、血糖和尿素计算估算血浆渗透压，辅助理解水电解质状态。',
    keywords: ['渗透压', '血钠', '高渗', '水电解质', 'ICU'],
    time: '约 1 分钟',
    evidence: '临床常用估算公式：血浆渗透压 ≈ 2 × Na⁺(mmol/L) + 葡萄糖(mmol/L) + 尿素(mmol/L)。',
    sources: [],
    clinicalNote: '不同教材的参考范围略有差异，成人常用约 275–295 mOsm/kg。有效渗透压（tonicity）通常不计尿素；本工具不提供高渗状态诊断或补液处方。',
    fields: [
      { name: 'sodium', label: '血钠 Na⁺', type: 'number', unit: 'mmol/L', min: 80, max: 220, step: 0.1, placeholder: '例如 140' },
      { name: 'glucose', label: '血糖', type: 'number', unit: 'mmol/L', min: 0.1, max: 100, step: 0.01, placeholder: '例如 5.5' },
      { name: 'urea', label: '血尿素（不是尿素氮 BUN）', type: 'number', unit: 'mmol/L', min: 0.1, max: 80, step: 0.1, placeholder: '例如 5.0' },
    ],
    calculate(values) {
      const sodium = num(values.sodium);
      const glucose = num(values.glucose);
      const urea = num(values.urea);
      const osm = 2 * sodium + glucose + urea;
      return {
        value: fmt(osm, 1),
        unit: 'mOsm/kg',
        label: '估算血浆渗透压',
        tone: 'info',
        interpretation: `估算血浆渗透压约 ${fmt(osm, 1)} mOsm/kg。是否异常需结合实验室实测渗透压、有效渗透压与临床背景。`,
        details: [
          { label: '公式', value: '2 × Na⁺ + 葡萄糖 + 尿素（均为 mmol/L）' },
          { label: '换算提示', value: '若给出的血糖为 mg/dL，请先除以 18.0182；尿素氮 BUN mg/dL 与尿素 mmol/L 不同。' },
        ],
        note: '本结果不是渗透压间隙或有效渗透压。高血糖、尿毒症、酒精或药物中毒及危重症需按规范检测和评估，不应据此自行补液或用药。',
      };
    },
  },
  {
    id: 'qtc',
    name: 'QTc 心率校正',
    shortName: 'QTc',
    category: '心血管评估',
    icon: 'pulse',
    accent: 'amber',
    summary: '根据 QT 间期与心率，同时计算 Bazett 与 Fridericia 两种校正 QT 间期。',
    keywords: ['QT', 'QTc', '心电图', 'Bazett', 'Fridericia'],
    time: '约 1 分钟',
    evidence: 'Bazett：QTc = QT / √RR；Fridericia：QTc = QT / ∛RR（RR 单位：秒）。AHA/ACCF/HRS 心电图标准化建议。',
    sources: [{ label: 'AHA Journals · AHA/ACCF/HRS Recommendations for the Standardization and Interpretation of the Electrocardiogram', url: 'https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.109.192704' }],
    clinicalNote: 'Bazett 公式在高心率时可能过度校正、低心率时校正不足；Fridericia 在心率两端相对稳健。QT 应取自同一导联，注意 U 波、心律不齐和测量误差。',
    fields: [
      { name: 'qt', label: 'QT 间期', type: 'number', unit: 'ms', min: 150, max: 800, step: 1, placeholder: '例如 400' },
      { name: 'hr', label: '心率', type: 'number', unit: '次/分', min: 25, max: 220, step: 1, placeholder: '例如 75' },
    ],
    calculate(values) {
      const qt = num(values.qt);
      const hr = num(values.hr);
      const rr = 60 / hr;
      const bazett = qt / Math.sqrt(rr);
      const fridericia = qt / Math.cbrt(rr);
      const elevated = bazett >= 450;
      return {
        value: fmt(bazett, 1),
        unit: 'ms · Bazett QTc',
        label: '按 Bazett 公式校正',
        tone: elevated ? 'watch' : 'info',
        interpretation: `Bazett QTc ${fmt(bazett, 1)} ms，Fridericia QTc ${fmt(fridericia, 1)} ms。`,
        details: [
          { label: 'RR 间期', value: `${fmt(rr, 3)} 秒` },
          { label: 'Bazett QTc', value: `${fmt(bazett, 1)} ms` },
          { label: 'Fridericia QTc', value: `${fmt(fridericia, 1)} ms` },
        ],
        note: 'QTc 阈值受性别、年龄、导联、心律及公式影响；本工具不判断长 QT 综合征或决定停药。使用可能延长 QT 的药物或出现晕厥、心悸时，请由医生结合电解质、用药和完整心电图评估。',
      };
    },
  },
  ...oncologyTools,
  ...nutritionTools,
];

export const toolCategories = ['体格与营养', '肾功能与用药', '心血管评估', '呼吸与急诊', '神经评估', '检验换算', '肿瘤评估', '营养与衰弱'];

export const getTool = (id) => tools.find((tool) => tool.id === id);
