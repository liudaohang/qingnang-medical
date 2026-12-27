# 青囊传承 · 中西医结合医学个人综合网站

一个免费、静态、可长期维护的医学个人门户：**中医古籍 / 西医书籍 / 指南共识 / 临床计算工具 / 规培资源 / 医学视听 / 个人作品**。

采用 Astro 7 静态生成，不依赖数据库或服务器，适合直接部署到 **Cloudflare Pages 免费套餐**。设计语言为宣纸底色、松柏墨绿、朱砂印章与宋体标题，无外部字体、图片 CDN 或统计脚本。

## 线上地址

- **正式网站**：<https://www.qncc.net/>（Cloudflare Pages 自定义域名已验证，HTTPS 已启用）
- **Cloudflare Pages 地址**：<https://qingnang-medical.pages.dev/>
- **GitHub 仓库**：<https://github.com/liudaohang/qingnang-medical>
- **Cloudflare Pages 项目**：`qingnang-medical`（Direct Upload，由 Wrangler 部署）

当前版本于 2026-12-28 完成站点更名（青囊传承）、`www.qncc.net` 元数据切换、一级目录与馆藏机构统计校订，并继续完成移动端优先改版和内容扩充：新增湖南药事服务网 234 条、肿瘤界 72 条近三年完整中文指南与共识全文、CSCO 官方期刊 PMC 英文全文与更新、8 部西医开放教材、2 部通行古籍、2 个营养与衰弱工具和 3 个数字项目；医学视听收紧为 3 门全免费公开课程，已移除 18 门带付费认证项目的课程（含学堂在线 3 门）；同时新增“规培资源”一级目录，按培训内容和操作视频整理 58 项官方公开资源，其中新增桂林医科大学临床基本技能操作系列 30 个公开视频。项目当前未在 Cloudflare Dashboard 中连接 Git 自动构建；修改代码后运行 `npm run verify && npm run deploy` 即可重新发布，或按下方方式 A 在 Dashboard 中连接 GitHub 实现推送即部署。

## 界面预览

以下截图来自本项目的真实 Chrome 渲染，保存在 `docs/screenshots/`：

| 首页 | 临床工具实测 |
| --- | --- |
| ![首页](docs/screenshots/home-hero.png) | ![eGFR 工具](docs/screenshots/tool-egfr.png) |

更多截图：`classics.png`、`classics-harvard.png`、`western.png`、`books.png`、`books-shuge.png`、`books-baoying.png`、`books-waseda.png`、`books-sbb.png`、`books-bencao.png`、`books-medical-humanities.png`、`books-overseas.png`、`guidelines.png`、`guidelines-hnys.png`、`guidelines-zhongliujie.png`、`guidelines-oncology.png`、`guidelines-csco.png`、`tools.png`、`tools-oncology.png`、`tools-nutrition.png`、`videos.png`、`videos-tcm.png`、`residency.png`、`residency-glmu.png`、`residency-videos.png`、`residency-downloads.png`、`home-directories.png`、`home-videos.png`、`works.png`、`search.png`、`home-tablet-portrait.png`、`mobile-home.png`、`mobile-menu.png`、`mobile-egfr.png`、`mobile-classics.png`、`mobile-western.png`、`mobile-residency.png`、`mobile-videos.png`、`mobile-books.png`、`mobile-guidelines.png`、`mobile-guidelines-hnys.png`、`mobile-guidelines-zhongliujie.png`。手机端展示 960px 全屏导航与 390×844 视口下的阅读效果。

## 内容规模

