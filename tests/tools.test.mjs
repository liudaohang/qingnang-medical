import test from 'node:test';
import assert from 'node:assert/strict';
import { tools, getTool, toolCategories } from '../src/scripts/tools.js';

const calc = (id, values) => getTool(id).calculate(values);
const near = (actual, expected, tolerance = 0.06) => {
  const value = Number(String(actual).replace(/[^0-9.eE+-]/g, ''));
  assert.ok(Math.abs(value - expected) <= tolerance, `expected ${actual} ≈ ${expected} (±${tolerance})`);
};

test('工具目录结构完整且 ID 唯一', () => {
  assert.equal(tools.length, 25);
  assert.equal(new Set(tools.map((tool) => tool.id)).size, tools.length);
  for (const tool of tools) {
    assert.ok(tool.id && tool.name && tool.shortName && tool.summary && tool.evidence && tool.clinicalNote);
    assert.ok(toolCategories.includes(tool.category));
    assert.ok(tool.fields.length > 0);
    assert.equal(typeof tool.calculate, 'function');
  }
});

test('所有工具对示例输入返回统一结果结构', () => {
  const samples = {
    bmi: { height: '170', weight: '65' },
    bsa: { height: '170', weight: '65' },
    'egfr-ckd-epi-2021': { age: '60', sex: 'male', creatinine: '1.0', unit: 'mgdl' },
    'cockcroft-gault': { age: '60', sex: 'male', weight: '70', creatinine: '1.0', unit: 'mgdl' },
    'cha2ds2-vasc': { age: '68', female: false, chf: false, hypertension: true, diabetes: false, stroke: false, vascular: false },
    'has-bled': { age: '70', hypertension: true, renal: false, liver: false, stroke: false, bleeding: false, labile_inr: false, drugs: false, alcohol: false },
    'curb-65': { age: '70', confusion: false, urea: false, resp: true, bp: false },
    qsofa: { resp: true, mental: false, sbp: false },
    gcs: { eye: '4', verbal: '5', motor: '6' },
    hba1c: { value: '7.0', unit: 'percent' },
    glucose: { value: '7.0', unit: 'mmol' },
    creatinine: { value: '1.0', unit: 'mgdl' },
    'corrected-calcium': { calcium: '2.0', albumin: '30' },
    'plasma-osmolality': { sodium: '140', glucose: '5.5', urea: '5' },
    qtc: { qt: '400', hr: '75' },
    'calvert-carboplatin': { auc: '6', gfr: '150', mode: 'cap' },
    ecog: { ecog: '2' },
    khorana: { cancer: 'very_high', height: '170', weight: '105', platelet: '400', hemoglobin: '90', leukocyte: '12', esa: false },
    mascc: { burden: 'mild', no_hypotension: true, no_copd: true, tumor_type: 'solid', prior_fungal: false, no_dehydration: true, outpatient: true, age: '45' },
    albi: { bilirubin: '30', albumin: '35' },
    'child-pugh': { bilirubin: '40', albumin: '30', inr: '2.0', ascites: 'mild', encephalopathy: 'none' },
    ipi: { age: '70', ldh: true, ecog: '2', stage: true, extranodal: true },
    damico: { tstage: 't2c', psa: '25', gleason: '8' },
    'mna-sf': { intake: '2', weightloss: '3', mobility: '2', stress: '2', neuro: '2', height: '170', weight: '65' },
    frail: { fatigue: 'no', resistance: 'no', ambulation: 'no', illness: 'no', weightloss: 'no' },
  };
  for (const tool of tools) {
    const result = tool.calculate(samples[tool.id]);
    for (const key of ['value', 'unit', 'label', 'tone', 'interpretation', 'details', 'note']) {
      assert.ok(key in result, `${tool.id} missing ${key}`);
    }
    assert.ok(['good', 'watch', 'alert', 'info'].includes(result.tone));
    assert.ok(Array.isArray(result.details) && result.details.length > 0);
    assert.ok(String(result.value).trim().length > 0);
  }
});

test('BMI：中国成人切点与边界', () => {
  const normal = calc('bmi', { height: '170', weight: '65' });
  assert.equal(normal.value, '22.5');
  assert.equal(normal.label, '正常范围');
  assert.equal(normal.tone, 'good');
  assert.equal(calc('bmi', { height: '160', weight: '45' }).label, '体重过低');
  assert.equal(calc('bmi', { height: '170', weight: '75' }).label, '超重');
  assert.equal(calc('bmi', { height: '170', weight: '85' }).label, '肥胖');
});

