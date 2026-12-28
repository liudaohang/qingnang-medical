import { shugeBooks } from './shuge-books.ts';
import { zysjBooks } from './zysj-books.ts';
import { wasedaBooks } from './waseda-books.ts';
import { sbbBooks } from './sbb-books.ts';
import { locExtraBooks } from './loc-extra-books.ts';
import { bayerischeBooks } from './bayerische-books.ts';
import { melbourneBooks } from './melbourne-books.ts';
import { ubcBooks } from './ubc-books.ts';
import { shugeStorageBooks } from './shuge-storage-books.ts';
import { koreaNlkBooks } from './korea-nlk-books.ts';
import { keioFujikawaBooks } from './keio-fujikawa-books.ts';
import { locVolumeSets } from './loc-volumes.ts';

export type BookCategory =
  | '基础医学'
  | '临床与护理'
  | '药理与用药'
  | '中医经典'
  | '临证各科'
  | '本草与食疗'
  | '医史与人文'
  | '综合参考';
export type BookShelf = '书格影印' | '海外馆藏';

export interface Book {
  id: string;
  title: string;
  englishTitle?: string;
  author: string;
  year: string;
  language: '中文' | '英文' | '中英对照' | '文言文' | '日文/汉文' | '德文';
  category: BookCategory;
  license: string;
  licenseType: 'open' | 'free-read' | 'public-domain' | 'research-access';
  format: string;
  url: string;
  summary: string;
  highlights: string[];
  audience: string;
  palette: 'jade' | 'amber' | 'sky' | 'violet' | 'coral' | 'paper' | 'plum';
  featured?: boolean;
  /** 中医古籍的整理方式 / 馆藏来源；现代教材不填。 */
  shelf?: BookShelf;
  sourceLabel?: string;
  /**
   * 原藏机构（可多值）。书格页面常同时介绍多家图书馆的藏本，按页面标注逐馆记录；
   * 直接链接原馆的条目未单独填写时，由 bookHoldings() 回退到 sourceLabel。
   */
  holdings?: string[];
  coverMark?: string;
  /** 封面上的短标题，避免长版本名在窄卡片上出现孤字换行 */
  coverTitle?: string;
  /** 由馆藏主题、题名与分类提取的检索关联词（不直接显示在卡片上） */
  keywords?: string[];
  /** 多卷册馆藏的站内卷册总览；提供时卡片优先打开该页，而不只链接首个文件。 */
  volumesUrl?: string;
  volumeCount?: number;
  volumePdfCount?: number;
  volumePageCount?: number;
}

/**
 * 仅索引开放教材、免费在线参考书，以及可下载的公版古籍影印本。
 * 不托管未经授权的现代教材全文或 PDF，也不把纯文本网页混入古籍影印目录。
 */