- **1,868 部医学图书与古籍影像**（18 部现代开放教材与参考书 + 1,850 部中医古籍/馆藏影像；全库分类：中医经典 180、临证各科 1,443、本草与食疗 137、医史与人文 90、基础医学 5、临床与护理 8、药理与用药 2、综合参考 3）：
  - 现代开放教材与在线参考书 18 部：OpenStax 5 部、OpenRN 10 部、NCBI Bookshelf 3 部；本轮新增 OpenRN 的护理技能（第2版）、精神心理健康与社区护理（第2版）、高级护理技能、护理管理与专业概念（第2版）、护理健康促进、医学术语（第2版）、护理药物剂量计算和呼吸治疗 8 部；
  - 公版通行读本 6 部：《黄帝内经》《伤寒论》《金匮要略》《神农本草经》《难经》《脉经》全文（中国哲学书电子化计划）；
  - **书格高清影印医籍 37 部**：
    - 中医经典 10 部：原有《重广补注黄帝内经素问》《新刊黄帝内经灵枢》《和家氏伤寒论》《脉经》《御纂医宗金鉴》5 部，新增《图注八十一难经》《注解伤寒论》《瘟疫论》《瘟疫明辨》《类经》5 部；
    - 临证各科 9 部：《备急千金要方》《医心方》《外台秘要方》《葛仙翁肘后备急方》《备急灸方》《新刊续添是斋百一选方》《杨氏家藏方》《魏氏家藏方》《鸡峰普济方》；
    - 本草与食疗 11 部：《本草纲目》、新增《图经节要补增本草歌括》《新编类要图注本草》《本草品汇精要》《食物辑要》《饮膳正要》《饮食书》《庶物类纂图翼》《各样药材图册》《植物名实图考》《金石昆虫草木状》；
    - 医史、法医与人文 7 部：《医史》《医说》《影宋扁鹊仓公列传》《医学漫画史》《宋提刑洗冤集录》《洗冤录详义》《卫生宝函》。
  - **既有海外馆藏医籍 225 部**（与早稻田、柏林两馆后续新增条目合并统计）：
    - 早稻田大学图书馆 144 部、柏林国立图书馆 81 部，主链接全部指向原始图书馆馆藏页；其中早稻田 144 部另关联 592 个原始 PDF 影像文件，柏林馆藏以馆方在线浏览为准，页面不直接列出单册 PDF；
    - 按本站学科分类归入 4 类：中医经典 35、临证各科 168、本草与食疗 12、医史与人文 10；
    - 版本、作者、册数、丛书、附注等据公开馆藏著录；介绍由本站依原馆藏信息重新整理，并非逐本现代医学内容审校。祝由类条目注明属传统医学民俗与医史文献，不作为现代诊疗依据；
    - 排除：非医学 7 部（《抱朴子》《西京杂记》《太极图说》等）、兽医 6 部、与现有库重复 12 部、同书不同版本/分卷重复 14 部、无原始链接 2 部；
    - 少数条目题名与馆藏著录不符（如辨医断、严氏济生方），已按馆藏著录校正书名后再分类。
  - **早稻田大学图书馆新增医学古籍 824 部**（本轮直接从早稻田大学图书馆公开 Primo 馆藏目录采集）：
    - **古典籍医学类（請求記号 ヤ09）685 部**：ヤ09 浏览共 1,093 条，排除已收录 128 条、非医学 1 条（《环机》）、1931 年及以后现代版权书 279 条，新增 685 条。Japan Search 公共 API 的 2,741 条ヤ09 卷级元数据用于补入责任者、主题/丛书、形态与 PDF 文件数，其中 586 条新增记录匹配到馆藏主题数据、540 条有责任者；其余为馆藏目录级简介。
    - **文庫31 医学善本（E1426–E1611）139 部**：该区段共 168 条，排除已收录 14 条、兽医《馬經大全》2 条、梅品/花彙/草木圖説/博物新編/古今智惠枕等非医学 13 条，新增 139 条。154 条候选逐条读取 Primo 馆藏详情，补入作者、出版者、刊年、形态、注记与在线影像状态。
    - 早稻田大学图书馆藏本合计 968 部（含既有馆藏 144 部）。
    - 每条新增记录的检索关键词由题名、馆藏主题/丛书、分类、装帧与藏书印注记抽取，写入 `keywords` 字段，供页面筛选和全站搜索使用，每条记录 3–12 个关联词。条目介绍根据馆藏著录整理，属馆藏目录级说明，并非逐本现代医学内容审校。
    - 分类为本站整理：按题名、主题与著录归入中医经典、临证各科、本草与食疗、医史与人文；少数兰方/西洋/近代公共卫生文献保留在医史与人文或临证，作为医学史资料。
  - **柏林国立图书馆新增东亚医学古籍 753 部**（依据该馆官方 OAI-PMH 的 `medizin` 集合与 METS/MODS 馆藏著录采集）：
    - 该馆 `medizin` 集合共 3,194 条记录，其中 Sinica/Japonica 东亚馆藏 924 条；以 SBB resolver 与既有 81 条柏林馆藏核对后，对其余 843 个唯一 PPN 逐条读取 METS 中的 MODS 详目，新增 753 条。中文 746 条、日文 7 条。
    - 排除 90 条：兽医 40 条（含 Ramey 旧藏中馆藏体裁标为 Veterinary medicine 的条目）、非医学 29 条（占卜、宗教、道教科仪、新闻、杂字等）、纯符咒 18 条、明确非医学 3 条（《药师经》《张天师符集》《玉匣记》）。排除清单与规则保存在 `.tools/sbb-research/sbb-excluded.json` 与生成脚本中，可复核重算。
    - 新增条目的本站分类：中医经典 30、临证各科 634、本草与食疗 49、医史与人文 40。按馆藏授权标识：Public Domain Mark 1.0 共 451 条，CC BY-NC-SA 4.0 共 2 条，其余 300 条原馆未标明确授权状态，摘要均提示以原馆页面为准。
    - 条目以 Slg. Unschuld 旧藏为主（723 条馆藏号以 `Slg. Unschuld` 开头）；另有 30 条来自馆内其他旧藏，包括 `Libri sin.` 等早期印本、日本兰方/本草文献与德国藏本。453 条有著者或其他责任者著录，300 条责任者未详，185 条年代不详；全部条目直达柏林国立图书馆 `werkansicht/?PPN=PPN...` 数字馆藏原页。
    - **跨馆同名全部保留**：与既有书格、早稻田等库中同名的柏林藏本，使用“（柏林国立图书馆藏本）”区分，共 14 条；柏林本馆内多个 PPN 的同名著作使用“（柏林国立图书馆 PPN...）”区分，共 138 条。示例《湯頭歌訣》PPN3346231356 已在既有 81 条柏林馆藏中（resolver 链接 `SBB000060C500000000`），同一馆藏记录不再重复；本次仍收录其 PPN1853817066、PPN1879523205 等其他柏林馆藏。
    - 祝由、天医、符咒类中明确涉及治病、方药、跌打损伤的条目保留在“医史与人文”，并在摘要中标明属传统医学民俗与医史文献、不得作为现代诊疗依据；道士科仪、纯符录、历书、乐书等不纳入。
    - 机构/馆藏分层：海外馆藏合计 1,807 部（早稻田 968、柏林 834、原海外机构 5），另有书格高清影印医籍 37 部、通行读本 6 部、现代开放教材与参考书 18 部，全库 1,868 部。
    - 馆藏机构统计（按书目条目、纳入书格页面标注的原藏馆，一条可对应多个馆）：早稻田大学图书馆 968、柏林国立图书馆 835、日本内阁文库 12、京都大学图书馆 5、美国国会图书馆 5、宫内厅书陵部 4、哈佛大学图书馆 4、台北故宫博物院 4、Wellcome Collection 3、台北国家图书馆 2、香港中文大学图书馆 2，另有 8 家机构各 1 条，共 19 家；馆藏标注合计 1,852 条。页面“馆藏机构”筛选与计数即按此口径。
  - **原海外图书馆中医经典数字馆藏 5 项**：美国国会图书馆《本草纲目》《本草汇言》、Wellcome Collection《本草纲目》金陵初刻本卷首书影与蛇类木刻插图、哈佛燕京图书馆《重广补注黄帝内经素问》。