test('BSA：Mosteller 公式', () => {
  const result = calc('bsa', { height: '170', weight: '65' });
  assert.equal(result.value, '1.75');
  assert.equal(result.unit, 'm²');
});

test('eGFR：2021 CKD-EPI 肌酐公式（含单位换算与 G 分期）', () => {
  const male = calc('egfr-ckd-epi-2021', { age: '60', sex: 'male', creatinine: '1.0', unit: 'mgdl' });
  assert.equal(male.value, '86.2');
  assert.ok(male.label.startsWith('G2'));
  const maleUmol = calc('egfr-ckd-epi-2021', { age: '60', sex: 'male', creatinine: '88.4', unit: 'umol' });
  assert.equal(maleUmol.value, male.value);
  const female = calc('egfr-ckd-epi-2021', { age: '60', sex: 'female', creatinine: '0.8', unit: 'mgdl' });
  assert.equal(female.value, '84.3');
  assert.ok(female.details[1].value === 'G2');
  const male40 = calc('egfr-ckd-epi-2021', { age: '40', sex: 'male', creatinine: '1.2', unit: 'mgdl' });
  assert.equal(male40.value, '78.4');
});

test('Cockcroft-Gault：性别系数与单位换算', () => {
  assert.equal(calc('cockcroft-gault', { age: '60', sex: 'male', weight: '70', creatinine: '1.0', unit: 'mgdl' }).value, '77.8');
  assert.equal(calc('cockcroft-gault', { age: '60', sex: 'female', weight: '70', creatinine: '1.0', unit: 'mgdl' }).value, '66.1');
  assert.equal(calc('cockcroft-gault', { age: '60', sex: 'male', weight: '70', creatinine: '88.4', unit: 'umol' }).value, '77.8');
});

test('CHA₂DS₂-VASc：年龄分层、性别与最高分', () => {
  const base = { female: false, chf: false, hypertension: false, diabetes: false, stroke: false, vascular: false };
  assert.equal(calc('cha2ds2-vasc', { ...base, age: '60' }).value, '0');
  assert.equal(calc('cha2ds2-vasc', { ...base, age: '66', female: true }).value, '2');
  const all = calc('cha2ds2-vasc', { age: '78', female: true, chf: true, hypertension: true, diabetes: true, stroke: true, vascular: true });
  assert.equal(all.value, '9');
  assert.equal(all.tone, 'alert');
});

test('HAS-BLED：最多 9 分与各项计分', () => {
  const empty = calc('has-bled', { age: '50', hypertension: false, renal: false, liver: false, stroke: false, bleeding: false, labile_inr: false, drugs: false, alcohol: false });
  assert.equal(empty.value, '0');
  assert.equal(empty.tone, 'good');
  const example = calc('has-bled', { age: '70', hypertension: true, renal: true, liver: false, stroke: true, bleeding: true, labile_inr: false, drugs: true, alcohol: true });
  assert.equal(example.value, '7');
  assert.equal(example.tone, 'alert');
  assert.equal(calc('has-bled', { age: '70', hypertension: true, renal: true, liver: true, stroke: true, bleeding: true, labile_inr: true, drugs: true, alcohol: true }).value, '9');
});

test('CURB-65：五个项目与分层', () => {
  const high = calc('curb-65', { age: '70', confusion: true, urea: true, resp: true, bp: true });
  assert.equal(high.value, '5');
  assert.equal(high.tone, 'alert');
  const low = calc('curb-65', { age: '50', confusion: false, urea: false, resp: false, bp: false });
  assert.equal(low.value, '0');
  assert.equal(low.tone, 'good');
  assert.equal(calc('curb-65', { age: '50', confusion: true, urea: true, resp: false, bp: false }).tone, 'watch');
  assert.equal(calc('curb-65', { age: '65', confusion: false, urea: false, resp: false, bp: false }).value, '1');
});

test('qSOFA：三项评分与阳性阈值', () => {
  assert.equal(calc('qsofa', { resp: true, mental: true, sbp: true }).value, '3');
  assert.equal(calc('qsofa', { resp: true, mental: true, sbp: false }).tone, 'alert');
  assert.equal(calc('qsofa', { resp: true, mental: false, sbp: false }).tone, 'good');
  assert.equal(calc('qsofa', { resp: false, mental: false, sbp: false }).value, '0');
});

