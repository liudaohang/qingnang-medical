# 青囊传承 · 中西医结合医学个人综合网站

一个免费、静态、可长期维护的中文医学个人门户：**中文中医古籍 / 中文指南共识 / 临床计算工具 / 规培资源 / 医学视听 / 个人作品**。公开目录只收中文目标语料，简体和繁体均保留，不收录英文书籍或英文文件。

采用 Astro 7 静态生成，不依赖数据库或服务器，适合直接部署到 **Cloudflare Pages 免费套餐**。设计语言为宣纸底色、松柏墨绿、朱砂印章与宋体标题，无外部字体、图片 CDN 或统计脚本。

## 线上地址

- **正式网站**：<https://www.qncc.net/>（Cloudflare Pages 自定义域名已验证，HTTPS 已启用）
- **Cloudflare Pages 地址**：<https://qingnang-medical.pages.dev/>
- **GitHub 仓库**：<https://github.com/liudaohang/qingnang-medical>
- **Cloudflare Pages 项目**：`qingnang-medical`（Direct Upload，由 Wrangler 部署）

当前版本于 2026-12-29 更新；此前完成站点更名（青囊传承）、`www.qncc.net` 元数据切换、移动端优先改版与内容扩充；医学视听为 3 门全免费公开课程，规培资源精简为 49 项实用培训课程与操作视频。公开目录现为**只收中文的中医古籍与中文指南**：图书 1,281 条（文言文 1,280、中文 1；不再收录 18 部英文教材及全部日文／汉文、德文条目），指南 315 部（全部中文；不再收录英文原文、英文解读和国际英文版），工具 25 个、视听 3 门、规培 49 项、作品 4 项，本地搜索索引共 1,677 条。美国国会图书馆 64 条原只链接首卷或首叶，现已按原馆 API 展开完整卷册总览：990 个卷册单元、42,127 页；33 条全部 501 卷可下载整册 PDF，另 31 条无整册 PDF，逐页列出 489 个卷册、20,585 页全分辨率影像。本轮新增庆应义塾大学图书馆富士川文庫（古医書コレクション）的39册汉字医籍：《吴氏重订本草纲目》清顺治十二年（1655）大和堂藏版唐本34册、《中藏经（附内昭法）》3册、《精校扁鹊心书（附神方）》2册，逐册链接原馆PDF，仅限研究阅览。本轮新增韩国国家图书馆扫描、经 Wikimedia Commons 公版开放的 34 册中文医籍：许浚《东医宝鉴》1613 年内医院木活字初刊本 25 册（五台山史库本，3,148 页）、康命吉《济众新编》1799 年木版本 5 册（八卷五册，633 页）及官修《乡药集成方》1942 年杏林书院刊本 4 册（原书 1433 年成书，本次为 1942 年版本，793 页）。此前按书格医学目录存储清单新增了 30 册中文古籍。墨尔本大学图书馆 Thomas Chong Collection 新增 28 册中文医籍，包括《医林改错》《温热经纬》《王氏医案》《医案续编》《随息居饮食谱》《随息居霍乱论》《校正增图东医宝鉴》16册、《医书八种》2册及《马培之先生评外科症治全生》，全部指向原馆公开 PDF。不列颠哥伦比亚大学图书馆（UBC Library）Open Collections 新增 7 册中文医籍，包括庞镜塘旧藏明正德五年张世贤注《图注八十一难经》4 册、梁氏中医旧藏《种福堂续选临证指南》2 册与《理瀹骈文摘要》1 册，均提供整册 PDF 下载（研究阅览用途）。逐条探测当时站内渲染的 2,158 个外部链接：修复无响应、403 与空白页，国会图书馆 64 条改为原馆 `tile.loc.gov` 直链，哈佛《素问》改用 Wikimedia Commons 上哈佛燕京扫描的分册 PDF，NGSP 与卡铂工具来源改用可核验的替代地址。站内搜索索引改为独立 JSON 异步加载，页面 HTML 从 3.17 MB 降至约 12 KB，并修复客户端脚本错误。项目当前未在 Cloudflare Dashboard 中连接 Git 自动构建，修改后运行 `npm run verify && npm run deploy` 发布。