- **25 个临床工具**：BMI、BSA、CKD-EPI 2021 eGFR、Cockcroft-Gault、CHA₂DS₂-VASc、HAS-BLED、CURB-65、qSOFA、GCS、HbA1c、血糖、肌酐、白蛋白校正血钙、血浆渗透压、Bazett/Fridericia QTc，肿瘤评估 8 个，以及营养与衰弱 2 个：
  - 卡铂 Calvert 剂量、ECOG 体能状态、Khorana 静脉血栓风险、MASCC 发热性中性粒细胞减少风险、ALBI 肝功能分级、Child-Pugh 肝功能分级、IPI 国际预后指数、D'Amico 前列腺癌风险分层。
  - MNA-SF 微型营养评估简表、FRAIL 衰弱量表。
- **344 部指南与共识**：中国 323 部、国际 21 部，肿瘤方向 123 部，覆盖心血管、内分泌与代谢、肾脏、呼吸、神经、精神心理、消化、感染、风湿免疫、血液、骨科、泌尿、外科、麻醉与重症、妇产科、儿科、皮肤、眼科、耳鼻喉、药学、中西医结合、全科与预防等 23 个专科方向。包括 CSCO 官方期刊 PMC 英文全文或更新 9 条，以及两条来源可核验的中文全文集合：肿瘤界 72 条、湖南药事服务网 234 条；中文全文共 306 条，均逐条链接至来源全文页并标注期刊。湖南药事服务网部分从“指南•规范•共识”栏目第 1–61 页逐篇核验，只纳入近三年标题明确为指南或共识且载有完整 PDF 或完整正文的条目；旧版、指南解读、精简版、多指南合集、法规及与现有目录重复的条目均不纳入。另纳入 ASCO、ESMO、NCCN 以及常见恶性肿瘤联合筛查、HER-2低/超低表达乳腺癌中文共识。全部条目均为公开阅读入口，不加入商城或付费页面。
- **3 门全免费医学视听课程**：全部来自中国大学MOOC，为南京医科大学《外科学总论》《护理学基础01》和南京中医药大学《伤寒论》。只保留课程本身可完整免费学习、且课程页面没有付费认证或付费升级项目的课程；已剔除全部学堂在线课程（均有付费认证），以及其他 15 门带付费认证项目的课程。原有 YouTube 频道已全部移除。
- **58 项规培资源**：培训内容 13 项、操作视频 45 个，分为“培训内容 / 操作视频”二级目录。培训内容包含国家卫生健康委住培管理办法与招收考核办法、中国医师协会 2022 年版内容与标准/基地标准/教学活动指南、全科教学查房与教学门诊规范、住培基地临床技能培训中心工作指南、国家中医药管理局中医医师规范化培训实施办法与 2023 版培训标准，以及协和医院、华西医院公开培训视频。操作视频新增桂林医科大学临床医学院教学资源库 30 个：技能操作视频 4 个（下肢开放性骨折夹板固定、上肢骨折夹板固定、创伤止血包扎、电除颤），基本技能操作 26 个（从乳腺及腋窝淋巴结检查到教学查房，含三页全部视频）；另有人民卫生出版社电子音像出版社官方账号 15 个，涵盖心肺复苏、除颤、拆线换药、导尿、腰椎穿刺、胸腔穿刺、清创缝合、全身体格检查和耳鼻咽喉专科操作。9 项政策、标准与教学资料中 7 项提供 PDF 或 Word 下载，其余可在线阅读；全部资源均为中文，可在国内直接访问。
- **5 类个人作品、4 个数字项目**：临床札记、科普文章、学术研究、教学分享、数字项目；当前公开知识站、中医古籍馆藏目录、临床指南与共识全文索引、临床计算与肿瘤评估工具集，不虚构履历或成果。
- **全站本地搜索**：统一检索中医古籍、西医书籍、指南共识、工具、规培资源、视听与作品；图书索引包含早稻田与柏林条目的题名、作者、摘要、馆藏主题/丛书、馆藏机构与 `keywords` 关联词，检索“柏林国立图书馆”“Slg. Unschuld”可定位柏林馆藏。图书结果按“中医古籍”或“西医书籍”标注。
- **古籍来源与学科筛选**：中医古籍页可按学科、书名/作者/馆藏检索，并按“通行读本 / 书格影印 / 海外馆藏”与“原藏机构”筛选；医学图书总览可按全书 8 类学科筛选。全库 1,868 条，桌面端每页显示 60 条、手机端每页显示 24 条，可使用“加载更多”按页展开；搜索与筛选仍作用于全库。原藏机构按书格页面标注与各馆直接来源逐馆统计，哈佛大学图书馆 4 条、美国国会图书馆 5 条、柏林国立图书馆 835 条。Wellcome 两项为单页数字图像，已明确注明并非全本。
- **移动端阅读优化**：960px 以下使用全屏导航抽屉，避免顶部横向滚动导航；961–1120px 采用紧凑桌面导航并隐藏重复的“临床工具”按钮，确保 9 个一级目录单行显示；手机端筛选标签改为横向滑动条，长书目首屏仅展开 24 条；首页移除装饰性右侧卡片、栏目卡片改为双列，正文和表单字号适配触屏，输入控件使用 16px 字号避免 iOS 自动放大；固定“返回顶部”按钮适配安全区。桌面端保留完整多栏导航与宽屏布局。
- **书格书目采集**：遵守书格 `robots.txt`（不访问禁止自动抓取的 `/?s=*` 搜索地址，请求间隔 10 秒），通过其公开 `sitemap.xml`、WordPress REST API 读取 774 条资源集合元数据，并逐词检索 `本草、医、针刺、针灸、方剂、备急、家藏、青囊、伤寒、金匮、内经、岐黄、经络、病案、诸病源候论、医林改错、医学、肿瘤、解剖、草药、中草药、中西医、外科、儿科、妇科、内科、皮肤科`（“外科”重复一次已合并）。对仅偶然出现关键词的军事、艺术、文学、类书等未误收；同书不同版本或重复结果按详情页和书名合并，原已收录的《脉经》《御纂医宗金鉴》更新链接不重复新增。
- **早稻田大学书目采集**：遵守早稻田 Primo 的 `robots.txt`：直接请求只使用允许的 `/discovery/browse` 与 `/discovery/fulldisplay` 页面，未直接访问禁止的 `/discovery/search` 或 `/primaws` 接口；请求间隔 10 秒。用“請求記号浏览”枚举 ヤ09 的 1,093 条与 文庫31 E1426–E1611 的 168 条；对文庫31 的 154 条候选逐条读取 Primo 馆藏详情，另 14 条已在库。用 Japan Search 公共 API 的 `scroll` 接口取回 2,741 条 ヤ09 卷级元数据（其中早稻田 2,735 条），用于补入责任者、主题/丛书、形态与 PDF 文件数。最终排除已收录 142 条（ヤ09 128、文庫31 14）、非医学 14 条（《环机》及梅品、花彙、草木圖説、博物新編、古今智惠枕等）、兽医 2 条（《馬經大全》）、1931 年及以后现代版权书 279 条（ヤ09），新增 824 条。原始抓取与匹配数据位于 `.tools/waseda-research/`，生成脚本为 `../.tools/generate_waseda.py`，输出 `src/data/waseda-books.ts`（824 条）。
- **柏林国立图书馆书目采集**：使用该馆官方 OAI-PMH（`https://oai.sbb.berlin/oai`）的 `medizin` 集合，先抓取 3,194 条 `oai_dc` 记录（其中东亚馆藏 924 条），按 SBB resolver 排除已收录的 81 条；对 843 个唯一 PPN 逐条调用 `GetRecord&metadataPrefix=mets`，流式读取响应前部的 MODS 详目（约 6 KB，不读取完整影像清单），解析题名、责任者角色、年代、形态、馆藏号与授权。请求间隔约 0.18 秒，843 条全部成功。医学筛选结合题名、馆藏 `genre`（如 Veterinary medicine、Apotropaic healing、Gynecology、Materia medica）与个别存疑条目的页面影像判读，并对纯符咒/占卜/宗教科仪/历书/音乐等作排除。原始抓取、MODS 与排除清单位于 `.tools/sbb-research/`，生成脚本为 `../.tools/generate_sbb.py`，输出 `src/data/sbb-books.ts`（753 条）。