test('GCS：分项相加与严重程度', () => {
  const moderate = calc('gcs', { eye: '3', verbal: '4', motor: '5' });
  assert.equal(moderate.value, '12');
  assert.equal(moderate.tone, 'watch');
  assert.equal(calc('gcs', { eye: '4', verbal: '5', motor: '6' }).value, '15');
  const severe = calc('gcs', { eye: '1', verbal: '1', motor: '1' });
  assert.equal(severe.value, '3');
  assert.equal(severe.tone, 'alert');
});

test('HbA1c 与血糖单位双向换算', () => {
  const percent = calc('hba1c', { value: '7.0', unit: 'percent' });
  assert.equal(percent.value, '53.0');
  assert.ok(percent.unit.includes('mmol/mol'));
  const mmol = calc('hba1c', { value: '48', unit: 'mmol' });
  assert.equal(mmol.value, '6.54');
  const mg = calc('glucose', { value: '126', unit: 'mgdl' });
  assert.equal(mg.value, '6.99');
  assert.equal(calc('glucose', { value: '7.0', unit: 'mmol' }).value, '126.1');
});

test('血肌酐、校正血钙、血浆渗透压与 QTc', () => {
  assert.equal(calc('creatinine', { value: '1.2', unit: 'mgdl' }).value, '106.1');
  assert.equal(calc('creatinine', { value: '88.4', unit: 'umol' }).value, '1.00');
  const calcium = calc('corrected-calcium', { calcium: '2.0', albumin: '30' });
  assert.equal(calcium.value, '2.20');
  assert.equal(calcium.details.find((item) => item.label === '换算为 mg/dL').value, '8.82');
  assert.equal(calc('plasma-osmolality', { sodium: '140', glucose: '5.5', urea: '5' }).value, '290.5');
  const qtc = calc('qtc', { qt: '400', hr: '75' });
  assert.equal(qtc.value, '447.2');
  assert.equal(qtc.details.find((item) => item.label === 'Fridericia QTc').value, '430.9 ms');
  const qtc60 = calc('qtc', { qt: '400', hr: '60' });
  assert.equal(qtc60.value, '400.0');
  near(qtc.value, 447.21, 0.05);
});

test('Calvert 卡铂剂量：公式、GFR 封顶与输出单位', () => {
  const capped = calc('calvert-carboplatin', { auc: '6', gfr: '150', mode: 'cap' });
  assert.equal(capped.value, '900');
  assert.equal(capped.unit, 'mg');
  assert.ok(capped.details.find((item) => item.label === '采用的有效 GFR').value.includes('125'));
  assert.equal(calc('calvert-carboplatin', { auc: '5', gfr: '60', mode: 'cap' }).value, '425');
  const raw = calc('calvert-carboplatin', { auc: '6', gfr: '150', mode: 'raw' });
  assert.equal(raw.value, '1050');
  assert.equal(calc('calvert-carboplatin', { auc: '6', gfr: '150' }).value, '900', '未指定口径时按 FDA 封顶口径');
  const normal = calc('calvert-carboplatin', { auc: '6', gfr: '100', mode: 'raw' });
  assert.equal(normal.value, '750');
  assert.equal(normal.details.find((item) => item.label === '未封顶剂量').value, '750 mg');
});

test('ECOG：0–5 级、语意与色调', () => {
  assert.equal(calc('ecog', { ecog: '0' }).value, '0');
  assert.equal(calc('ecog', { ecog: '0' }).tone, 'good');
  const grade2 = calc('ecog', { ecog: '2' });
  assert.equal(grade2.value, '2');
  assert.equal(grade2.label, 'ECOG 2 · 能走动和自理，不能工作');
  assert.equal(grade2.tone, 'watch');
  assert.equal(calc('ecog', { ecog: '4' }).tone, 'alert');
  assert.equal(calc('ecog', { ecog: '5' }).tone, 'alert');
  assert.ok(calc('ecog', { ecog: '3' }).interpretation.includes('有限自理'));
});