## 界面预览

以下截图来自本项目的真实 Chrome 渲染，保存在 `docs/screenshots/`：

| 首页 | 临床工具实测 |
| --- | --- |
| ![首页](docs/screenshots/home-hero.png) | ![eGFR 工具](docs/screenshots/tool-egfr.png) |

更多截图：`classics.png`、`classics-harvard.png`、`western.png`、`books.png`、`books-shuge.png`、`books-baoying.png`、`books-waseda.png`、`books-sbb.png`、`books-bencao.png`、`books-medical-humanities.png`、`books-overseas.png`、`guidelines.png`、`guidelines-hnys.png`、`guidelines-zhongliujie.png`、`guidelines-oncology.png`、`guidelines-csco.png`、`tools.png`、`tools-oncology.png`、`tools-nutrition.png`、`videos.png`、`videos-tcm.png`、`residency.png`、`residency-glmu.png`、`residency-videos.png`、`residency-downloads.png`、`home-directories.png`、`home-videos.png`、`works.png`、`search.png`、`home-tablet-portrait.png`、`mobile-home.png`、`mobile-menu.png`、`mobile-egfr.png`、`mobile-classics.png`、`mobile-western.png`、`mobile-residency.png`、`mobile-videos.png`、`mobile-books.png`、`mobile-guidelines.png`、`mobile-guidelines-hnys.png`、`mobile-guidelines-zhongliujie.png`。手机端展示 960px 全屏导航与 390×844 视口下的阅读效果。

## 内容规模

