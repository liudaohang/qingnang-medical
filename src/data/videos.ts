export type VideoSource = '中国大学MOOC' | '学堂在线' | '壹生' | '医院官网';

export type VideoCategory =
  | '基础与病理'
  | '解剖与影像'
  | '临床技能'
  | '内科与临床思维'
  | '肿瘤与血液'
  | '中医与经典'
  | '科研与循证'
  | '规培与人文';

export interface VideoResource {
  id: string;
  name: string;
  source: VideoSource;
  provider: string;
  url: string;
  category: VideoCategory;
  language: '中文';
  level: '入门' | '进阶' | '全阶段';
  description: string;
  focus: string[];
  palette: 'jade' | 'amber' | 'sky' | 'violet' | 'coral' | 'plum';
  featured?: boolean;
  note?: string;
}

/**
 * 医学视听面向国内读者，只收录高校、医院与公开课程平台的官方课程页或视频页。
 * 本站不下载、不转存、不嵌入受版权保护的视频；课程视频通常可免费学习，
 * 注册、认证证书、教材费用及具体开课安排以原平台为准。
 */
export const videos: VideoResource[] = [
  // ── 首页推荐 ──────────────────────────────────────────────────────────────
  {
    id: 'mooc-smu-clinical-skills',
    name: '临床技能学',
    source: '中国大学MOOC',
    provider: '南方医科大学',
    url: 'https://www.icourse163.org/course/SMU-1463179161',
    category: '临床技能',
    language: '中文',
    level: '全阶段',
    description:
      '围绕国家执业医师技能考核和住院医师规范化培训所需的基础临床技能，系统讲解内、外、妇、儿、急救、护理与职业防护等操作。课程强调规范流程、临床案例与医学人文沟通，适合临床前期预习，也适合实习和规培阶段反复复习。',
    focus: ['临床基本操作', '执业医师技能', '住培基础'],
    palette: 'jade',
    featured: true,
  },
  {
    id: 'mooc-bucm-tcm-diagnosis',
    name: '中医诊断学（上）',
    source: '中国大学MOOC',
    provider: '北京中医药大学',
    url: 'https://www.icourse163.org/course/BUCM-388001',
    category: '中医与经典',
    language: '中文',
    level: '全阶段',
    description:
      '系统讲授望、闻、问、切四诊与八纲、脏腑、气血津液等辨证方法，是中医基础理论通往临床各科的主干课程。适合中医药院校学生、中西医结合学习者以及希望打牢辨证基础的临床医生。',
    focus: ['四诊', '辨证', '中医基础'],
    palette: 'amber',
    featured: true,
  },
  {
    id: 'mooc-scu-oncology',
    name: '临床肿瘤学',
    source: '中国大学MOOC',
    provider: '四川大学',
    url: 'https://www.icourse163.org/course/SCU-1449971180',
    category: '肿瘤与血液',
    language: '中文',
    level: '进阶',
    description:
      '分为总论与各论：总论介绍肿瘤病因、病理、临床表现、诊断与治疗原则，各论精选十种常见肿瘤讲解流行病学、诊断和综合治疗，并涉及肿瘤免疫治疗等进展。适合临床医学生和肿瘤相关科室低年资医生。',
    focus: ['肿瘤总论', '常见肿瘤', '综合治疗'],
    palette: 'coral',
    featured: true,
  },

  // ── 基础与病理 ────────────────────────────────────────────────────────────
  {
    id: 'mooc-hust-pathology',
    name: '病理学',
    source: '中国大学MOOC',
    provider: '华中科技大学',
    url: 'https://www.icourse163.org/course/HUST-1206634843',
    category: '基础与病理',
    language: '中文',
    level: '全阶段',
    description:
      '结合本科病理教学、研究生入学和执业医师考试大纲，分十五个单元讲解细胞损伤、炎症、修复、肿瘤以及各系统常见疾病的病理变化，适合系统复习和查漏补缺。',
    focus: ['病理总论', '系统病理', '执业医师'],
    palette: 'violet',
  },
  {
    id: 'xuetang-tsinghua-pathology',
    name: '病理学',
    source: '学堂在线',
    provider: '清华大学',
    url: 'https://www.xuetangx.com/course/THU10101001598/29593549',
    category: '基础与病理',
    language: '中文',
    level: '全阶段',
    description:
      '由清华大学、同济大学、北京大学第一医院与解放军总医院的教师联合讲授，以图示和临床病例串联基础病理机制与疾病表现，适合医学生建立病理与临床之间的联系。',
    focus: ['病理机制', '临床联系', '联合授课'],
    palette: 'sky',
  },

  // ── 解剖与影像 ────────────────────────────────────────────────────────────
  {
    id: 'mooc-csu-anatomy',
    name: '系统解剖学',
    source: '中国大学MOOC',
    provider: '中南大学',
    url: 'https://www.icourse163.org/course/1001CSU099-1465995182',
    category: '解剖与影像',
    language: '中文',
    level: '入门',
    description:
      '按运动、消化、呼吸、泌尿、生殖、脉管、感觉器、神经和内分泌九大系统，讲授器官形态结构、位置毗邻、功能意义及相关临床联系，适合医学新生和临床解剖复习。',
    focus: ['九大系统', '局部毗邻', '临床联系'],
    palette: 'jade',
  },
  {
    id: 'mooc-hust-imaging',
    name: '医学影像学',
    source: '中国大学MOOC',
    provider: '华中科技大学',
    url: 'https://www.icourse163.org/course/1002HUST097-1449269161',
    category: '解剖与影像',
    language: '中文',
    level: '全阶段',
    description:
      '由华中科技大学同济医学院放射科团队讲授，涵盖 X 线、CT、MRI 与介入放射学，按神经、胸部、心血管、消化、泌尿生殖和骨关节等系统讲解正常影像、基本病变与常见疾病诊断。',
    focus: ['X线/CT/MRI', '系统读片', '介入基础'],
    palette: 'sky',
  },
  {
    id: 'xuetang-ccmu-clinical-imaging',
    name: '临床医学影像学',
    source: '学堂在线',
    provider: '首都医科大学',
    url: 'https://www.xuetangx.com/course/ccmuP10021015577/31386367',
    category: '解剖与影像',
    language: '中文',
    level: '进阶',
    description:
      '从医学影像学概述与 MRI 原理入手，按神经、呼吸、心血管和骨肌等系统讲解常见疾病影像表现与诊断思路，适合临床医学生和规范化培训阶段学习者强化系统读片能力。',
    focus: ['影像诊断', 'MRI 原理', '系统读片'],
    palette: 'violet',
  },

  // ── 临床技能 ──────────────────────────────────────────────────────────────
  {
    id: 'mooc-wust-clinical-skills',
    name: '临床技能培训与实践',
    source: '中国大学MOOC',
    provider: '武汉科技大学',
    url: 'https://www.icourse163.org/course/WUST-1485407161',
    category: '临床技能',
    language: '中文',
    level: '入门',
    description:
      '整合诊断学、内科学、外科学、妇产科学、儿科学和急救医学的临床技能，按操作场景讲解基本流程和注意事项，适合临床技能入门与实习前预习。',
    focus: ['诊断学', '内外妇儿', '急救技能'],
    palette: 'coral',
  },
  {
    id: 'mooc-njmu-surgery',
    name: '外科学总论',
    source: '中国大学MOOC',
    provider: '南京医科大学',
    url: 'https://www.icourse163.org/course/NJMU-1001752270',
    category: '临床技能',
    language: '中文',
    level: '全阶段',
    description:
      '外科学基础通往临床实践的桥梁课程，涵盖外科休克、麻醉等总论核心内容，并配套教学资源、自测与答疑，适合外科入门和执业医师复习。',
    focus: ['外科基础', '休克与麻醉', '执业医师'],
    palette: 'amber',
  },
  {
    id: 'mooc-njmu-nursing',
    name: '护理学基础01',
    source: '中国大学MOOC',
    provider: '南京医科大学',
    url: 'https://www.icourse163.org/course/NMU-1460154161',
    category: '临床技能',
    language: '中文',
    level: '入门',
    description:
      '依据《基础护理学》第7版组织教学，覆盖手卫生、职业暴露预防、压力性损伤护理、睡眠与舒适照护等核心护理知识与技能，适合护理学生和临床护士复习。',
    focus: ['基础护理', '感染预防', '患者安全'],
    palette: 'sky',
  },

  // ── 内科与临床思维 ────────────────────────────────────────────────────────
  {
    id: 'mooc-csu-clinical-diagnosis',
    name: '临床诊断学',
    source: '中国大学MOOC',
    provider: '中南大学（湘雅医院）',
    url: 'https://www.icourse163.org/course/CSU-1470431175',
    category: '内科与临床思维',
    language: '中文',
    level: '全阶段',
    description:
      '由中南大学湘雅医院吴静教授领衔内科骨干教师制作，内容包含问诊、常见症状、体格检查、临床诊断思维与病历书写，帮助建立从病史到诊断的临床推理路径。',
    focus: ['问诊与查体', '症状学', '临床思维'],
    palette: 'jade',
  },
  {
    id: 'mooc-whu-emergency',
    name: '急诊医学',
    source: '中国大学MOOC',
    provider: '武汉大学',
    url: 'https://www.icourse163.org/course/1002WHU100-1206430807',
    category: '内科与临床思维',
    language: '中文',
    level: '进阶',
    description:
      '以十四种常见急诊危重症为主线，讲解早期评估、危险分层、诊断和救治原则，适合医学生、住院医师及急危重症相关学习者建立急诊处置框架。',
    focus: ['危重症评估', '急诊救治', '住院医师'],
    palette: 'coral',
  },

  // ── 中医与经典 ────────────────────────────────────────────────────────────
  {
    id: 'mooc-sdutcm-tcm-basic',
    name: '中医基础理论',
    source: '中国大学MOOC',
    provider: '山东中医药大学',
    url: 'https://www.icourse163.org/course/SDUTCM-1450194213',
    category: '中医与经典',
    language: '中文',
    level: '入门',
    description:
      '依托山东中医药大学中医基础理论国家重点学科，系统讲解阴阳五行、藏象、气血津液、经络和病因病机等基本概念，帮助建立中医思维方法。',
    focus: ['藏象经络', '病因病机', '中医思维'],
    palette: 'amber',
  },
  {
    id: 'mooc-bucm-tcm-internal',
    name: '中医内科学选讲',
    source: '中国大学MOOC',
    provider: '北京中医药大学',
    url: 'https://www.icourse163.org/course/BUCM-1206414807',
    category: '中医与经典',
    language: '中文',
    level: '进阶',
    description:
      '由北京中医药大学第一临床医学院中医内科学教学团队讲授，围绕重点病证开展系统讲解与研讨，重在把中医基础理论转化为临床辨证与处理能力。',
    focus: ['重点病证', '辨证论治', '临床思维'],
    palette: 'jade',
  },
  {
    id: 'mooc-njutcm-tcm-internal',
    name: '中医内科学',
    source: '中国大学MOOC',
    provider: '南京中医药大学',
    url: 'https://www.icourse163.org/course/NJUTCM-1001755354',
    category: '中医与经典',
    language: '中文',
    level: '全阶段',
    description:
      '南京中医药大学中医学专业核心临床课程，系统讲解中医内科常见病证的病因病机、诊断鉴别、辨证论治和预防调护，适合作为中医临床入门与规培复习。',
    focus: ['常见病证', '辨证论治', '中医临床'],
    palette: 'violet',
  },
  {
    id: 'mooc-njutcm-shanghan',
    name: '伤寒论',
    source: '中国大学MOOC',
    provider: '南京中医药大学',
    url: 'https://www.icourse163.org/course/NJUTCM-1207040811',
    category: '中医与经典',
    language: '中文',
    level: '进阶',
    description:
      '以《伤寒论》辨证思维为核心，结合南京中医药大学伤寒学教学积累与陈亦人老学术思想，讲解六经辨证与常见病证的辨治规律，适合中医经典学习和临证思维训练。',
    focus: ['六经辨证', '经方', '临证思维'],
    palette: 'coral',
  },

  // ── 肿瘤与血液 ────────────────────────────────────────────────────────────
  {
    id: 'xuetang-csu-oncology',
    name: '临床肿瘤学',
    source: '学堂在线',
    provider: '中南大学',
    url: 'https://www.xuetangx.com/course/csuP0860004889/31380613',
    category: '肿瘤与血液',
    language: '中文',
    level: '进阶',
    description:
      '面向临床医学学生，系统讲解临床肿瘤学基本理论、各器官系统常见肿瘤的治疗原则及部分诊疗进展，为后续肿瘤专科学习打基础，也适合住院医师梳理知识框架。',
    focus: ['肿瘤基础', '治疗原则', '诊疗进展'],
    palette: 'sky',
  },
  {
    id: 'mooc-gzucm-tcm-oncology',
    name: '中医肿瘤学',
    source: '中国大学MOOC',
    provider: '广州中医药大学',
    url: 'https://www.icourse163.org/course/GZZYY-1463129161',
    category: '肿瘤与血液',
    language: '中文',
    level: '进阶',
    description:
      '以国医大师周岱翰主编的规划教材为蓝本，由广州中医药大学第一临床医学院肿瘤学教研室讲授中医肿瘤基础知识、辨证论治与中西医结合治疗思路，适合中医肿瘤方向学习者。',
    focus: ['中医肿瘤', '辨证论治', '中西医结合'],
    palette: 'amber',
  },

  // ── 科研与循证 ────────────────────────────────────────────────────────────
  {
    id: 'mooc-whu-clinical-research',
    name: '临床研究',
    source: '中国大学MOOC',
    provider: '武汉大学',
    url: 'https://www.icourse163.org/course/WHU-1473940174',
    category: '科研与循证',
    language: '中文',
    level: '进阶',
    description:
      '聚焦实验性临床研究的方法学与实践，覆盖研究设计、盲法、安全性监测、不良事件管理、样本量估算、统计效能与生存分析等内容，适合准备开展临床研究的住院医师和研究生。',
    focus: ['研究设计', '统计与样本量', '临床科研'],
    palette: 'sky',
  },
  {
    id: 'mooc-whu-ebm',
    name: '循证医学',
    source: '中国大学MOOC',
    provider: '武汉大学',
    url: 'https://www.icourse163.org/course/WHU-1450303358',
    category: '科研与循证',
    language: '中文',
    level: '进阶',
    description:
      '武汉大学国家级一流本科课程，围绕证据检索、评价与应用，结合临床实践指南制定和循证病例报告，讲解如何将研究证据与患者价值、临床经验结合。',
    focus: ['证据评价', '指南制定', '循证实践'],
    palette: 'jade',
  },

  // ── 规培与人文 ────────────────────────────────────────────────────────────
  {
    id: 'yisheng-pumch-communication',
    name: '协和医患沟通小剧场（1）',
    source: '壹生',
    provider: '北京协和医院 × 中国医学论坛报',
    url: 'https://www.cmtopdr.com/classroom/recod/detail/65385.html',
    category: '规培与人文',
    language: '中文',
    level: '全阶段',
    description:
      '中国医学论坛报联合北京协和医院神经科、心理医学科和缓和医学中心制作的医患沟通系列，采用情景互动与角色扮演，帮助住院医师练习困难谈话、告知病情和共同决策。',
    focus: ['医患沟通', '困难谈话', '共同决策'],
    palette: 'coral',
    note: '壹生平台页面标示价格 ¥0，可能需要注册或登录；本链接为系列第 1 讲“实践整体医学的医患沟通技能”。',
  },
  {
    id: 'wch-residency-research',
    name: '住院医师培训期间的科研训练',
    source: '医院官网',
    provider: '四川大学华西医院',
    url: 'https://it.wchscu.cn/byh/contents/2677/832.html',
    category: '规培与人文',
    language: '中文',
    level: '进阶',
    description:
      '四川大学华西医院毕业后培训部门户公开视频，围绕住院医师规范化培训期间的科研训练展开，适合住培学员和带教老师了解科研训练安排与经验分享。',
    focus: ['科研训练', '住培阶段', '经验分享'],
    palette: 'sky',
    note: '医院官网公开视频，发布于 2025-05-23；页面提供约 100 MB 的 MOV 原始文件，建议在 Wi-Fi 环境观看。',
  },
  {
    id: 'wch-residency-career',
    name: '住院医师培训与医学生职业规划',
    source: '医院官网',
    provider: '四川大学华西医院',
    url: 'https://it.wchscu.cn/byh/contents/2677/838.html',
    category: '规培与人文',
    language: '中文',
    level: '全阶段',
    description:
      '四川大学华西医院毕业后培训部门户公开视频，围绕住院医师规范化培训与医学生职业规划展开，适合在读医学生和准备进入住培阶段的年轻医生参考。',
    focus: ['职业规划', '住培选择', '成长路径'],
    palette: 'violet',
    note: '医院官网公开视频，发布于 2025-05-28；页面提供约 115 MB 的 MOV 原始文件，建议在 Wi-Fi 环境观看。',
  },
  {
    id: 'wch-residency-growth',
    name: '医学生到医生的成长蜕变',
    source: '医院官网',
    provider: '四川大学华西医院',
    url: 'https://it.wchscu.cn/byh/contents/2677/837.html',
    category: '规培与人文',
    language: '中文',
    level: '全阶段',
    description:
      '四川大学华西医院毕业后培训部门户公开视频，围绕医学生到医生的角色转变与成长历程展开，适合处在临床学习、实习或住培起步阶段的年轻医生观看。',
    focus: ['角色转变', '临床成长', '职业素养'],
    palette: 'jade',
    note: '医院官网公开视频，发布于 2025-05-28；页面提供约 158 MB 的 MOV 原始文件，建议在 Wi-Fi 环境观看。',
  },
];

export const videoCategories: VideoCategory[] = [
  '基础与病理',
  '解剖与影像',
  '临床技能',
  '内科与临床思维',
  '肿瘤与血液',
  '中医与经典',
  '科研与循证',
  '规培与人文',
];