test('Khorana：肿瘤部位、阈值、BMI 与风险分组', () => {
  const high = calc('khorana', { cancer: 'very_high', height: '170', weight: '105', platelet: '400', hemoglobin: '90', leukocyte: '12', esa: false });
  assert.equal(high.value, '6');
  assert.equal(high.label, 'Khorana 6 分 · 高危');
  assert.equal(high.tone, 'alert');
  const low = calc('khorana', { cancer: 'other', height: '170', weight: '65', platelet: '200', hemoglobin: '130', leukocyte: '7', esa: false });
  assert.equal(low.value, '0');
  assert.equal(low.label, 'Khorana 0 分 · 低危');
  assert.equal(low.tone, 'good');
  const intermediate = calc('khorana', { cancer: 'high', height: '170', weight: '65', platelet: '200', hemoglobin: '130', leukocyte: '7', esa: false });
  assert.equal(intermediate.value, '1');
  assert.equal(intermediate.tone, 'watch');
  const threshold = calc('khorana', { cancer: 'other', height: '170', weight: '65', platelet: '349', hemoglobin: '100', leukocyte: '11', esa: false });
  assert.equal(threshold.value, '0', '349、100、11 均未达到计分阈值');
  const esa = calc('khorana', { cancer: 'other', height: '170', weight: '65', platelet: '200', hemoglobin: '130', leukocyte: '7', esa: true });
  assert.equal(esa.value, '1');
});

test('MASCC：评分、实体瘤/血液肿瘤规则与低危阈值', () => {
  const low = calc('mascc', { burden: 'mild', no_hypotension: true, no_copd: true, tumor_type: 'solid', prior_fungal: false, no_dehydration: true, outpatient: true, age: '45' });
  assert.equal(low.value, '26');
  assert.equal(low.label, '低危（MASCC ≥21 分）');
  assert.equal(low.tone, 'good');
  const notLow = calc('mascc', { burden: 'moderate', no_hypotension: true, no_copd: true, tumor_type: 'heme', prior_fungal: true, no_dehydration: true, outpatient: true, age: '45' });
  assert.equal(notLow.value, '20');
  assert.equal(notLow.label, '非低危（MASCC <21 分）');
  assert.equal(notLow.tone, 'watch');
  const hemeNoFungal = calc('mascc', { burden: 'severe', no_hypotension: false, no_copd: false, tumor_type: 'heme', prior_fungal: false, no_dehydration: false, outpatient: false, age: '70' });
  assert.equal(hemeNoFungal.value, '4');
  const solidPriorFungal = calc('mascc', { burden: 'severe', no_hypotension: false, no_copd: false, tumor_type: 'solid', prior_fungal: true, no_dehydration: false, outpatient: false, age: '70' });
  assert.equal(solidPriorFungal.value, '4', '实体瘤即使有既往真菌感染仍计 4 分');
});

test('ALBI：公式、分级与标准单位', () => {
  const grade1 = calc('albi', { bilirubin: '10', albumin: '42' });
  assert.equal(grade1.value, '-2.91');
  assert.equal(grade1.label, 'ALBI 1级');
  assert.equal(grade1.tone, 'good');
  const grade2 = calc('albi', { bilirubin: '30', albumin: '35' });
  assert.equal(grade2.value, '-2.00');
  assert.equal(grade2.label, 'ALBI 2级');
  assert.equal(grade2.tone, 'watch');
  const grade3 = calc('albi', { bilirubin: '100', albumin: '25' });
  assert.equal(grade3.value, '-0.80');
  assert.equal(grade3.label, 'ALBI 3级');
  assert.equal(grade3.tone, 'alert');
  assert.ok(grade2.details.some((item) => item.value.includes('log10')));
});

test('Child-Pugh：五项评分、分界值与 A/B/C 分级', () => {
  const a = calc('child-pugh', { bilirubin: '20', albumin: '40', inr: '1.2', ascites: 'none', encephalopathy: 'none' });
  assert.equal(a.value, '5');
  assert.equal(a.label, 'Child-Pugh A级');
  assert.equal(a.tone, 'good');
  const b = calc('child-pugh', { bilirubin: '40', albumin: '30', inr: '2.0', ascites: 'mild', encephalopathy: 'none' });
  assert.equal(b.value, '9');
  assert.equal(b.label, 'Child-Pugh B级');
  assert.equal(b.tone, 'watch');
  const c = calc('child-pugh', { bilirubin: '60', albumin: '25', inr: '2.5', ascites: 'moderate', encephalopathy: 'moderate' });
  assert.equal(c.value, '15');
  assert.equal(c.label, 'Child-Pugh C级');
  assert.equal(c.tone, 'alert');
  const edge = calc('child-pugh', { bilirubin: '51', albumin: '35', inr: '2.3', ascites: 'none', encephalopathy: 'none' });
  assert.equal(edge.value, '8', '51 μmol/L、35 g/L、INR 2.3 分别对应 2、2、2 分');
});