## 本地开发

本机 Node.js 24 位于上级目录 `.tools/bin`：

```sh
cd medical-portal
export PATH="$(cd .. && pwd)/.tools/bin:$PATH"
npm install
npm run dev        # http://localhost:4321
npm test           # 临床公式单元测试
npm run build      # 输出静态站点到 dist/
npm run preview    # 预览生产构建
npm run verify     # 单元测试 + Astro 类型检查 + 生产构建
```

## 修改内容

| 想修改的内容 | 文件 |
| --- | --- |
| 站名、作者名、角色、简介、导航 | `src/data/site.ts` |
| 图书数据、原藏馆字段与馆藏统计函数 | `src/data/books.ts` |
| 图书卡片（多馆原藏展示、筛选数据） | `src/components/BookCard.astro` |
| 中医古籍一级目录 | `src/pages/classics/index.astro` |
| 西医书籍一级目录 | `src/pages/western/index.astro` |
| 医学图书总览 | `src/pages/books/index.astro` |
| 指南共识一级目录 | `src/pages/guidelines/index.astro` |
| 肿瘤指南与开放获取更新（15 条，CSCO 9 条免费全文） | `src/data/oncology-guidelines.ts` |
| 肿瘤界近三年完整中文指南与共识（72 条） | `src/data/zhongliujie-guidelines.ts` |
| 湖南药事服务网近三年完整中文指南与共识（234 条） | `src/data/hunan-guidelines.ts` |
| 书格新增医籍（37 部中的 30 部） | `src/data/shuge-books.ts` |
| 早期海外馆藏医籍（225 部） | `src/data/zysj-books.ts` |
| 早稻田新增医学古籍（824 部，自动生成） | `src/data/waseda-books.ts` |
| 早稻田书目采集/生成脚本 | `../.tools/generate_waseda.py` |
| 柏林国立图书馆新增医学古籍（753 部，自动生成） | `src/data/sbb-books.ts` |
| 柏林书目采集/筛选/生成脚本 | `../.tools/generate_sbb.py` |
| 柏林 OAI/MODS 原始数据与排除清单 | `../.tools/sbb-research/` |
| 指南目录 | `src/data/guidelines.ts` |
| 医学视听（高校公开课程） | `src/data/videos.ts` |
| 规培资源（培训内容与操作视频） | `src/data/residency.ts` |
| 规培资源一级目录 | `src/pages/residency/index.astro` |
| 个人作品分类与条目 | `src/data/works.ts` |
| 临床工具字段、公式、参考依据 | `src/scripts/tools.js` |
| 肿瘤评估工具字段、公式、参考依据（8 个） | `src/scripts/oncology-tools.js` |
| 营养与衰弱工具：MNA-SF、FRAIL | `src/scripts/nutrition-tools.js` |
| 公式测试 | `tests/tools.test.mjs` |
| 规培资源数量、来源与访问方式测试 | `tests/residency.test.mjs` |
| 站点品牌、导航与图书馆藏测试 | `tests/site.test.mjs`、`tests/resources.test.mjs` |
| 构建后标题、canonical、OG 与 sitemap 校验 | `scripts/check-dist.mjs` |
| 移动端全屏导航抽屉 | `src/components/SiteHeader.astro` |
| 手机端每页条数、回到顶部与视口设置 | `src/scripts/catalog.js`、`src/layouts/BaseLayout.astro` |
| 颜色、间距、响应式样式 | `src/styles/global.css` |

