import { oncologyGuidelines } from './oncology-guidelines.ts';
import { zhongliujieGuidelines } from './zhongliujie-guidelines.ts';
import { hunanGuidelines } from './hunan-guidelines.ts';

export type GuidelineRegion = '中国' | '国际';
export type GuidelineSpecialty =
  | '心血管'
  | '内分泌与代谢'
  | '肾脏'
  | '呼吸'
  | '神经'
  | '中西医结合'
  | '全科与预防'
  | '肿瘤'
  | '感染'
  | '风湿免疫'
  | '精神心理'
  | '妇产科'
  | '儿科'
  | '外科'
  | '麻醉与重症'
  | '皮肤'
  | '眼科'
  | '耳鼻喉'
  | '泌尿'
  | '骨科'
  | '血液'
  | '药学'
  | '消化';
export type GuidelineAccess = '期刊全文' | 'DOI 入口' | '官方全文' | '官方指南库' | '免费全文' | '中文全文';

export interface Guideline {
  id: string;
  title: string;
  issuer: string;
  region: GuidelineRegion;
  organization: string;
  year: string;
  specialty: GuidelineSpecialty;
  language: '中文' | '英文';
  access: GuidelineAccess;
  url: string;
  summary: string;
  keywords: string[];
  via?: '肿瘤界' | '湖南药事服务网';
  featured?: boolean;
}

/**
 * 原始指南目录含中文与英文条目；公开导出层在下方只保留中文（简体、繁体）目标资料。
 * 指南导航仅提供标题、发布机构、摘要性说明与官方/出版方入口。
 * 具体推荐意见、剂量与适用人群请以原文及最新更新为准。
 */