- **1,281 部中文中医古籍影印本**（公开书库只保留中文目标语种，简体和繁体均保留；其中文言文 1,280 条、中文 1 条。分类：中医经典 158、临证各科 895、本草与食疗 173、医史与人文 55）：
  - **中文目标过滤**：公开导出层只保留 `language` 为“文言文”或“中文”且通过下载条件核验的古籍。原导出中的 18 部英文现代教材与参考书（OpenStax 5、OpenRN 10、NCBI Bookshelf 3）、562 条日文／汉文早稻田新增书目、7 条柏林日文／汉文、3 条巴伐利亚日文／汉文及 1 部德文《医学漫画史》不再公开；另发现 2 件柏林馆 MODS 误标为汉文的 Christian Mentzel 德文本草写本，按题名与责任者人工排除。共移除 593 条，原始采集记录只作审计存档，不进入公开书库、搜索、页面计数或馆藏统计。
  - **书名、封面与下载**：每本书的卡片顶部均有以书名为主题的题名封面，下载入口和原藏机构逐条标明；不收录纯文本网页、仅有在线浏览而无下载的条目、单页图像或外文书目。书格影印 66 条，海外馆藏 1,215 条。
  - **书格影印医籍 66 条**：均为中文古籍，含文言文 65 条、中文 1 条。早期 36 条链接书格官方详情页，页面提供高清 PDF 下载入口；本轮新增 30 条为书格医学目录存储清单里的整本 PDF 直链。新增涵盖《仲景全书》二十六卷、《伤寒总病论》《伤寒直解》《伤科补要》《全婴要览》《医学心悟》《医学纲目》《医学统宗》《十四经穴歌》《千金翼方》《图像本草蒙筌》《幼幼新书》《新刊补注释文黄帝内经素问》《新刊补注铜人腧穴针灸图经》《新刻太乙仙制本草药性大全》《新锲药性会元》两种版本、《易筋经外经图说》《本草汇》《求嗣捷径简易全书》《洪氏集验方》《石山医案》《绍兴本草图画》《经效产宝》《重刻太平惠民和剂局方》《野菜谱》《针灸甲乙经》《食品集》《黄帝素问灵枢经》《黄帝蝦蟇经》等。
  - **韩国国家图书馆 34 册（本轮新增）**：从该馆官方数字藏品《传染病与朝鲜的医书》核实馆藏与典籍信息，并在该馆扫描的 Wikimedia Commons 文件批次中逐册核对。①《东医宝鉴》25 册，许浚奉敕撰，1613 年朝鲜内医院木活字初刊本，五台山史库本，25 卷 25 册，Commons 组合 `CNTS-00047967907`，25 个 PDF 合计 3,148 页、约 969,946,404 字节；②《济众新编》5 册，康命吉奉敕编，1799 年木版本，8 卷 5 册，组合 `CNTS-00047978221`，5 个 PDF 合计 633 页、约 157,101,775 字节；③《乡药集成方》4 册，1942 年杏林书院刊本，原书 1433 年成书，组合 `CNTS-00047980369`，4 个 PDF 合计 793 页、约 386,921,974 字节。三套均为连续性分册（1–25、1–5、1–4），无缺号。Commons 文件由 Wmr-bot 于 2025 年从韩国国家图书馆数字馆藏开放上传，文件标注 `Credit: National Digital Library of Korea`、`Public domain`、`PD-South Korea`、`PD-scan (PD-South Korea)`；每条直接链接 upload.wikimedia.org 的原始 PDF，不转存。抽样分册已用 HTTP Range 核验 `%PDF-`；全部 34 条以 Commons API 的 MIME、字节数、SHA-1、页数建档，并检查三套及《方药合编》代表性内页为汉字正文。官方 `viewer.nl.go.kr` 自助阅览端在本网络返回 417，故不假称官方直下入口，而注明来自 Commons 镜像。
  - **庆应义塾大学图书馆 39 册（本轮新增）**：庆应义塾大学媒体中心数字馆藏（Keio D Collections）的富士川文庫（古医書コレクション，旧藏医史学家富士川游，信浓町媒体中心藏）公开997册数字图像并提供整本PDF。逐项核对官方IIIF manifest的题名、注记“唐本”、卷册、画布页数和原馆PDF链接后选入三套完整中国版本：①《吴氏重订本草纲目》34册，馆藏著录“刊･和 大和堂藏版 順治12(1655)刊 唐本”，34个PDF合计3,390画布；清吴毓昌重订，底本为明李时珍《本草纲目》。②《中藏经（附内昭法）》3册，馆藏著录“重刊 和 帙入 唐本”，每册22画布，共66画布；原馆题名用“昭”，站内不擅改。③《扁鹊心书（古神医卢人扁鹊传，附神方，外题精校扁鹊心书）》2册，馆藏著录“刊･和 帙入 唐本”，37与27画布，共64画布。原馆页面明确提供整本PDF下载，但版权条款声明网站数字内容归庆应所有，未经许可禁止复制、转载、再发布或制作近似复制品；故39条全部用 `research-access`（研究阅览免费），不标公版开放。抽查三套的首册PDF均返回 `application/pdf`、`Accept-Ranges: bytes` 与 `%PDF-` 头。
  - **早稻田大学图书馆 144 条**：早期中文馆藏 144 条，保持文言文标注，明确带 PDF（合计 592 个）；新增的 562 条标注为日文／汉文，按只收中文的规则全部不公开。
  - **柏林国立图书馆 825 条**：早期中文馆藏 81 条；新增原始 753 条中，746 条标注文言文、7 条标注日文／汉文，另有 2 件原馆误标的德文写本，公开保留 744 条新增与 81 条早期共 825 条。原馆提供整册 PDF / ZIP 下载。
  - **美国国会图书馆 64 条｜已改为完整卷册总览**：含《本草纲目》《本草汇言》原 2 条及《重修政和经史证类备用本草》多种刻本、《世医得效方》《黄帝内经素问》《巢氏病源》《温病条辨》《丹溪心法》《外科大成》《审视瑶函》《伤寒论翼》等新增 62 条。原做法只用原馆 tile.loc.gov 直链，33 条跳到第 1 卷 PDF、31 条跳到第 1 卷首叶 JPEG；现已逐条取原馆书目 JSON 的完整 `resources` 清单，写入 `src/data/loc-volumes.ts`：64 个书目共 **990 个数字卷册单元、42,127 页影像**。其中 33 个书目的全部 **501 个卷册** 都有 `resources[].pdf`，每个整册 PDF 直接列出；其余 31 个书目没有整册 PDF，全部 **489 个卷册、20,585 页**逐页保存全分辨率 JPEG 直链并提供原馆逐页阅读器，不用首叶冒充全书。书籍仍为 64 条、不增加重复书目卡片；各条新增 `volumesUrl` 指向 `/books/loc/<pid>/` 的卷册总览，`book.url` 保留原馆首文件便于审计，`summary`、`format` 与卡片按钮同步改为“查看全部 N 个卷册”。《卷首／总目》《补遗》《附录》按原馆数字对象实际列出，数量可多于正文卷数。每条仍为中文古籍，站内只导航原馆文件，不转存。
  - **巴伐利亚国立图书馆 73 册**：来源为该馆 Digitale Sammlungen Ostasien。原始 76 条中 73 条为文言文，保留《薛氏医按》4 函、《本草求真》11 册、《芥子园重订本草纲目》8 册、《本草纲目》1826 年刻本 13 册、《景岳全书》9 册、《赤水玄珠》6 册、《名医类案》4 册及《食物本草会纂》《医学纂要》《信验方》等；3 条日文／汉文（《产科发蒙》《温泉小言》《神遗方》）不公开。每册原馆页面提供 PDF 下载，授权以原馆公版标记或 NoC-NC（非商业用途）为准。
  - **哈佛大学图书馆 1 条**：《重广补注黄帝内经素问》。原馆 CURIOSity 在本地区返回 403，现改链 Wikimedia Commons 的《重廣補註黄帝内經素問》分类，其中有哈佛燕京图书馆扫描的 62 个 PDF 文件、51 个分册（册次 11–61），可按册下载；来源标注仍保留哈佛大学图书馆。
  - **墨尔本大学图书馆 28 册**：来源为 Minerva Access 的 Thomas Chong Collection（馆藏集 11343/356851）。该集合记载 541 册古典中文藏书，其中数字化并公开的医学相关条目 42 条；逐条核对原馆 `dc.language=Chinese`、开放获取状态、公版声明与 ORIGINAL 附件后，选入纯中医著作及分册 28 条：东医宝鉴 16 册、温热经纬 4 册、王氏医案／医案续编 2 册、医书八种 2 册、随息居饮食谱 1 册、随息居霍乱论 1 册、医林改错 1 册、马培之先生评外科症治全生 1 册。每册为 1 个原馆 PDF，28 个文件合计约 733 MB；链接为 DSpace 公开 bitstream 内容地址，逐一以 Range 请求验证 206 响应与 `%PDF-` 文件头。另有 14 条数字化条目属于近代西医东渐译著、西医妇科或普通科学图册，保留在馆方原目录而不混入中医古籍。
  - **不列颠哥伦比亚大学图书馆 7 册**：来自 UBC Library Open Collections 的 Chinese Rare Books 中文善本专藏。该专藏公开 585 套，以「子部—医家类」等中医分类及 Medicine, Chinese 主题、题名逐条检索，确认 7 套医学影像。选入《图注八十一难经》4 册（明正德五年张世贤注刻本，庞镜塘旧藏 Pang Jingtang Collection，Asian Rare-4 no.92；原馆注记卷二首叶残缺）、《种福堂续选临证指南》2 册（清末刻本，梁氏中医藏书 Leung Collection of Traditional Chinese Medicine，Asian Rare-5 no.167）与《理瀹骈文摘要》1 册（清光绪十三年融经馆刻本，同为梁氏旧藏，Asian Rare-5 no.111）。每册在原馆页面有「下载为 PDF」整册下载选项；从实际 Chrome 下载确认了官方 URL 为 `https://open.library.ubc.ca/media/download/pdf/chineserare/<item-id>/0`，并完整下载 1 个文件验证 `%PDF-` 头与文件大小（261,653,157 字节）。UBC 声明数字影像仅限研究与参考，未经 UBC Digitization Centre 许可不得出版、复制或另作他用；因此 `licenseType` 为 `research-access`，标签「研究阅览免费」，不标为开放许可或公版再发布授权。
  - 馆藏机构统计（按书目条目、纳入书格页面标注的原藏馆，一条可对应多个馆）：柏林国立图书馆 826、早稻田大学图书馆 144、巴伐利亚国立图书馆 73、美国国会图书馆 67、庆应义塾大学图书馆 40（39 条直接数字馆藏来源 + 1 条书格旧页标注）、韩国国家图书馆 35（34 条直接扫描来源 + 1 条书格旧页标注）、墨尔本大学图书馆 28、日本内阁文库 12、不列颠哥伦比亚大学图书馆 8、京都大学图书馆 5、台北故宫博物院 5、哈佛大学图书馆 4、宫内厅书陵部 4、台北国家图书馆 2、香港中文大学图书馆 2，另有南京图书馆、南京中医药大学图书馆、普林斯顿大学图书馆、中国国家图书馆、东京国立博物馆、甘肃省图书馆、荷兰国立世界文化博物馆各 1 条，共 22 家；馆藏标注合计 1,262 条。