test('IPI：五项因素、0–5 分组与原始生存率', () => {
  const low = calc('ipi', { age: '50', ldh: false, ecog: '0', stage: false, extranodal: false });
  assert.equal(low.value, '0');
  assert.equal(low.label, 'IPI 0 分 · 低危');
  assert.equal(low.tone, 'good');
  const lowIntermediate = calc('ipi', { age: '70', ldh: true, ecog: '0', stage: false, extranodal: false });
  assert.equal(lowIntermediate.value, '2');
  assert.equal(lowIntermediate.label, 'IPI 2 分 · 低-中危');
  const highIntermediate = calc('ipi', { age: '70', ldh: true, ecog: '2', stage: false, extranodal: false });
  assert.equal(highIntermediate.value, '3');
  assert.equal(highIntermediate.tone, 'alert');
  const high = calc('ipi', { age: '70', ldh: true, ecog: '2', stage: true, extranodal: true });
  assert.equal(high.value, '5');
  assert.equal(high.label, 'IPI 5 分 · 高危');
  assert.ok(high.details.some((item) => item.label === '原始研究 5 年总生存率' && item.value === '26%'));
  assert.equal(calc('ipi', { age: '60', ldh: false, ecog: '1', stage: false, extranodal: false }).value, '0');
});

test("D'Amico：T 分期、PSA、Gleason 与低/中/高危", () => {
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '8', gleason: '6' }).value, '低危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '10', gleason: '6' }).value, '低危');
  assert.equal(calc('damico', { tstage: 't2b', psa: '8', gleason: '6' }).value, '中危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '8', gleason: '7' }).value, '中危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '15', gleason: '6' }).value, '中危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '20', gleason: '6' }).value, '中危');
  assert.equal(calc('damico', { tstage: 't2c', psa: '5', gleason: '6' }).value, '高危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '25', gleason: '6' }).value, '高危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '5', gleason: '8' }).value, '高危');
  assert.equal(calc('damico', { tstage: 't1_t2a', psa: '8', gleason: '6' }).tone, 'good');
});

test('MNA-SF：六项评分、BMI 转换与三级判读', () => {
  const normal = calc('mna-sf', { intake: '2', weightloss: '3', mobility: '2', stress: '2', neuro: '2', height: '170', weight: '65' });
  assert.equal(normal.value, '13');
  assert.equal(normal.label, '正常营养状态');
  assert.equal(normal.tone, 'good');
  const risk = calc('mna-sf', { intake: '1', weightloss: '2', mobility: '1', stress: '2', neuro: '2', height: '170', weight: '60' });
  assert.equal(risk.value, '9');
  assert.equal(risk.label, '有营养不良风险');
  assert.equal(risk.tone, 'watch');
  const malnourished = calc('mna-sf', { intake: '0', weightloss: '0', mobility: '0', stress: '0', neuro: '0', height: '170', weight: '50' });
  assert.equal(malnourished.value, '0');
  assert.equal(malnourished.label, '提示营养不良');
  assert.equal(malnourished.tone, 'alert');
  assert.ok(malnourished.details.some((item) => item.label === 'BMI' && item.value.includes('0/3 分')));
  const bmi23 = calc('mna-sf', { intake: '2', weightloss: '3', mobility: '2', stress: '2', neuro: '2', height: '170', weight: '67' });
  assert.equal(bmi23.value, '14', 'BMI 23.2 应获得满分 3 分');
});

test('FRAIL：五项衰弱筛查、分值与分型', () => {
  const robust = calc('frail', { fatigue: 'no', resistance: 'no', ambulation: 'no', illness: 'no', weightloss: 'no' });
  assert.equal(robust.value, '0');
  assert.equal(robust.label, '健壮');
  assert.equal(robust.tone, 'good');
  const prefrail = calc('frail', { fatigue: 'yes', resistance: 'no', ambulation: 'no', illness: 'no', weightloss: 'no' });
  assert.equal(prefrail.value, '1');
  assert.equal(prefrail.label, '衰弱前期');
  assert.equal(prefrail.tone, 'watch');
  const frail = calc('frail', { fatigue: 'yes', resistance: 'yes', ambulation: 'yes', illness: 'no', weightloss: 'no' });
  assert.equal(frail.value, '3');
  assert.equal(frail.label, '衰弱');
  assert.equal(frail.tone, 'alert');
  assert.equal(calc('frail', { fatigue: 'yes', resistance: 'yes', ambulation: 'yes', illness: 'yes', weightloss: 'yes' }).value, '5');
});
