/**
 * 青囊传承 · 肿瘤支持治疗相关的营养与衰弱筛查工具
 * MNA-SF 与 FRAIL 均为筛查工具，不能替代综合老年评估或营养不良诊断。
 */

const num = (value) => Number(value);
const fmt = (value, digits = 1) => Number(value).toFixed(digits);
const yesNo = [
  { label: '否', value: 'no' },
  { label: '是', value: 'yes' },
];

export const nutritionTools = [
  {
    id: 'mna-sf',
    name: '微型营养评估简表 · MNA-SF',
    shortName: 'MNA-SF',
    category: '营养与衰弱',
    icon: 'scale',
    accent: 'amber',
    summary: '用六个维度快速筛查老年人的营养状况，适用于社区、老年科与肿瘤支持治疗中的营养风险初筛。',
    keywords: ['营养不良', '营养筛查', 'MNA-SF', '老年', '肿瘤营养'],
    time: '约 2 分钟',
    evidence: 'Rubenstein LZ, et al. Screening for undernutrition in geriatric practice: developing the short-form mini-nutritional assessment (MNA-SF). J Gerontol A Biol Sci Med Sci. 2001;56(6):M366–M372. DOI: 10.1093/gerona/56.6.M366；Kaiser MJ, et al. Validation of the MNA-SF. J Nutr Health Aging. 2009;13(9):782–788. DOI: 10.1007/s12603-009-0214-7.',
    sources: [
      { label: 'DOI · MNA-SF 原始研究（2001）', url: 'https://doi.org/10.1093/gerona/56.6.M366' },
      { label: 'DOI · MNA-SF 验证研究（2009）', url: 'https://doi.org/10.1007/s12603-009-0214-7' },
    ],
    clinicalNote:
      'MNA-SF 由进食减少、体重下降、活动能力、急性疾病或应激、神经心理问题及 BMI 六个部分组成，总分 0–14 分：0–7 分提示营养不良，8–11 分提示有营养不良风险，12–14 分提示营养状况正常。本工具使用身高和体重计算 BMI；无法获得 BMI 时，临床可改用小腿围并结合原始量表判读。',
    fields: [
      {
        name: 'intake',
        label: '过去3个月因食欲减退、消化或咀嚼吞咽问题而进食减少',
        type: 'select',
        options: [
          { label: '严重减少（0分）', value: '0' },
          { label: '中度减少（1分）', value: '1' },
          { label: '没有减少（2分）', value: '2' },
        ],
      },
      {
        name: 'weightloss',
        label: '过去3个月体重下降情况',
        type: 'select',
        options: [
          { label: '体重下降超过3 kg（0分）', value: '0' },
          { label: '不知道（1分）', value: '1' },
          { label: '体重下降1–3 kg（2分）', value: '2' },
          { label: '没有体重下降（3分）', value: '3' },
        ],
      },
      {
        name: 'mobility',
        label: '活动能力',
        type: 'select',
        options: [
          { label: '卧床或坐轮椅（0分）', value: '0' },
          { label: '能下床或离开椅子，但不外出（1分）', value: '1' },
          { label: '能外出（2分）', value: '2' },
        ],
      },
      {
        name: 'stress',
        label: '过去3个月是否经历急性疾病或心理应激',
        type: 'select',
        options: [
          { label: '是（0分）', value: '0' },
          { label: '否（2分）', value: '2' },
        ],
      },
      {
        name: 'neuro',
        label: '神经心理问题',
        type: 'select',
        options: [
          { label: '严重痴呆或抑郁（0分）', value: '0' },
          { label: '轻度痴呆（1分）', value: '1' },
          { label: '没有心理问题（2分）', value: '2' },
        ],
      },
      { name: 'height', label: '身高', type: 'number', unit: 'cm', min: 120, max: 220, step: 0.1, placeholder: '例如 165' },
      { name: 'weight', label: '体重', type: 'number', unit: 'kg', min: 25, max: 250, step: 0.1, placeholder: '例如 60' },
    ],
    calculate(values) {
      const intake = num(values.intake);
      const weightloss = num(values.weightloss);
      const mobility = num(values.mobility);
      const stress = num(values.stress);
      const neuro = num(values.neuro);
      const bmi = num(values.weight) / Math.pow(num(values.height) / 100, 2);
      let bmiScore = 0;
      if (bmi >= 23) bmiScore = 3;
      else if (bmi >= 21) bmiScore = 2;
      else if (bmi >= 19) bmiScore = 1;
      const score = intake + weightloss + mobility + stress + neuro + bmiScore;
      let label = '正常营养状态';
      let tone = 'good';
      if (score <= 7) {
        label = '提示营养不良';
        tone = 'alert';
      } else if (score <= 11) {
        label = '有营养不良风险';
        tone = 'watch';
      }
      return {
        value: String(score),
        unit: '分',
        label,
        tone,
        interpretation: `MNA-SF 总分 ${score}/14，BMI ${fmt(bmi, 1)} kg/m²，提示“${label}”。`,
        details: [
          { label: '进食减少', value: `${intake}/2 分` },
          { label: '体重下降', value: `${weightloss}/3 分` },
          { label: '活动能力', value: `${mobility}/2 分` },
          { label: '急性疾病或应激', value: `${stress}/2 分` },
          { label: '神经心理问题', value: `${neuro}/2 分` },
          { label: 'BMI', value: `${fmt(bmi, 1)} kg/m²，对应 ${bmiScore}/3 分` },
        ],
        note:
          'MNA-SF 是营养筛查工具而非诊断依据。筛查异常者应进一步进行完整 MNA、膳食评估、体成分和实验室检查，并结合急性疾病、水肿、肿瘤治疗阶段等临床情境判断。',
      };
    },
  },
  {
    id: 'frail',
    name: 'FRAIL 衰弱量表',
    shortName: 'FRAIL',
    category: '营养与衰弱',
    icon: 'pulse',
    accent: 'violet',
    summary: '通过疲劳、阻力、步行、多病和体重下降五个问题识别衰弱或衰弱前期状态。',
    keywords: ['衰弱', 'FRAIL', '老年评估', '肌少症', '肿瘤'],
    time: '约 1 分钟',
    evidence: 'Morley JE, Malmstrom TK, Miller DK. A simple frailty questionnaire (FRAIL) predicts outcomes in middle aged African Americans. J Nutr Health Aging. 2012;16(7):601–608. DOI: 10.1007/s12603-012-0084-2.',
    sources: [{ label: 'DOI · FRAIL 量表原始研究', url: 'https://doi.org/10.1007/s12603-012-0084-2' }],
    clinicalNote:
      'FRAIL 量表包含五个问题：疲劳、阻力（上10级楼梯困难）、步行（独自走100米困难）、五种以上慢性病和过去一年体重下降超过5%。每项1分，总分0–5分：0分为健壮，1–2分为衰弱前期，3–5分为衰弱。',
    fields: [
      { name: 'fatigue', label: '过去4周是否大部分时间感到疲劳', type: 'select', options: yesNo },
      { name: 'resistance', label: '是否因健康原因上10级楼梯有困难', type: 'select', options: yesNo },
      { name: 'ambulation', label: '是否因健康原因独自走100米有困难', type: 'select', options: yesNo },
      { name: 'illness', label: '是否患有5种以上慢性疾病', type: 'select', options: yesNo },
      { name: 'weightloss', label: '过去一年是否体重下降超过5%', type: 'select', options: yesNo },
    ],
    calculate(values) {
      const items = [
        ['疲劳', values.fatigue],
        ['阻力', values.resistance],
        ['步行', values.ambulation],
        ['多病', values.illness],
        ['体重下降', values.weightloss],
      ];
      const score = items.reduce((sum, [, value]) => sum + (value === 'yes' ? 1 : 0), 0);
      let label = '健壮';
      let tone = 'good';
      if (score >= 3) {
        label = '衰弱';
        tone = 'alert';
      } else if (score >= 1) {
        label = '衰弱前期';
        tone = 'watch';
      }
      return {
        value: String(score),
        unit: '分',
        label,
        tone,
        interpretation: `FRAIL 总分 ${score}/5，提示“${label}”。`,
        details: items.map(([name, value]) => ({ label: name, value: value === 'yes' ? '是（1分）' : '否（0分）' })),
        note:
          '衰弱筛查结果可受年龄、肿瘤本身、抑郁、贫血、疼痛和药物影响；建议结合握力、步速、营养状态和综合老年评估（CGA）进行判断，并与临床医生讨论个体化运动、营养和多学科干预。',
      };
    },
  },
];