- **25 个临床工具**：BMI、BSA、CKD-EPI 2021 eGFR、Cockcroft-Gault、CHA₂DS₂-VASc、HAS-BLED、CURB-65、qSOFA、GCS、HbA1c、血糖、肌酐、白蛋白校正血钙、血浆渗透压、Bazett/Fridericia QTc，肿瘤评估 8 个，以及营养与衰弱 2 个。界面、说明与计算结果均为中文；其中的学术文献引用用于溯源，不等同于公开目录收录英文图书或指南。
- **315 部中文指南与共识**：全部 `language` 为中文，简体和繁体均收；中国 314 部、国际中文版 1 部（WHO 虫媒病毒疾病临床管理指南中文全文），肿瘤方向 110 部，覆盖 23 个专科方向。中文全文共 306 条：肿瘤界 72 条、湖南药事服务网 234 条；另有 8 条中文 DOI 入口与 1 条中文期刊全文。原目录中的 29 条英文指南（WHO、NICE、KDIGO、ADA、GINA、GOLD、ESC、ACC/AHA、USPSTF、CSCO 英文期刊与解读、ASCO、ESMO、NCCN）不再进入公开目录、搜索和统计。
- **3 门全免费医学视听课程**：全部来自中国大学MOOC，为南京医科大学《外科学总论》《护理学基础01》和南京中医药大学《伤寒论》。只保留课程本身可完整免费学习、且课程页面没有付费认证或付费升级项目的课程；已剔除全部学堂在线课程（均有付费认证），以及其他 15 门带付费认证项目的课程。全部课程与页面均以中文为目标语种。
- **49 项规培视频资源**：只保留看得见、学得到的干货，不单列管理办法、招生考核、基地标准、工作指南等管理文件，全部为在线视频，均为中文。**培训课程 4 门**：北京协和医院 × 中国医学论坛报《协和医患沟通小剧场（1）》（壹生），以及四川大学华西医院毕业后培训部公开的《住院医师培训期间的科研训练》《住院医师培训与医学生职业规划》《医学生到医生的成长蜕变》。**操作视频 45 个**：桂林医科大学临床医学院教学资源库 30 个、人民卫生出版社电子音像出版社官方账号 15 个。原 9 条独立管理文件已从规培栏目移除。
- **5 类个人作品、4 个数字项目**：临床札记、科普文章、学术研究、教学分享、数字项目；当前公开知识站、中医古籍馆藏目录、临床指南与共识全文索引、临床计算与肿瘤评估工具集，不虚构履历或成果。
- **全站本地搜索（1,677 条）**：只索引公开中文目录，包括中文古籍 1,281 条、中文指南 315 部、工具 25 个、规培 49 项、视听 3 门、作品 4 项；图书索引保留题名、作者、摘要、馆藏主题/丛书、馆藏机构与 `keywords` 关联词。搜索页 HTML 约 12 KB，完整索引在页面可交互后从 `/search-index.json` 异步载入；空查询不渲染全部结果，结果按题名匹配度排序，并显示加载、无结果与失败提示。已修复旧版将 1.44 MB JSON 内联在页首导致慢网络下页面与脚本长时间无法就绪的问题。
- **中文古籍来源与学科筛选**：中医古籍页可按学科、书名/作者/馆藏检索，并按“书格影印 / 海外馆藏”与“原藏机构”筛选；中文医籍总览仅显示实际存在的 4 类学科。全库 1,281 条，桌面端每页显示 60 条、手机端每页显示 24 条，可使用“加载更多”按页展开；筛选作用于导出后的全库。原藏机构按书格页面标注与各馆直接来源逐馆统计；每条古籍均有题名封面和通往可下载来源的入口。
- **中文古籍数据筛选与原始目录**：`src/data/books.ts` 在导出前校验下载能力并仅保留文言文/中文、剔除外文与两件误标德文写本，并接入 `src/data/melbourne-books.ts` 的 28 条墨尔本大学中文医籍、`src/data/ubc-books.ts` 的 7 条 UBC 中文医籍、`src/data/shuge-storage-books.ts` 的 30 条书格存储中文医籍、`src/data/korea-nlk-books.ts` 的 34 条韩国国家图书馆中文医籍及 `src/data/keio-fujikawa-books.ts` 的 39 条庆应义塾大学富士川文庫医籍；`src/data/guidelines.ts` 的 `allGuidelines` 保留原始中英文记录，公开 `guidelines` 只导出中文。原始采集结果留在对应数据文件中作审计；导出 `books` 只保留可下载且经核对的中文目标来源，并在卡片上统一显示下载入口。墨尔本 28 条逐条核对 DSpace 条目的语言、开放获取、公版权利声明及单个 PDF 附件；可下载来源的判定为：书格提供 PDF 下载入口、早稻田馆藏明确带有 PDF 文件、柏林原馆提供整册 PDF / ZIP、巴伐利亚国立图书馆逐册提供 PDF、美国国会图书馆提供原馆直链 PDF 或高清影像、哈佛大学图书馆的扫描件由 Wikimedia Commons 提供分册 PDF。