const foundationalBooks: Book[] = [
  {
    id: 'openstax-anatomy-physiology-2e',
    title: '解剖学与生理学（第 2 版）',
    englishTitle: 'Anatomy and Physiology 2e',
    author: 'OpenStax · J. Gordon Betts 等',
    year: '2022',
    language: '英文',
    category: '基础医学',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · PDF 下载',
    url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
    summary: '由莱斯大学 OpenStax 组织编写的大学水平解剖与生理学教材，从细胞、组织到各器官系统层层展开，图文丰富，适合打牢医学英语与基础医学框架。',
    highlights: ['系统覆盖人体解剖与生理', '大量示意图、复习题与关键术语', '官方提供免费在线阅读及 PDF'],
    audience: '医学生、护理学生、中西医结合基础学习者',
    palette: 'jade',
    featured: true,
  },
  {
    id: 'openstax-microbiology',
    title: '微生物学',
    englishTitle: 'Microbiology',
    author: 'OpenStax · Nina Parker 等',
    year: '2016（持续修订）',
    language: '英文',
    category: '基础医学',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · PDF 下载',
    url: 'https://openstax.org/details/books/microbiology',
    summary: '面向本科医学与生命科学方向的微生物学教材，涵盖细菌、病毒、真菌、免疫基础及感染性疾病，适合作为感染病学和抗微生物治疗的前置阅读。',
    highlights: ['微生物结构、代谢与遗传', '宿主免疫与病原体致病机制', '临床感染案例与章节复习'],
    audience: '医学生、检验与公共卫生学习者',
    palette: 'violet',
  },
  {
    id: 'openstax-biology-2e',
    title: '生物学（第 2 版）',
    englishTitle: 'Biology 2e',
    author: 'OpenStax · Mary Ann Clark 等',
    year: '2018',
    language: '英文',
    category: '基础医学',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · PDF 下载',
    url: 'https://openstax.org/details/books/biology-2e',
    summary: '从细胞生物学、遗传学到进化生态的现代生物学基础教材，适合跨专业进入医学领域时补齐分子与细胞层面的先修知识。',
    highlights: ['细胞、遗传、分子生物学基础', '概念图与科学图示丰富', '适合作为医学预科或复习教材'],
    audience: '医学预科、跨专业学习者',
    palette: 'sky',
  },
  {
    id: 'openstax-nutrition',
    title: '营养学',
    englishTitle: 'Nutrition',
    author: 'OpenStax · Alice Callahan 等',
    year: '2020',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · PDF 下载',
    url: 'https://openstax.org/details/books/nutrition',
    summary: '以循证视角介绍宏量与微量营养素、能量代谢、生命周期营养和公共营养。对中西医结合中的食疗、膳食指导和慢病管理具有参考价值。',
    highlights: ['营养素分类与代谢基础', '不同生命阶段的营养需求', '循证营养信息与健康决策'],
    audience: '临床营养、护理、慢病管理学习者',
    palette: 'amber',
  },
  {
    id: 'openstax-psychology-2e',
    title: '心理学（第 2 版）',
    englishTitle: 'Psychology 2e',
    author: 'OpenStax · Rose M. Spielman 等',
    year: '2020',
    language: '英文',
    category: '综合参考',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · PDF 下载',
    url: 'https://openstax.org/details/books/psychology-2e',
    summary: '覆盖心理学主要分支与研究方法的基础教材，有助于理解医患沟通、行为医学、心身医学与心理健康评估中的心理学概念。',
    highlights: ['感知、学习、记忆与情绪', '心理障碍与治疗概览', '研究方法与批判性思维'],
    audience: '行为医学、心理护理与全科学习者',
    palette: 'coral',
  },
  {
    id: 'openrn-nursing-fundamentals',
    title: '护理学基础',
    englishTitle: 'Nursing Fundamentals',
    author: 'Open RN · Chippewa Valley Technical College',
    year: '2021',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingfundamentals/',
    summary: '开放资源护理（Open RN）项目教材，以临床情景和护理流程为主线，涵盖评估、安全、用药、感染控制、伤口护理及照护沟通。',
    highlights: ['以患者为中心的临床护理流程', '临床判断测量与情景案例', '适合护理英语与基础操作复习'],
    audience: '护理学生、新入职临床人员',
    palette: 'jade',
    featured: true,
  },
  {
    id: 'openrn-pharmacology',
    title: '护理药理学',
    englishTitle: 'Nursing Pharmacology',
    author: 'Open RN · Chippewa Valley Technical College',
    year: '2021',
    language: '英文',
    category: '药理与用药',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/pharmacology/',
    summary: '围绕主要药物类别、作用机制、适应证、不良反应与护理监测展开，强调安全用药与患者教育，可作为临床药理入门与用药监护参考。',
    highlights: ['按系统与药物类别组织', '强调不良反应与监测要点', '融入临床计算与安全给药原则'],
    audience: '护理、药学与临床医学学习者',
    palette: 'coral',
  },
  {
    id: 'openrn-nursing-skills-2e',
    title: '护理技能（第2版）',
    englishTitle: 'Nursing Skills 2e',
    author: 'Open RN · Kimberly Ernstmeyer / Elizabeth Christman',
    year: '2023',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingskills/',
    summary: 'Open RN 护理技能教材第二版，以临床情景、操作步骤和循证依据讲解基础护理技能，涵盖感染预防、生命体征、给药、伤口护理、导尿与标本采集等。',
    highlights: ['按操作流程配临床情景', '强调安全核对与感染预防', '适合护理实验课和临床带教前预习'],
    audience: '护理学生、新入职护士与临床带教',
    palette: 'jade',
  },
  {
    id: 'openrn-mental-health-community-2e',
    title: '精神心理健康与社区护理（第2版）',
    englishTitle: 'Nursing Mental Health and Community Concepts 2e',
    author: 'Open RN · Kimberly Ernstmeyer / Elizabeth Christman',
    year: '2025',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingmhcc/',
    summary: '面向注册前护理学生的精神心理健康与社区护理教材，讨论治疗性沟通、常见精神心理障碍、危机干预、物质使用、社区资源与人文照护。',
    highlights: ['治疗性沟通与心理健康评估', '社区护理和公共卫生视角', '融入自我照护与临床案例'],
    audience: '护理学生、精神科与社区护理学习者',
    palette: 'violet',
  },
  {
    id: 'openrn-advanced-skills',
    title: '高级护理技能',
    englishTitle: 'Nursing Advanced Skills',
    author: 'Open RN · Kimberly Ernstmeyer / Elizabeth Christman',
    year: '2023',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingadvancedskills/',
    summary: '在基础护理技能之上讲解高级临床操作，包括静脉输液、血液制品、中心静脉与胸腔引流、基础心电图判读、鼻胃管与肠内喂养等，强调安全流程与并发症观察。',
    highlights: ['高级护理操作与并发症识别', '包含心电图基础判读', '适合新护士进阶与技能复核'],
    audience: '护理学生、新入职护士与临床技能带教',
    palette: 'sky',
  },
  {
    id: 'openrn-management-professional-concepts-2e',
    title: '护理管理与专业概念（第2版）',
    englishTitle: 'Nursing Management and Professional Concepts 2e',
    author: 'Open RN · Kimberly Ernstmeyer / Elizabeth Christman',
    year: '2024',
    language: '英文',
    category: '综合参考',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingmpc/',
    summary: '围绕护理领导力、优先排序、沟通协作、质量与安全、法伦理、执照与职业发展展开，帮助准护士理解从学生向专业实践者转变所需的组织与决策能力。',
    highlights: ['临床优先排序与团队协作', '质量、安全与法伦理议题', '关注护理职业发展与执业准备'],
    audience: '护理学生、新入职护士与护理管理者',
    palette: 'amber',
  },
  {
    id: 'openrn-health-promotion',
    title: '护理健康促进',
    englishTitle: 'Nursing Health Promotion',
    author: 'Open RN · Kimberly Ernstmeyer / Elizabeth Christman',
    year: '2025',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/healthpromo/',
    summary: '从全生命周期、健康社会决定因素、健康行为、筛查与预防等角度，讨论护理人员在个体、家庭和社区健康促进中的角色。',
    highlights: ['全生命周期健康促进', '健康社会决定因素与健康公平', '筛查、预防与患者教育'],
    audience: '护理、预防医学与健康管理学习者',
    palette: 'jade',
  },
  {
    id: 'openrn-medical-terminology-2e',
    title: '医学术语（第2版）',
    englishTitle: 'Medical Terminology 2e',
    author: 'Open RN · Chippewa Valley Technical College',
    year: '2024',
    language: '英文',
    category: '基础医学',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/medterm/',
    summary: '系统讲解医学术语的字根、前缀、后缀与构词规则，并按人体系统和临床情境练习读法、释义与病历应用，适合医学英语入门。',
    highlights: ['字根、前缀与后缀的系统训练', '结合解剖、病理与临床场景', '帮助阅读英文病历和教材'],
    audience: '医学生、护理学生与医学英语学习者',
    palette: 'coral',
  },
  {
    id: 'openrn-nursing-dosage-calculations',
    title: '护理药物剂量计算',
    englishTitle: 'Nursing Dosage Calculations',
    author: 'Open RN · Chippewa Valley Technical College',
    year: '2024',
    language: '英文',
    category: '药理与用药',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/nursingdosagecalculations/',
    summary: '以临床给药情景训练剂量计算、单位换算、口服与注射给药、静脉输液和儿科计算，强调估算、复核与安全给药。',
    highlights: ['剂量计算与单位换算练习', '口服、注射、静脉和儿科情境', '配合临床安全核对流程'],
    audience: '护理学生、新入职护士与临床带教',
    palette: 'violet',
  },
  {
    id: 'openrn-respiratory-therapy',
    title: '呼吸治疗',
    englishTitle: 'Respiratory Therapy: An Open Workbook for the Entry-to-Practice Student',
    author: 'Open RN · WisTech Open · Kirsten Holbrook',
    year: '2025',
    language: '英文',
    category: '临床与护理',
    license: 'CC BY 4.0',
    licenseType: 'open',
    format: '在线网页 · 开放教材',
    url: 'https://wtcs.pressbooks.pub/respiratorysurvey/',
    summary: '面向呼吸治疗入门学生的开放教材和工作簿，覆盖呼吸解剖生理、评估与诊断技术、治疗干预、患者照护和临床案例练习。',
    highlights: ['呼吸治疗基础与临床技术', '结合病例、练习题和互动活动', '适合作为呼吸治疗入门课程'],
    audience: '呼吸治疗学生、护理与重症医学学习者',
    palette: 'sky',
  },
  {
    id: 'ncbi-statpearls',
    title: 'StatPearls 临床知识库',
    englishTitle: 'StatPearls',
    author: 'StatPearls Publishing · NCBI Bookshelf',
    year: '持续更新',
    language: '英文',
    category: '综合参考',
    license: '免费在线阅读（版权归原作者/出版方）',
    licenseType: 'free-read',
    format: 'NCBI Bookshelf 在线章节',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK430685/',
    summary: '覆盖基础医学、各临床专科、影像、检验和临床技能的庞大章节库。每个主题通常包含定义、病因、评估、治疗与护理要点，适合快速查阅。',
    highlights: ['数千个持续更新的临床主题', '结构化呈现病因、评估与处理', '适合查房前快速复习与考试备考'],
    audience: '临床医师、医学生、护理与药师',
    palette: 'sky',
    featured: true,
  },
  {
    id: 'ncbi-medical-microbiology',
    title: '医学微生物学（第 4 版）',
    englishTitle: 'Medical Microbiology, 4th edition',
    author: 'Samuel Baron 主编 · University of Texas Medical Branch',
    year: '1996（经典版）',
    language: '英文',
    category: '基础医学',
    license: '免费在线阅读（版权归原作者/出版方）',
    licenseType: 'free-read',
    format: 'NCBI Bookshelf 在线全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK7627/',
    summary: '经典医学微生物学教材，系统介绍细菌、病毒、真菌和寄生虫的生物学、致病机制、免疫应答以及实验室诊断原则。',
    highlights: ['病原体生物学与致病机制', '宿主免疫与感染诊断', '适合建立感染病学系统框架'],
    audience: '医学生、检验与感染病学学习者',
    palette: 'plum',
  },
  {
    id: 'ncbi-clinical-methods',
    title: '临床方法：病史、体格检查与实验室检查',
    englishTitle: 'Clinical Methods: The History, Physical, and Laboratory Examinations, 3rd edition',
    author: 'H. Kenneth Walker 等主编',
    year: '1990（经典版）',
    language: '英文',
    category: '临床与护理',
    license: '免费在线阅读（版权归原作者/出版方）',
    licenseType: 'free-read',
    format: 'NCBI Bookshelf 在线全文',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK201/',
    summary: '经典临床诊断学参考书，从问诊、各系统查体到实验室检查逐项解释其解剖生理基础与临床意义，是训练临床思维的案头参考。',
    highlights: ['按症状与系统讲解诊断方法', '将体征与病理生理相联系', '强调病史采集与查体基本功'],
    audience: '医学生、规培医师、全科医师',
    palette: 'amber',
  },
  // ── 书格（Shuge.org）高清影印善本 ────────────────────────────────────────
  {
    id: 'shuge-ben-cao-gang-mu',
    title: '本草纲目（金陵初刻本影印）',
    author: '明·李时珍 撰',
    year: '1596（明万历二十四年）',
    language: '文言文',
    category: '本草与食疗',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://old.shuge.org/ebook/ben-cao-gang-mu/',
    summary:
      '明代李时珍所撰本草学集大成之作，全书五十二卷、附图两卷，收载药物 1892 种、药图千余幅。书格介绍的是明万历二十四年金陵胡承龙初刻本（美国国会图书馆藏本），存世极少，金陵版于 2011 年入选《世界记忆名录》。',
    highlights: ['明万历二十四年金陵胡承龙初刻本', '五十二卷、附图两卷，体系宏大', '书格提供版本介绍与高清影印入口'],
    audience: '中药学、中医文献学、本草版本研究者',
    palette: 'amber',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['美国国会图书馆'],
    coverMark: '善本',
    coverTitle: '本草纲目·金陵本',
  },
  {
    id: 'shuge-huangdi-neijing-suwen',
    title: '重广补注黄帝内经素问',
    author: '唐·王冰 注；明·顾从德 校刻',
    year: '1550（明嘉靖二十九年）',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://old.shuge.org/ebook/huang-di-nei-jing-su-wen/',
    summary:
      '《素问》为中医理论奠基经典。书格介绍明嘉靖二十九年顾从德覆宋刊本，唐代王冰次注，共二十四卷、八十一篇。书格页面收录哈佛大学图书馆藏本，并增补台北国家图书馆藏杨守敬手书题记本；两种藏本均保留藏印与版本信息，可对读版刻差异。',
    highlights: ['明嘉靖二十九年顾从德覆宋刊本', '王冰注二十四卷、八十一篇', '含杨守敬题记与藏书印信息'],
    audience: '中医基础理论、内经学与古籍版本学习者',
    palette: 'jade',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['哈佛大学图书馆', '台北国家图书馆'],
    coverMark: '善本',
    coverTitle: '重广补注黄帝内经素问',
  },
  {
    id: 'shuge-xin-kan-ling-shu',
    title: '新刊黄帝内经灵枢',
    author: '南宋·史崧 校定；明代仿宋刊本',
    year: '明代仿宋刊本',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://old.shuge.org/ebook/xin-kan-huang-di-nei-jing-ling-shu/',
    summary:
      '《灵枢》与《素问》合为《黄帝内经》，尤详于经络、腧穴与针刺理论。书格收录《新刊黄帝内经灵枢》二十四卷、八十一篇，每卷末附释音，内含两种明代仿宋刊本，其中一种后有日本丹波元坚跋。',
    highlights: ['二十四卷、八十一篇完整影印', '每卷附释音，保留版刻原貌', '含两种明代仿宋刊本与丹波元坚跋'],
    audience: '针灸推拿、经络理论与《内经》研究者',
    palette: 'sky',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['日本内阁文库'],
    coverMark: '善本',
    coverTitle: '新刊黄帝内经灵枢',
  },
  {
    id: 'shuge-he-jia-shi-shang-han-lun',
    title: '和家氏伤寒论（康平本系统钞本）',
    author: '东汉·张仲景 原著；日本·和气朝臣嗣成 钞',
    year: '1854 年再钞本',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://old.shuge.org/ebook/he-jia-shi-shang-han-lun/',
    summary:
      '《伤寒论》为辨证论治奠基之作。书格介绍的是流传于日本的康平本系统：相传丹波雅忠康平三年（1060）抄录，和气朝臣嗣成贞和二年（1346）再抄，此本为 1854 年再钞本，原件藏德国柏林国家图书馆。可与通行宋本对读，观察文本流传差异。',
    highlights: ['康平本系统的日本古钞本', '1854 年再钞本高清影印', '研究《伤寒论》版本流变的重要资料'],
    audience: '伤寒学、经方文献与中日医学交流史研究者',
    palette: 'coral',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['柏林国立图书馆'],
    coverMark: '善本',
    coverTitle: '和家氏伤寒论',
  },
  {
    id: 'shuge-mai-jing',
    title: '脉经（明翻刻宋何大任本）',
    author: '西晋·王叔和 撰',
    year: '明代翻刻本',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://www.shuge.org/view/mai_jing/',
    summary:
      '《脉经》为西晋王叔和所撰、现存最早的脉学专著，共十卷九十八篇，系统整理二十四脉，并选录《内经》《难经》《伤寒论》《金匮要略》及扁鹊、华佗等脉学论述，联系脏腑、经络、病证、治则与预后。书格收录明代翻刻宋嘉定时期何大任本，属现存重要版本系统。',
    highlights: ['现存最早的脉学专著', '十卷九十八篇、二十四脉体系', '明代翻刻宋嘉定何大任本'],
    audience: '中医诊断学、脉学与经典文献学习者',
    palette: 'violet',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['日本内阁文库'],
    coverMark: '善本',
    coverTitle: '脉经·明翻宋本',
  },
  {
    id: 'shuge-bei-ji-qian-jin-yao-fang',
    title: '备急千金要方（清影宋刻本）',
    author: '唐·孙思邈 著；宋·林亿等 校正',
    year: '清光绪四年（1878）黄学熙刊本',
    language: '文言文',
    category: '临证各科',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://old.shuge.org/ebook/bei-ji-qian-jin-yao-fang/',
    summary:
      '唐代孙思邈著、宋代林亿等校正的《备急千金要方》，三十卷、二百三十二门，收方约五千三百首，理法方药兼备，被誉为中国最早的临床医学百科全书之一，卷首论大医习业与精诚之道。书格此本为清光绪四年长洲黄学熙刊江户医学据北宋本影刻本，影印底本藏香港中文大学图书馆。',
    highlights: ['三十卷、二百三十二门、约五千三百方', '卷首载大医精诚等医德名篇', '清光绪四年影宋刻本，版刻精善'],
    audience: '中医临床、方剂学、医德教育与医学史学习者',
    palette: 'plum',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['香港中文大学图书馆'],
    coverMark: '善本',
    coverTitle: '备急千金要方·影宋本',
  },
  {
    id: 'shuge-yu-zuan-yi-zong-jin-jian',
    title: '御纂医宗金鉴（清武英殿刻本）',
    author: '清·吴谦等 奉敕编纂',
    year: '1742（清乾隆七年）',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 书格影印',
    licenseType: 'public-domain',
    format: '高清影印本 · 书格页面提供下载入口',
    url: 'https://www.shuge.org/view/yu_zuan_yi_zong_jin_jian/',
    summary:
      '清乾隆帝敕命吴谦等宫廷医家编纂的官修医学丛书，全书九十卷，收医书十五种。既订正《伤寒论》《金匮要略》，又系统论述辨证、诊断、经络、脉法、针灸与运气学说。书格收录清乾隆七年武英殿刻本，版刻精整、插图丰富。',
    highlights: ['清乾隆七年武英殿官刻本', '九十卷、汇集十五种医书', '含伤寒金匮考订、脉学、针灸与歌诀'],
    audience: '中医临床、经典与清代官刻医籍研究者',
    palette: 'amber',
    shelf: '书格影印',
    sourceLabel: '书格 Shuge',
    holdings: ['哈佛大学图书馆'],
    coverMark: '官刻',
    coverTitle: '御纂医宗金鉴·武英殿本',
  },
  // ── 海外图书馆数字馆藏 ──────────────────────────────────────────────────
  {
    id: 'loc-bencao-gangmu-1784',
    title: '本草纲目（清乾隆四十九年刻本）',
    author: '明·李时珍 撰',
    year: '1784（清乾隆四十九年）',
    language: '文言文',
    category: '本草与食疗',
    license: '公版古籍 · 美国国会图书馆',
    licenseType: 'public-domain',
    format: '数字馆藏 · 原馆直链高清影像下载（第 1 卷首叶）',
    url: 'https://tile.loc.gov/image-services/iiif/service:asian:lcnclscd:2012402613:1A001:00001a/full/full/0/default.jpg',
    summary:
      '美国国会图书馆中文善本馆藏。馆藏记录为清乾隆四十九年书业堂刻本，五十二卷，并附《濒湖脉学》《奇经八脉考》各一卷，是《本草纲目》清代通行系统中的重要版本。该馆已将全书数字化，共70个数字分卷；本条目按钮直达原馆公开的第1卷首叶高清影像，可直接查看或保存。',
    highlights: ['美国国会图书馆 Chinese Rare Book Collection', '清乾隆四十九年书业堂刻本', '附《濒湖脉学》《奇经八脉考》'],
    audience: '本草文献、版本校勘与中医学术史研究者',
    palette: 'jade',
    shelf: '海外馆藏',
    sourceLabel: '美国国会图书馆',
    coverMark: '馆藏',
    coverTitle: '本草纲目·书业堂本',
  },
  {
    id: 'loc-bencao-huiyan-1645',
    title: '本草汇言（清顺治二年刻本）',
    author: '明·倪朱谟 选集；沈琯 校',
    year: '1645（清顺治二年）',
    language: '文言文',
    category: '本草与食疗',
    license: '公版古籍 · 美国国会图书馆',
    licenseType: 'public-domain',
    format: '数字馆藏 · 原馆直链高清影像下载（第 1 卷首叶）',
    url: 'https://tile.loc.gov/image-services/iiif/service:asian:lcnclscd:2012402979:1A001:00000a/full/full/0/default.jpg',
    summary:
      '明代倪朱谟选集的本草学专著，共二十卷，题名叶又见《绘图本草纲目汇言》。该书广辑医药文献与诸家经验，按药论述性味、主治与配伍，是研究明清本草学发展的重要文献。美国国会图书馆藏清顺治二年刊本已数字化，共21个数字分卷；本条目按钮直达原馆公开的第1卷首叶高清影像，可直接查看或保存。',
    highlights: ['美国国会图书馆中文善本馆藏', '二十卷，题名叶又题《绘图本草纲目汇言》', '清顺治二年刊本，分卷影像可下载'],
    audience: '中药学、方药文献与明清医学史研究者',
    palette: 'violet',
    shelf: '海外馆藏',
    sourceLabel: '美国国会图书馆',
    coverMark: '馆藏',
    coverTitle: '本草汇言·顺治二年本',
  },
  {
    id: 'harvard-huangdi-neijing-suwen',
    title: '重广补注黄帝内经素问（哈佛藏本）',
    author: '唐·王冰 注；宋·林亿等 校正',
    year: '明代刻本',
    language: '文言文',
    category: '中医经典',
    license: '公版古籍 · 哈佛大学图书馆',
    licenseType: 'public-domain',
    format: '数字影像 · Wikimedia Commons 提供 51 册 PDF 下载',
    url: 'https://commons.wikimedia.org/wiki/Category%3A%E9%87%8D%E5%BB%A3%E8%A3%9C%E8%A8%BB%E9%BB%84%E5%B8%9D%E5%86%85%E7%B6%93%E7%B4%A0%E5%95%8F',
    summary:
      '哈佛大学哈佛燕京图书馆藏《重广补注黄帝内经素问》二十四卷本。原馆 CURIOSity 页面目前在部分网络环境返回 403；本条目改链维基共享资源（Wikimedia Commons）中由哈佛燕京图书馆提供扫描的同一藏本，可按 51 个分册下载公版 PDF，适合对读《素问》经文、王冰注文并研究版本递藏。',
    highlights: ['哈佛燕京图书馆 Chinese Rare Books 馆藏', '二十四卷本，哈佛燕京图书馆提供原书扫描', 'Wikimedia Commons 可按 51 个分册下载 PDF'],
    audience: '内经学、中医文献学、数字人文研究者',
    palette: 'sky',
    shelf: '海外馆藏',
    sourceLabel: '哈佛大学图书馆',
    coverMark: '馆藏',
    coverTitle: '重广补注素问·哈佛本',
  },
];

