export interface WorkCategory {
  id: string;
  name: string;
  english: string;
  description: string;
  icon: string;
  coming: string;
}

export interface WorkItem {
  slug: string;
  title: string;
  category: string;
  type: string;
  date: string;
  status: '已发布' | '持续更新' | '筹备中';
  summary: string;
  tags: string[];
  link?: string;
  external?: boolean;
  featured?: boolean;
}

export const workCategories: WorkCategory[] = [
  {
    id: 'clinical',
    name: '临床札记',
    english: 'Clinical Notes',
    description: '记录临床实践中的辨证思路、病例复盘与中西医结合的观察，不展示可识别患者身份的信息。',
    icon: 'stethoscope',
    coming: '这一栏将用于沉淀经过脱敏与复核的临床思考。',
  },
  {
    id: 'science',
    name: '科普文章',
    english: 'Health Communication',
    description: '把循证医学证据与中医药知识转写为公众能读懂、能行动的科普内容。',
    icon: 'book',
    coming: '欢迎从常见慢病、合理用药与治未病方向开始更新。',
  },
  {
    id: 'research',
    name: '学术与研究',
    english: 'Research & Papers',
    description: '汇集论文、文献综述、研究笔记与学术会议分享，标注发表信息与证据等级。',
    icon: 'microscope',
    coming: '这里将展示你的论文、综述、科研项目或学术报告。',
  },
  {
    id: 'teaching',
    name: '教学与分享',
    english: 'Teaching & Talks',
    description: '讲座课件、教学视频、读书报告与面向患者的教育材料。',
    icon: 'presentation',
    coming: '可上传有授权的课件、讲座回放或教学文章。',
  },
  {
    id: 'digital',
    name: '数字项目',
    english: 'Digital Projects',
    description: '独立开发或参与的开源工具、知识库与数字健康小项目。',
    icon: 'code',
    coming: '这里收录网站、临床小工具与开源代码项目。',
  },
];

/**
 * 仅收录真实存在、可核验的条目。未提供的个人履历、论文与病例不会虚构。
 */
export const works: WorkItem[] = [
  {
    slug: 'qingnang-medical-portal',
    title: '青囊传承 · 中西医结合医学个人综合知识站',
    category: 'digital',
    type: '开源数字项目',
    date: '2026-12-27',
    status: '持续更新',
    summary:
      '面向中西医结合医学学习者与实践者的个人知识门户，公开目录只收中文：整合可下载的中文中医古籍、中文指南共识导航、可离线使用的临床计算工具、医学视听资源与个人作品分类。采用 Astro 静态生成，适配 Cloudflare Pages 免费托管，所有工具计算均在浏览器本地完成。',
    tags: ['Astro', 'TypeScript', 'Cloudflare Pages', '医学信息学', '开放获取'],
    link: '/about/',
    featured: true,
  },
  {
    slug: 'qingnang-classics-catalog',
    title: '青囊传承 · 中医古籍馆藏目录',
    category: 'digital',
    type: '开放馆藏索引',
    date: '2026-12-28',
    status: '持续更新',
    summary:
      '只收录可下载的中文馆藏影印本，简体和繁体均保留：现收 1,281 条，整合书格影印与书格存储、早稻田、柏林、巴伐利亚、墨尔本、不列颠哥伦比亚（UBC）、韩国国家图书馆、庆应义塾大学富士川文库、美国国会图书馆、哈佛等馆藏。本轮新增庆应义塾大学图书馆富士川文库39册：清顺治十二年（1655）大和堂藏版唐本《吴氏重订本草纲目》34册、《中藏经（附内昭法）》3册、《精校扁鹊心书（附神方）》2册，均提供原馆整本PDF，仅限研究阅览。美国国会图书馆64条已升级为卷册总览：覆盖990个卷册单元、42,127页，包含501个整册PDF及影像型31条的全部20,585页直链。此前已收韩国国家图书馆34册、书格存储30册、墨尔本大学28册与UBC Library 7册。按学科、版本类型和原藏机构检索，保留同一著作在不同图书馆及不同版本，并为每本书展示题名封面；英文、日文与德文条目不再列入公开书库。',
    tags: ['中医古籍', '馆藏目录', '书格', '早稻田大学图书馆', '柏林国立图书馆', '美国国会图书馆', '巴伐利亚国立图书馆'],
    link: '/classics/',
    featured: true,
  },
  {
    slug: 'qingnang-oncology-guidelines-index',
    title: '青囊传承 · 临床指南与共识全文索引',
    category: 'digital',
    type: '医学指南索引',
    date: '2026-12-28',
    status: '持续更新',
    summary:
      '面向临床医生、药师与医学学习者的中文指南导航：只收中文目标语种，共 315 部中文指南与共识，其中中文全文 306 条（肿瘤界与湖南药事服务网），覆盖心血管、呼吸、感染、肿瘤、儿科、药学等专科；英文原文、英文解读与国际英文版不再列入。',
    tags: ['指南共识', 'CSCO', '肿瘤界', '湖南药事服务网', '中文全文'],
    link: '/guidelines/',
    featured: true,
  },
  {
    slug: 'qingnang-clinical-tools',
    title: '青囊传承 · 临床计算与肿瘤评估工具集',
    category: 'digital',
    type: '开放临床工具',
    date: '2026-12-28',
    status: '持续更新',
    summary:
      '浏览器本地运行的临床计算工具集，覆盖体格与营养、肾功能与用药、心血管与呼吸评估、肿瘤预后与治疗评估，以及新加入的肿瘤营养与衰弱筛查工具。',
    tags: ['临床计算', '肿瘤评估', '营养筛查', '衰弱评估', '浏览器本地计算'],
    link: '/tools/',
    featured: true,
  },
];
