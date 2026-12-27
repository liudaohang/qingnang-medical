export type VideoSource = '中国大学MOOC';

export type VideoCategory =
  | '临床技能'
  | '中医与经典';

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
 * 医学视听只保留课程本身全免费、且课程页面没有付费认证或付费升级项目的中国大学MOOC课程。
 * 已剔除全部学堂在线课程（均有付费认证项目），以及中国大学MOOC中带有付费认证项目的课程。
 * 本站不下载、不转存、不嵌入受版权保护的视频。
 */
export const videos: VideoResource[] = [
  {
    id: "mooc-njmu-surgery",
    name: "外科学总论",
    source: "中国大学MOOC",
    provider: "南京医科大学",
    url: "https://www.icourse163.org/course/NJMU-1001752270",
    category: "临床技能",
    language: "中文",
    level: "全阶段",
    description: "外科学基础通往临床实践的桥梁课程，涵盖外科休克、麻醉等总论核心内容，并配套教学资源、自测与答疑，适合外科入门和执业医师复习。",
    focus: ["外科基础","休克与麻醉","执业医师"],
    palette: "amber",
    featured: true,
  },
  {
    id: "mooc-njmu-nursing",
    name: "护理学基础01",
    source: "中国大学MOOC",
    provider: "南京医科大学",
    url: "https://www.icourse163.org/course/NMU-1460154161",
    category: "临床技能",
    language: "中文",
    level: "入门",
    description: "依据《基础护理学》第7版组织教学，覆盖手卫生、职业暴露预防、压力性损伤护理、睡眠与舒适照护等核心护理知识与技能，适合护理学生和临床护士复习。",
    focus: ["基础护理","感染预防","患者安全"],
    palette: "sky",
    featured: true,
  },
  {
    id: "mooc-njutcm-shanghan",
    name: "伤寒论",
    source: "中国大学MOOC",
    provider: "南京中医药大学",
    url: "https://www.icourse163.org/course/NJUTCM-1207040811",
    category: "中医与经典",
    language: "中文",
    level: "进阶",
    description: "以《伤寒论》辨证思维为核心，结合南京中医药大学伤寒学教学积累与陈亦人老学术思想，讲解六经辨证与常见病证的辨治规律，适合中医经典学习和临证思维训练。",
    focus: ["六经辨证","经方","临证思维"],
    palette: "coral",
    featured: true,
  },
];

export const videoCategories: VideoCategory[] = [
  '临床技能',
  '中医与经典',
];