const wasedaPdfFiles = (book: Book): number => Number(book.format.match(/(\d+) 个 PDF 文件/)?.[1] ?? 0);

/**
 * 中医古籍只保留能取得整书或分卷下载的来源：
 * - 书格：每个条目均提供高清 PDF 下载入口；
 * - 早稻田大学图书馆：仅保留馆藏著录明确带有 PDF 文件的条目；
 * - 柏林国立图书馆：数字馆藏提供整册 PDF / ZIP 下载；
 * - 美国国会图书馆、哈佛大学图书馆：另在基础书目中逐条维护。
 * 中国哲学书电子化计划的在线全文、仅有馆藏目录/在线浏览而无下载的条目，
 * 以及 Wellcome Collection 的单页图像均不进入导出书库。
 */
const downloadableClassics: Book[] = [...shugeBooks, ...zysjBooks, ...wasedaBooks, ...sbbBooks]
  .filter((book) => {
    if (book.sourceLabel === '书格 Shuge') return book.shelf === '书格影印';
    if (book.sourceLabel === '早稻田大学图书馆') return book.shelf === '海外馆藏' && wasedaPdfFiles(book) > 0;
    if (book.sourceLabel === '柏林国立图书馆') return book.shelf === '海外馆藏';
    return false;
  })
  .map((book) => {
    if (book.sourceLabel === '早稻田大学图书馆') {
      return { ...book, format: `数字影像 · 可下载 ${wasedaPdfFiles(book)} 个 PDF 文件` };
    }
    if (book.sourceLabel === '柏林国立图书馆') {
      const ppn = book.format.match(/PPN[0-9X]+/)?.[0];
      return { ...book, format: `数字影像 · 原馆可下载整册 PDF / ZIP${ppn ? ` · ${ppn}` : ''}` };
    }
    return book;
  });