- **移动端阅读优化**：960px 以下使用全屏导航抽屉，避免顶部横向滚动导航；961–1120px 采用紧凑桌面导航并隐藏重复的“临床工具”按钮，确保 8 个一级目录单行显示；手机端筛选标签改为横向滑动条，长书目首屏仅展开 24 条；首页移除装饰性右侧卡片、栏目卡片改为双列，正文和表单字号适配触屏，输入控件使用 16px 字号避免 iOS 自动放大；固定“返回顶部”按钮适配安全区。桌面端保留完整多栏导航与宽屏布局。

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
| 医学图书总览 | `src/pages/books/index.astro` |
| 指南共识一级目录 | `src/pages/guidelines/index.astro` |
| 原始肿瘤/国际指南（15 条英文记录，不进入公开目录） | `src/data/oncology-guidelines.ts` |
| 肿瘤界近三年完整中文指南与共识（72 条） | `src/data/zhongliujie-guidelines.ts` |
| 湖南药事服务网近三年完整中文指南与共识（234 条） | `src/data/hunan-guidelines.ts` |
| 书格早期新增医籍原始记录（30 部，其中 1 部德文不公开；公开 36 条） | `src/data/shuge-books.ts` |
| 书格医学目录存储清单新增30条中文医籍（整本 PDF 直链，不转存） | `src/data/shuge-storage-books.ts` |
| 韩国国家图书馆数字馆藏中文医籍（34 册，Wikimedia Commons 公版 PDF） | `src/data/korea-nlk-books.ts` |
| 庆应义塾大学图书馆富士川文庫医籍（39 册，原馆 PDF，研究阅览） | `src/data/keio-fujikawa-books.ts` |
| 早期海外馆藏医籍（225 部） | `src/data/zysj-books.ts` |
| 早稻田新增医学古籍原始目录（824 部，均为日文／汉文，公开 0 条） | `src/data/waseda-books.ts` |
| 早稻田书目采集/生成脚本 | `../.tools/generate_waseda.py` |
| 柏林国立图书馆新增医学古籍（753 部原始，公开 744 条中文） | `src/data/sbb-books.ts` |
| 美国国会图书馆新增可下载善本（62 条） | `src/data/loc-extra-books.ts` |
| 美国国会图书馆 64 个书目的完整卷册／页图清单（990 个卷册；由官方 API 生成） | `src/data/loc-volumes.ts` |
| 美国国会图书馆站内卷册总览（64 个静态页） | `src/pages/books/loc/[pid].astro` |
| 墨尔本大学 Thomas Chong Collection 可下载中文医籍（新增 28 条） | `src/data/melbourne-books.ts` |
| 不列颠哥伦比亚大学图书馆 UBC Open Collections 中文医籍（新增 7 条，研究阅览） | `src/data/ubc-books.ts` |
| 巴伐利亚国立图书馆可下载中医古籍（76 册原始，公开 73 册中文） | `src/data/bayerische-books.ts` |
| 柏林书目采集/筛选/生成脚本 | `../.tools/generate_sbb.py` |
| 柏林 OAI/MODS 原始数据与排除清单 | `../.tools/sbb-research/` |
| 指南目录 | `src/data/guidelines.ts` |
| 医学视听（高校公开课程） | `src/data/videos.ts` |
| 规培视频（培训课程与操作视频） | `src/data/residency.ts` |
| 规培资源一级目录 | `src/pages/residency/index.astro` |
| 个人作品分类与条目 | `src/data/works.ts` |
| 临床工具字段、公式、参考依据 | `src/scripts/tools.js` |
| 肿瘤评估工具字段、公式、参考依据（8 个） | `src/scripts/oncology-tools.js` |
| 营养与衰弱工具：MNA-SF、FRAIL | `src/scripts/nutrition-tools.js` |
| 公式测试 | `tests/tools.test.mjs` |
| 规培资源数量、来源与访问方式测试 | `tests/residency.test.mjs` |
| 站点品牌、导航与图书馆藏测试 | `tests/site.test.mjs`、`tests/resources.test.mjs` |
| 搜索索引构建与查询测试 | `src/scripts/search-index.js`、`tests/search.test.mjs` |
| 异步搜索索引输出接口 | `src/pages/search-index.json.ts` |
| 失效外链替代地址回归测试 | `tests/link-fixes.test.mjs` |
| 墨尔本大学新增条目、来源与简繁检索测试 | `tests/melbourne.test.mjs` |
| UBC 新增条目、旧藏归属、研究阅览许可与检索测试 | `tests/ubc.test.mjs` |
| 书格存储新增条目、直链路径、馆藏与简繁检索测试 | `tests/shuge-storage.test.mjs` |
| 韩国国家图书馆新增条目、三套完整性、页数、许可与简繁韩检索测试 | `tests/korea-nlk.test.mjs` |
| 庆应义塾大学富士川文庫条目、卷册页数、研究阅览许可与简繁检索测试 | `tests/keio-fujikawa.test.mjs` |
| 美国国会图书馆 990 个卷册、501 个 PDF、20,585 个影像页直链与书目映射测试 | `tests/loc-volumes.test.mjs` |
| 构建后标题、canonical、OG 与 sitemap 校验 | `scripts/check-dist.mjs` |
| 移动端全屏导航抽屉 | `src/components/SiteHeader.astro` |
| 手机端每页条数、回到顶部与视口设置 | `src/scripts/catalog.js`、`src/layouts/BaseLayout.astro` |
| 颜色、间距、响应式样式 | `src/styles/global.css` |