站点作者为刘平庄，广州医科大学附属中医医院（广州市中医医院、广州市针灸医院）肿瘤中心副主任中医师，广州中医药大学中西医结合专业硕士生导师、广州医科大学中西医临床学院副教授。作者业余时间手工搭建并维护本站，用来记录零散但有用的医学资源，也希望能帮助更多医学爱好者学习。专业资料可核对医院官方专家页与百度健康医生主页；本站不包含任何虚构的学术成果或患者数据。

## 内容与版权原则

- 现代医学图书只链接开放许可或合法免费平台，不转存侵权 PDF；古籍为公版文献，但版本文字可能存在差异。
- 早稻田大学 ヤ09 中 1931 年及以后的现代版权著作不纳入本电子书库（共 279 条）；早稻田新增条目以公版古籍为主，部分仅有馆藏目录级简介，完整著录与在线影像以 Primo 原记录为准。
- 柏林国立图书馆条目依原馆公开元数据收录，包含 20 世纪写本、印本；授权状态区分 Public Domain Mark 1.0、CC BY-NC-SA 4.0 与未标注（共 451 / 2 / 300 条），具体使用与再发布以原馆页面为准。不同图书馆所藏的同一著作全部保留并各用本馆链接，仅避免同一图书馆同一馆藏记录的重复。
- 指南只索引题名、机构、摘要和官方/DOI 入口；摘要为中性介绍，不替代原文。
- 指南条目只索引题名、机构、摘要与公开全文入口。CSCO 条目包括 9 条 PMC 英文全文或更新；另有 24 条 CSCO 专家委员会的中文全文通过肿瘤界或湖南药事服务网全文页索引，CSCO 中文专著版不在本目录收录范围。本站不收录任何商城页面或付费入口。
- 医学视听只索引课程本身可完整免费学习、且课程页面没有付费认证或付费升级项目的官方公开课程；凡有收费课程、付费会员、认证证书或其他付费项目的课程均不收录。本站不下载、不转存、不嵌入受版权保护的视频。
- 规培资源只索引国家卫生健康委、国家中医药管理局、中国医师协会、教学医院及人民卫生出版社电子音像出版社官方账号的公开页面、公开 PDF 和公开视频，不转存文件、不下载或搬运视频；政策、标准与指南会修订，具体内容以发布机构最新版本和所在培训基地现行规范为准。
- 工具为纯前端计算，结果仅供学习、教学与临床沟通辅助，不构成医嘱。完整声明见网站“关于本站”。
- 肿瘤评估工具（Calvert 卡铂剂量、ECOG、Khorana、MASCC、ALBI、Child-Pugh、IPI、D'Amico）仅供教学、风险分层与临床沟通参考，不构成化疗、抗凝或其他个体化治疗处方；实际诊疗须由肿瘤专科医生、药师与多学科团队结合原始病历和现行规范判断。

