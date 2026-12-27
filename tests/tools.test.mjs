import test from 'node:test';
import assert from 'node:assert/strict';
import { tools, getTool, toolCategories } from '../src/scripts/tools.js';

const calc = (id, values) => getTool(id).calculate(values);
const near = (actual, expected, tolerance = 0.06) => {
  const value = Number(String(actual).replace(/[^0-9.eE+-]/g, ''));
  assert.ok(Math.abs(value - expected) <= tolerance, `expected ${actual} ≈ ${expected} (±${tolerance})`);
};

test('工具目录结构完整且 ID 唯一', () => {
  assert.equal(tools.length, 15);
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