const allGuidelines: Guideline[] = [
  {
    id: 'china-hypertension-2024',
    title: '中国高血压防治指南（2024年修订版）',
    issuer: '中国高血压防治指南修订委员会',
    region: '中国',
    organization: '中华高血压杂志',
    year: '2024',
    specialty: '心血管',
    language: '中文',
    access: '期刊全文',
    url: 'http://zhgxyzz.xml-journal.net/article/doi/10.16439/j.issn.1673-7245.2024.07.002',
    summary: '面向中国成人高血压的筛查、诊断性评估、危险分层、生活方式干预与药物治疗综合指南，强调家庭血压与全程管理。',
    keywords: ['高血压', '血压测量', '心血管风险', '降压治疗'],
    featured: true,
  },
  {
    id: 'china-diabetes-2024',
    title: '中国糖尿病防治指南（2024版）',
    issuer: '中华医学会糖尿病学分会',
    region: '中国',
    organization: '中华糖尿病杂志',
    year: '2024',
    specialty: '内分泌与代谢',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.3760/cma.j.cn115791-20241203-00705',
    summary: '覆盖糖尿病流行病学、诊断分型、综合控制目标、生活方式与降糖药物治疗及并发症筛查，是中文糖尿病临床实践的重要参考。',
    keywords: ['糖尿病', '血糖管理', '降糖药', '并发症'],
    featured: true,
  },
  {
    id: 'china-lipid-2023',
    title: '中国血脂管理指南（2023年）',
    issuer: '中国血脂管理指南修订联合专家委员会',
    region: '中国',
    organization: '中华心血管病杂志',
    year: '2023',
    specialty: '心血管',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.3760/cma.j.cn112148-20230119-00038',
    summary: '系统阐述动脉粥样硬化性心血管疾病风险分层、血脂检测、生活方式与他汀等降脂治疗的适用原则及安全性监测。',
    keywords: ['血脂', 'LDL-C', '他汀', 'ASCVD'],
  },
  {
    id: 'china-heart-failure-2024',
    title: '中国心力衰竭诊断和治疗指南2024',
    issuer: '中华医学会心血管病学分会等',
    region: '中国',
    organization: '中华心血管病杂志',
    year: '2024',
    specialty: '心血管',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.3760/cma.j.cn112148-20231101-00405',
    summary: '更新心力衰竭分类、诊断流程、射血分数分型治疗、合并症管理与器械治疗建议，强调早期识别和规范随访。',
    keywords: ['心力衰竭', 'HFrEF', 'HFpEF', '利钠肽'],
  },
  {
    id: 'china-ais-2023',
    title: '中国急性缺血性卒中诊治指南2023',
    issuer: '中华医学会神经病学分会',
    region: '中国',
    organization: '中华神经科杂志',
    year: '2023',
    specialty: '神经',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.3760/cma.j.cn113694-20240410-00221',
    summary: '围绕急性缺血性卒中的院前转运、急诊评估、静脉溶栓、血管内治疗、抗栓与二级预防给出中国实践建议。',
    keywords: ['脑卒中', '静脉溶栓', '取栓', '二级预防'],
  },
  {
    id: 'china-stroke-integrative-2023',
    title: '脑卒中中西医结合防治指南（2023版）',
    issuer: '脑卒中中西医结合防治指南工作组',
    region: '中国',
    organization: '中国全科医学',
    year: '2025 发表（2023 版）',
    specialty: '中西医结合',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.12114/j.issn.1007-9572.2024.0485',
    summary: '基于循证方法制定的脑卒中中西医结合防治指南，覆盖卒中危险因素管理、急性期与恢复期中医药参与的整体诊疗思路。',
    keywords: ['脑卒中', '中西医结合', '中医药', '康复'],
    featured: true,
  },
  {
    id: 'china-cervical-spondylosis-integrative-2023',
    title: '颈椎病中西医结合诊疗专家共识',
    issuer: '世界中医药学会联合会骨质疏松专业委员会等',
    region: '中国',
    organization: '世界中医药',
    year: '2023',
    specialty: '中西医结合',
    language: '中文',
    access: 'DOI 入口',
    url: 'https://doi.org/10.3969/j.issn.1673-7202.2023.07.005',
    summary: '针对颈椎病分型、诊断评估、中医辨证、手法与针灸推拿等非药物疗法以及中西医结合管理的专家共识。',
    keywords: ['颈椎病', '中西医结合', '针灸', '推拿', '骨伤'],
  },
  {
    id: 'who-hypertension-2021',
    title: 'WHO Guideline for the Pharmacological Treatment of Hypertension in Adults',
    issuer: 'World Health Organization',
    region: '国际',
    organization: 'WHO',
    year: '2021',
    specialty: '心血管',
    language: '英文',
    access: '官方全文',
    url: 'https://www.who.int/publications/i/item/9789240033986',
    summary: '面向成人的高血压药物治疗全球指南，重点讨论起始治疗阈值、一线药物类别、联合治疗与随访策略，尤其关注中低收入地区可及性。',
    keywords: ['WHO', '高血压', '降压药', '联合治疗'],
  },
  {
    id: 'who-anc-2016',
    title: 'WHO Recommendations on Antenatal Care for a Positive Pregnancy Experience',
    issuer: 'World Health Organization',
    region: '国际',
    organization: 'WHO',
    year: '2016',
    specialty: '全科与预防',
    language: '英文',
    access: '官方全文',
    url: 'https://www.who.int/publications/i/item/9789241549912',
    summary: '以积极妊娠体验为目标的产前保健建议，涵盖产前接触次数、营养补充、母体感染筛查、胎儿监测及常见妊娠症状管理。',
    keywords: ['产前保健', '孕产妇', '孕期营养', '母婴健康'],
  },
  {
    id: 'who-physical-activity-2020',
    title: 'WHO Guidelines on Physical Activity and Sedentary Behaviour',
    issuer: 'World Health Organization',
    region: '国际',
    organization: 'WHO',
    year: '2020',
    specialty: '全科与预防',
    language: '英文',
    access: '官方全文',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    summary: '针对儿童青少年、成人、孕妇及慢性病患者的身体活动与久坐行为建议，为慢病一级预防和健康促进提供公共卫生依据。',
    keywords: ['身体活动', '运动处方', '久坐', '生活方式'],
  },
  {
    id: 'who-malaria',
    title: 'WHO Guidelines for Malaria',
    issuer: 'WHO Global Malaria Programme',
    region: '国际',
    organization: 'WHO',
    year: '持续更新',
    specialty: '全科与预防',
    language: '英文',
    access: '官方指南库',
    url: 'https://www.who.int/teams/global-malaria-programme/guidelines-for-malaria',
    summary: '世卫组织疟疾防控综合指南，涵盖预防、诊断检测、按虫种和地区的治疗方案、重症疟疾管理与媒介控制，随证据定期更新。',
    keywords: ['疟疾', '青蒿素', '传染病', '公共卫生'],
  },
  {
    id: 'nice-ng136',
    title: 'Hypertension in Adults: Diagnosis and Management（NG136）',
    issuer: 'National Institute for Health and Care Excellence',
    region: '国际',
    organization: 'NICE',
    year: '持续更新',
    specialty: '心血管',
    language: '英文',
    access: '免费全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK547161/',
    summary: '英国 NICE 成人高血压诊疗指南，重点介绍诊室与家庭血压测量、原发性与继发性高血压鉴别及阶梯式药物选择。原 NICE 官网对本地区返回 403，本条目改链美国国家医学图书馆 NCBI Bookshelf 收录的指南全文。',
    keywords: ['NICE', '高血压', 'ABPM', '基层医疗'],
  },
  {
    id: 'nice-ng28',
    title: 'Type 2 Diabetes in Adults: Management（NG28）',
    issuer: 'National Institute for Health and Care Excellence',
    region: '国际',
    organization: 'NICE',
    year: '持续更新',
    specialty: '内分泌与代谢',
    language: '英文',
    access: '免费全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK553497/',
    summary: '英国 NICE 成人 2 型糖尿病管理指南，涵盖个体化 HbA1c 目标、降糖药物选择、低血糖风险、体重管理与并发症监测。原 NICE 官网对本地区返回 403，本条目改链美国国家医学图书馆 NCBI Bookshelf 收录的指南全文。',
    keywords: ['NICE', '2型糖尿病', 'HbA1c', '降糖药'],
  },
  {
    id: 'nice-ng238',
    title: 'Cardiovascular Disease: Risk Assessment and Reduction, Including Lipid Modification（NG238）',
    issuer: 'National Institute for Health and Care Excellence',
    region: '国际',
    organization: 'NICE',
    year: '2023',
    specialty: '心血管',
    language: '英文',
    access: '免费全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK602380/',
    summary: 'NICE 心血管疾病风险评估与降低指南，包括 QRISK 风险评估、血脂检测、他汀治疗决策及家族性高胆固醇血症识别。原 NICE 官网对本地区返回 403，本条目改链美国国家医学图书馆 NCBI Bookshelf 收录的指南全文。',
    keywords: ['NICE', '心血管风险', '他汀', '血脂'],
  },
  {
    id: 'nice-ng106',
    title: 'Chronic Heart Failure in Adults: Diagnosis and Management（NG106）',
    issuer: 'National Institute for Health and Care Excellence',
    region: '国际',
    organization: 'NICE',
    year: '持续更新',
    specialty: '心血管',
    language: '英文',
    access: '免费全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK536075/',
    summary: '成人慢性心力衰竭的诊断路径、利钠肽检测、超声心动图、药物治疗、多学科随访与晚期心衰支持治疗。原 NICE 官网对本地区返回 403，本条目改链美国国家医学图书馆 NCBI Bookshelf 收录的指南全文。',
    keywords: ['NICE', '慢性心衰', '利钠肽', '多学科管理'],
  },
  {
    id: 'kdigo-ckd-2024',
    title: 'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD',
    issuer: 'Kidney Disease: Improving Global Outcomes',
    region: '国际',
    organization: 'KDIGO',
    year: '2024',
    specialty: '肾脏',
    language: '英文',
    access: '官方全文',
    url: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/',
    summary: '慢性肾脏病评估和管理国际指南，强调 eGFR 与白蛋白尿共同分期、肾脏保护治疗、药物剂量调整和并发症管理。',
    keywords: ['KDIGO', 'CKD', 'eGFR', '白蛋白尿'],
    featured: true,
  },
  {
    id: 'kdigo-aki-2012',
    title: 'KDIGO Clinical Practice Guideline for Acute Kidney Injury',
    issuer: 'Kidney Disease: Improving Global Outcomes',
    region: '国际',
    organization: 'KDIGO',
    year: '2012',
    specialty: '肾脏',
    language: '英文',
    access: '官方全文',
    url: 'https://kdigo.org/guidelines/acute-kidney-injury/',
    summary: '急性肾损伤的定义、分期、预防与治疗指南。该版为经典框架，使用时请结合本机构流程及后续更新证据。',
    keywords: ['KDIGO', 'AKI', '血肌酐', '尿量'],
  },
  {
    id: 'ada-standards',
    title: 'Standards of Care in Diabetes',
    issuer: 'American Diabetes Association',
    region: '国际',
    organization: 'ADA',
    year: '年度更新',
    specialty: '内分泌与代谢',
    language: '英文',
    access: '官方指南库',
    url: 'https://professional.diabetes.org/standards-of-care',
    summary: 'ADA 每年发布的糖尿病诊疗标准，覆盖分类诊断、血糖监测技术、生活方式、药物治疗、并发症与特殊人群管理，证据分级清晰。',
    keywords: ['ADA', '糖尿病', '持续葡萄糖监测', '年度更新'],
    featured: true,
  },
  {
    id: 'gina-asthma',
    title: 'Global Strategy for Asthma Management and Prevention',
    issuer: 'Global Initiative for Asthma',
    region: '国际',
    organization: 'GINA',
    year: '年度更新',
    specialty: '呼吸',
    language: '英文',
    access: '官方指南库',
    url: 'https://ginasthma.org/',
    summary: '全球哮喘防治创议年度报告，围绕哮喘诊断、症状控制评估、含 ICS 的抗炎治疗策略、急性发作处理与生命周期管理。',
    keywords: ['GINA', '哮喘', 'ICS', '吸入治疗'],
  },
  {
    id: 'gold-copd',
    title: 'Global Strategy for Prevention, Diagnosis and Management of COPD',
    issuer: 'Global Initiative for Chronic Obstructive Lung Disease',
    region: '国际',
    organization: 'GOLD',
    year: '年度更新',
    specialty: '呼吸',
    language: '英文',
    access: '官方指南库',
    url: 'https://goldcopd.org/',
    summary: 'GOLD 慢性阻塞性肺疾病年度报告，涵盖肺功能评估、症状与急性加重分组、吸入支气管扩张剂及联合治疗和肺康复。',
    keywords: ['GOLD', 'COPD', '慢阻肺', '肺功能'],
  },
  {
    id: 'esc-guidelines',
    title: 'ESC Clinical Practice Guidelines',
    issuer: 'European Society of Cardiology',
    region: '国际',
    organization: 'ESC',
    year: '持续更新',
    specialty: '心血管',
    language: '英文',
    access: '官方指南库',
    url: 'https://www.escardio.org/Guidelines',
    summary: '欧洲心脏病学会各心血管亚专科临床实践指南总入口，可按疾病浏览最新版指南、更新与科学声明。',
    keywords: ['ESC', '心脏病学', '心血管', '指南库'],
  },
  {
    id: 'acc-guidelines',
    title: 'ACC/AHA Clinical Practice Guidelines',
    issuer: 'American College of Cardiology / American Heart Association',
    region: '国际',
    organization: 'ACC · AHA',
    year: '持续更新',
    specialty: '心血管',
    language: '英文',
    access: '官方指南库',
    url: 'https://www.acc.org/Guidelines',
    summary: '美国心脏病学会与美国心脏协会指南资源库，覆盖冠心病、心衰、瓣膜病、心律失常和心血管预防等领域。',
    keywords: ['ACC', 'AHA', '心血管', '指南库'],
  },
  {
    id: 'uspstf',
    title: 'USPSTF Clinical Preventive Service Recommendations',
    issuer: 'U.S. Preventive Services Task Force',
    region: '国际',
    organization: 'USPSTF',
    year: '持续更新',
    specialty: '全科与预防',
    language: '英文',
    access: '官方指南库',
    url: 'https://www.uspreventiveservicestaskforce.org/uspstf/topic_search_results?topic_status=P',
    summary: '美国预防服务工作组发布的癌症筛查、慢病筛查、行为咨询与预防用药建议，按证据等级标注推荐强度。',
    keywords: ['USPSTF', '疾病筛查', '预防医学', '证据分级'],
  },
  ...oncologyGuidelines,
  ...zhongliujieGuidelines,
  ...hunanGuidelines,
];

/** 仅导出中文指南；英文原文、英文解读与国际英文版不进入公开目录、搜索和统计。 */
export const guidelines: Guideline[] = allGuidelines.filter((guideline) => guideline.language === '中文');

export const guidelineRegions: GuidelineRegion[] = ['中国', '国际'];
export const guidelineSpecialties: GuidelineSpecialty[] = [
  '心血管',
  '内分泌与代谢',
  '肾脏',
  '呼吸',
  '神经',
  '中西医结合',
  '全科与预防',
  '肿瘤',
  '感染',
  '风湿免疫',
  '精神心理',
  '妇产科',
  '儿科',
  '外科',
  '麻醉与重症',
  '皮肤',
  '眼科',
  '耳鼻喉',
  '泌尿',
  '骨科',
  '血液',
  '药学',
  '消化',
];