站点作者为刘平庄，现就职于广州医科大学附属中医医院肿瘤中心。作者业余时间手工搭建并维护本站，用来记录零散但有用的医学资源，也希望能帮助更多医学爱好者学习。专业资料可核对医院官方专家页；本站不包含任何虚构的学术成果或患者数据。

## 内容与版权原则

- 公开书库以中文为目标语种，简体和繁体均收；英文教材、英文图书、英文指南、日文／汉文写本与德文图册不进入公开书库、搜索、计数或馆藏统计。英文 OpenStax、OpenRN、NCBI 等原始记录仅作内部采集存档，不转存其全文。
- 早稻田大学原始目录 824 条均标注日文／汉文，公开目录只保留早期标注文言文的 144 条；其余包括 1931 年前后的日文医书均不因具备 PDF 而绕过语种筛选。
- 柏林国立图书馆原始新增 753 条中公开 744 条中文古籍（7 条日文／汉文除外；另人工排除 2 件原馆误标为文言文的德文写本）；早期中文馆藏 81 条保留。公开条目授权状态为 Public Domain Mark 1.0 450 条、未标注（原馆 free-read）294 条；原本仅有的 2 条 CC BY-NC-SA 4.0 正是被排除的德文写本。具体使用与再发布以原馆页面为准。不同图书馆所藏的同一著作全部保留并各用本馆链接，仅避免同一图书馆同一馆藏记录的重复。
- 书格存储医学目录的 30 条新增记录均从公开 OpenList 接口取得原文件直链，并逐条以 HTTP Range 验证返回 206、`application/pdf` 与 `%PDF-` 文件头。原始目录顶层 79 项展开为 207 个文件（145 PDF、31 JPG、30 TIF、1 TXT），很多是分册、同版不同分辨率或重复版本；只按独立书名或版本建目，同名《新锲药性会元》明万历序刊本与清钞本分别保留。新增条目全部为中文古籍正文，排除日文撰写的《产育全书》《素问记闻》《本草图汇》《本草通串证图》、德文《医学漫画史》及德/拉丁文中世纪手稿《百科手稿包含寓言和医疗绘图》；另按本站不收兽医古籍的既定规则排除《司牧安骥集》。未在文件名明确注明原藏馆的新增条目不强加馆藏归属。
- 庆应义塾大学图书馆的 39 条新增记录来自富士川文庫的官方数字馆藏：题名、刊记、卷册、注记“唐本”、画布页数与原馆PDF地址均据官方IIIF manifest。原馆允许PDF下载但声明网站数字内容版权归庆应所有，禁止未经许可复制、转载、再发布或制作近似复制品；故采用 `research-access` 标签，只链接原馆文件，不归入 `public-domain`、`open` 或公版开放，且不将馆藏题名“内昭法”擅自改作常见他名。
- 韩国国家图书馆的 34 条新增记录采用 Wikimedia Commons 上标注由 National Digital Library of Korea 提供的公版扫描（Public domain、PD-South Korea、PD-scan），34 个 PDF 分为 25／5／4 个连续分册，API元数据 MIME 均为 application/pdf 并带页数、字节数与 SHA-1。扫描直接链接 upload.wikimedia.org，不把 Commons 托管误写成官方直下站。官方馆藏著录将《乡药集成方》此本标为 1942 年杏林书院刊本，故条目与年份明确保留 1942，不冒充 1433 年原刊；《东医宝鉴》为 1613 年内医院初刊五台山史库本，25 卷 25 册。
- 不列颠哥伦比亚大学图书馆 UBC Open Collections 的 7 条中文医籍，系原馆元数据 `FileFormat=application/pdf`、页面提供「下载为 PDF」的公开文件；该馆权利声明仅允许研究与参考，未经 UBC Digitization Centre 许可不得出版、复制或另作他用。故这些条目使用独立的 `research-access` 许可标签「研究阅览免费」，不归入 `public-domain`、`open` 或 `free-read`；本站只链接原馆文件，不转存、不重新发布。原馆页面、条目下载地址、页码、馆藏号和许可提示均逐条写入数据与测试。
- 指南只索引中文题名、机构、摘要和公开全文/官方入口；摘要为中性介绍，不替代原文。公开 315 条全部为中文；英文原文、英文解读与国际英文版共 29 条原始记录不导出。CSCO 相关公开 24 条均为中文全文，经肿瘤界或湖南药事服务网全文页索引；CSCO 英文期刊全文与中文专著版不在公开目录收录范围。本站不收录任何商城页面或付费入口。
- 医学视听只索引课程本身可完整免费学习、且课程页面没有付费认证或付费升级项目的官方公开课程；凡有收费课程、付费会员、认证证书或其他付费项目的课程均不收录。本站不下载、不转存、不嵌入受版权保护的视频。
- 规培资源只索引实用培训课程与临床操作视频，来源为教学医院、高校及人民卫生出版社电子音像出版社官方账号的公开视频页；不单列管理文件或可下载的 PDF、Word 文档，不转存、不下载或搬运视频；临床操作请以所在培训基地现行规范与带教指导为准。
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
