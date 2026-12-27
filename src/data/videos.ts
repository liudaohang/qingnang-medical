export type VideoCategory = '基础与病理' | '解剖与影像' | '临床技能' | '内科与临床思维' | '科研与期刊' | '中文开放课程';

export interface VideoResource {
  id: string;
  name: string;
  source: 'YouTube' | '开放课程平台';
  handle?: string;
  url: string;
  category: VideoCategory;
  language: '英文' | '中文' | '多语言';
  level: '入门' | '进阶' | '全阶段';
  description: string;
  focus: string[];
  palette: 'jade' | 'amber' | 'sky' | 'violet' | 'coral' | 'plum';
  featured?: boolean;
  note?: string;
}

/**
 * 医学视听仅收录公开频道的名称、简介与外部链接，不下载、不搬运、不嵌入受版权保护的视频。
 * YouTube 链接的可访问性取决于所在网络环境。
 */
export const videos: VideoResource[] = [
  {
    id: 'youtube-osmosis',
    name: 'Osmosis from Elsevier',
    source: 'YouTube',
    handle: '@osmosis',
    url: 'https://www.youtube.com/@osmosis',
    category: '基础与病理',
    language: '英文',
    level: '入门',
    description: '以手绘动画和清晰叙事讲解病理生理、临床症状与治疗原则，适合建立各系统疾病的英文医学框架。',
    focus: ['病理生理', '内科基础', '医学英语'],
    palette: 'jade',
    featured: true,
  },
  {
    id: 'youtube-ninja-nerd',
    name: 'Ninja Nerd',
    source: 'YouTube',
    handle: '@NinjaNerdOfficial',
    url: 'https://www.youtube.com/@NinjaNerdOfficial',
    category: '内科与临床思维',
    language: '英文',
    level: '进阶',
    description: '白板式深度讲解，从分子机制、病理生理一路串联到临床表现与处理，适合愿意花时间系统学习的医学生。',
    focus: ['病理生理', '药理', '临床推理'],
    palette: 'amber',
    featured: true,
  },
  {
    id: 'youtube-armando',
    name: 'Armando Hasudungan',
    source: 'YouTube',
    handle: '@armandohasudungan',
    url: 'https://www.youtube.com/@armandohasudungan',
    category: '基础与病理',
    language: '英文',
    level: '入门',
    description: '用直观的手绘示意图解释疾病机制和微生物学概念，视觉记忆效果好，适合预习和快速复盘。',
    focus: ['疾病机制', '微生物与免疫', '手绘图解'],
    palette: 'coral',
  },
  {
    id: 'youtube-zero-to-finals',
    name: 'Zero To Finals',
    source: 'YouTube',
    handle: '@ZeroToFinals',
    url: 'https://www.youtube.com/@ZeroToFinals',
    category: '临床技能',
    language: '英文',
    level: '入门',
    description: '围绕临床常见病、体格检查和临床考试的系统化讲解，结构清晰，适合作为临床轮转和英文执业考试的补充。',
    focus: ['临床医学', '查体', '医学术语'],
    palette: 'sky',
    featured: true,
  },
  {
    id: 'youtube-geeky-medics',
    name: 'Geeky Medics',
    source: 'YouTube',
    handle: '@GeekyMedics',
    url: 'https://www.youtube.com/@GeekyMedics',
    category: '临床技能',
    language: '英文',
    level: '入门',
    description: '专注临床技能与 OSCE 考试，包含沟通、查体、操作流程和常见评分要点演示，适合反复观看练习。',
    focus: ['OSCE', '临床操作', '医患沟通'],
    palette: 'jade',
  },
  {
    id: 'youtube-noted-anatomist',
    name: 'The Noted Anatomist',
    source: 'YouTube',
    handle: '@TheNotedAnatomist',
    url: 'https://www.youtube.com/@TheNotedAnatomist',
    category: '解剖与影像',
    language: '英文',
    level: '全阶段',
    description: '高效讲解系统解剖与局部解剖，配合图谱、模型与临床联系，帮助理解结构、功能和查体定位。',
    focus: ['系统解剖', '局部解剖', '结构与功能'],
    palette: 'violet',
  },
  {
    id: 'youtube-strong-medicine',
    name: 'Strong Medicine',
    source: 'YouTube',
    handle: '@StrongMedicine',
    url: 'https://www.youtube.com/@StrongMedicine',
    category: '内科与临床思维',
    language: '英文',
    level: '进阶',
    description: '内科主治医师视角的临床思维、鉴别诊断与指南解读，适合已经具备一定基础后提升临床决策能力。',
    focus: ['内科', '鉴别诊断', '临床决策'],
    palette: 'amber',
  },
  {
    id: 'youtube-nejm',
    name: 'NEJM Group',
    source: 'YouTube',
    handle: '@NEJM',
    url: 'https://www.youtube.com/@NEJM',
    category: '科研与期刊',
    language: '英文',
    level: '进阶',
    description: '《新英格兰医学杂志》官方频道，包含临床研究解读、病例讨论、医学进展访谈与视频摘要。',
    focus: ['循证医学', '临床研究', '前沿进展'],
    palette: 'coral',
  },
  {
    id: 'icourse163-medicine',
    name: '中国大学 MOOC · 医学课程',
    source: '开放课程平台',
    url: 'https://www.icourse163.org/',
    category: '中文开放课程',
    language: '中文',
    level: '全阶段',
    description: '汇集国内高校开设的医学基础与临床课程，可按学校、专业检索，中文学习者能以较低门槛系统跟课。',
    focus: ['中文课程', '系统学习', '高校资源'],
    palette: 'sky',
    note: '部分课程有开课周期或认证费用，以平台说明为准。',
  },
  {
    id: 'xuetangx-medicine',
    name: '学堂在线 · 医学与生命科学',
    source: '开放课程平台',
    url: 'https://www.xuetangx.com/',
    category: '中文开放课程',
    language: '中文',
    level: '全阶段',
    description: '清华大学发起的在线课程平台，提供多所高校的医学、药学、生命科学与公共卫生课程。',
    focus: ['中文课程', '高校资源', '跨学科'],
    palette: 'violet',
    note: '部分课程或证书可能收费，以平台说明为准。',
  },
];

export const videoCategories: VideoCategory[] = [
  '基础与病理',
  '解剖与影像',
  '临床技能',
  '内科与临床思维',
  '科研与期刊',
  '中文开放课程',
];