/**
 * 导出层只保留中文目标语种：简体、繁体与文言文。
 * 英文 OpenStax / OpenRN / NCBI 教材、日文／汉文写本和德文图册仍保留为原始采集记录，
 * 但不进入公开书库、搜索索引、馆藏统计与页面计数。
 * 柏林馆有两件 Christian Mentzel 的德文本草写本被原馆 MODS 误标为汉文，按责任者与题名人工排除。
 */
const nonChineseCatalogIds = new Set(['sbb-ppn3371388549', 'sbb-ppn3371388557']);

/**
 * 美国国会图书馆的一个书目常拆成数十个数字卷册，旧链接只到第 1 卷／首叶。
 * 用原馆 API 的完整清单为 64 条 LOC 书目加上站内卷册导航，卡片的入口统一切到总览；
 * 保留 book.url 作为原馆首个文件地址，便于审计与回归测试。
 */
const withLocVolumeNavigation = (book: Book): Book => {
  if (book.sourceLabel !== '美国国会图书馆') return book;
  const pid = book.url.match(/(?:asian\/|lcnclscd:)([a-z]?\d+)(?:_|:)/i)?.[1] ?? book.id.replace(/^loc-/, '');
  const set = locVolumeSets[pid];
  if (!set) throw new Error(`缺少 LOC 卷册清单：${book.id}`);
  const allPdf = set.pdfCount === set.volumeCount;
  const cleanSummary = book.summary.replace(/；?本条目按钮直达[^。]*。$/, '。').trim();
  if (cleanSummary === book.summary) throw new Error(`LOC 摘要不含旧的首叶措辞：${book.id}`);
  const access = allPdf
    ? `全部${set.volumeCount}个卷册单元均可整册下载PDF`
    : `原馆未提供整册PDF，但${set.volumeCount}个卷册单元、共${set.pageCount}页高清影像均可逐页打开或保存`;
  return {
    ...book,
    volumesUrl: `/books/loc/${pid}/`,
    volumeCount: set.volumeCount,
    volumePdfCount: set.pdfCount,
    volumePageCount: set.pageCount,
    format: allPdf
      ? `数字馆藏 · ${set.volumeCount}个卷册单元，均可整册下载 PDF`
      : `数字馆藏 · ${set.volumeCount}个卷册单元、${set.pageCount}页，可在线阅读并逐页下载`,
    summary: `${cleanSummary} 现改为卷册总览：${access}。`,
  };
};