## 部署到 Cloudflare Pages

### 方式 A：Cloudflare Dashboard 连接 GitHub（推荐）

1. 将本目录推送到 GitHub 仓库（建议 Public，便于免费构建）。
2. 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，选择仓库。
3. Framework preset 选择 **Astro**；Build command `npm run build`；Build output directory `dist`；Node.js 版本可设置环境变量 `NODE_VERSION=24`。
4. 保存并部署，获得 `https://<项目名>.pages.dev`。
5. 将项目名、正式域名与 `SITE_URL` 更新到 `astro.config.mjs`、`public/robots.txt` 和 GitHub 仓库变量。

### 方式 B：本地 Wrangler 直接上传

```sh
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name qingnang-medical
```

### 方式 C：GitHub Actions 自动部署

仓库包含可直接启用的工作流示例 [`docs/github-actions-deploy.example.yml`](docs/github-actions-deploy.example.yml)。将它复制为 `.github/workflows/deploy.yml`（或在 GitHub 网页中创建），并确保推送令牌具有 `workflow` 权限。然后在 GitHub 仓库 Settings → Secrets and variables → Actions 中添加：

- `CLOUDFLARE_API_TOKEN`：Cloudflare API Token，权限至少为 Account → Cloudflare Pages → Edit。
- `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 账户 ID。
- 可选变量 `SITE_URL`：正式站点地址。

推送到 `main` 后会自动测试、构建并部署。

### 自定义域名

- 在 Cloudflare Pages 项目 → Custom domains 中添加 `www.qncc.net`。
- 若 `qncc.net` 托管在 Cloudflare，按提示添加 DNS 记录即可；若域名/DNS 在外部注册商，请在注册商处把 `www` 设为 CNAME，指向 `qingnang-medical.pages.dev`，并等待证书签发。
- `www.qncc.net` 已接入 Cloudflare Pages 并启用 HTTPS；裸域 `qncc.net` 通过西部数码免费 URL 转发指向 `https://www.qncc.net`（HTTP 301）。西部数码免费转发不提供裸域 HTTPS，因此对外入口以 `https://www.qncc.net/` 为准。
- 站点默认将 canonical、OG、sitemap 与 robots 指向 `https://www.qncc.net`，因此自定义域名生效后再对外发布这个地址；`qingnang-medical.pages.dev` 仅作为当前部署与回退入口。
- 上线后可用以下命令核对 DNS、canonical 与 sitemap：

```sh
dig +short www.qncc.net
curl -s https://www.qncc.net/ | grep -E 'canonical|og:url'
curl -s https://www.qncc.net/robots.txt
```

## 开源与致谢

模板调研对比了 GitHub 上持续维护的 AstroPaper、AstroWind、Starlight、Hugo Blox 等项目；医学垂类模板多为低星诊所预约页，不适合长期内容站点。最终采用 Astro 框架自行实现中式整合医学设计，未直接复制第三方主题代码或素材。

第三方教材、指南、视频与古籍版权归原权利人所有；本站仅提供合规导航与原创摘要。代码可自由用于个人学习与非商业部署，正式公开上线前请按实际用途确认许可与署名。