export const books: Book[] = [...foundationalBooks, ...locExtraBooks, ...bayerischeBooks, ...melbourneBooks, ...ubcBooks, ...shugeStorageBooks, ...koreaNlkBooks, ...keioFujikawaBooks, ...downloadableClassics]
  .filter((book) => (book.language === '文言文' || book.language === '中文') && !nonChineseCatalogIds.has(book.id))
  .map(withLocVolumeNavigation);

export const bookCategories: BookCategory[] = [
  '中医经典',
  '临证各科',
  '本草与食疗',
  '医史与人文',
  '基础医学',
  '临床与护理',
  '药理与用药',
  '综合参考',
];

export const bookLicenseLabels: Record<Book['licenseType'], string> = {
  open: '开放许可',
  'free-read': '免费在线',
  'public-domain': '公版古籍',
  'research-access': '研究阅览免费',
};

/**
 * 返回一部书对应的原藏机构。书格与现代开放出版是数字来源，不作为馆藏机构；
 * 书格条目以页面标注的收藏来源为准（可多值）。
 */
export const bookHoldings = (book: Book): string[] => {
  if (book.holdings?.length) return book.holdings;
  if (book.sourceLabel && book.sourceLabel !== '书格 Shuge') {
    return [book.sourceLabel];
  }
  return [];
};

/** 按书目条目统计馆藏机构并降序排列；同一著作可计入多个馆。 */
export const countBookHoldings = (items: Book[]): Array<[string, number]> => {
  const counts = new Map<string, number>();
  for (const book of items) {
    for (const holding of bookHoldings(book)) {
      counts.set(holding, (counts.get(holding) || 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hans-CN'));
};
