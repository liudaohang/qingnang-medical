# 青囊传承 · 中西医结合医学个人综合网站

一个免费、静态、可长期维护的医学个人门户：**中医古籍 / 西医书籍 / 指南共识 / 临床计算工具 / 规培资源 / 医学视听 / 个人作品**。

采用 Astro 7 静态生成，不依赖数据库或服务器，适合直接部署到 **Cloudflare Pages 免费套餐**。设计语言为宣纸底色、松柏墨绿、朱砂印章与宋体标题，无外部字体、图片 CDN 或统计脚本。

## 线上地址

- **正式网站**：<https://www.qncc.net/>（Cloudflare Pages 自定义域名已验证，HTTPS 已启用）
- **Cloudflare Pages 地址**：<https://qingnang-medical.pages.dev/>
- **GitHub 仓库**：<https://github.com/liudaohang/qingnang-medical>
- **Cloudflare Pages 项目**：`qingnang-medical`（Direct Upload，由 Wrangler 部署）

当前版本于 2026-12-28 完成站点更名（青囊传承）、`www.qncc.net` 元数据切换、移动端优先改版与内容扩充；医学视听为 3 门全免费公开课程，规培资源整理 58 项官方公开资源。中医古籍目录已改为**只收录可下载的馆藏影印本**，为每本书配置题名封面，并移除中国哲学书电子化计划的在线全文、仅有在线浏览的早稻田馆藏及 Wellcome Collection 单页图像。本轮继续检索国外图书馆：新增美国国会图书馆善本 62 条、巴伐利亚国立图书馆医学古籍 76 册，均可从原馆页面下载；项目当前未在 Cloudflare Dashboard 中连接 Git 自动构建，修改后运行 `npm run verify && npm run deploy` 发布。

## 界面预览

以下截图来自本项目的真实 Chrome 渲染，保存在 `docs/screenshots/`：

| 首页 | 临床工具实测 |
| --- | --- |
| ![首页](docs/screenshots/home-hero.png) | ![eGFR 工具](docs/screenshots/tool-egfr.png) |

更多截图：`classics.png`、`classics-harvard.png`、`western.png`、`books.png`、`books-shuge.png`、`books-baoying.png`、`books-waseda.png`、`books-sbb.png`、`books-bencao.png`、`books-medical-humanities.png`、`books-overseas.png`、`guidelines.png`、`guidelines-hnys.png`、`guidelines-zhongliujie.png`、`guidelines-oncology.png`、`guidelines-csco.png`、`tools.png`、`tools-oncology.png`、`tools-nutrition.png`、`videos.png`、`videos-tcm.png`、`residency.png`、`residency-glmu.png`、`residency-videos.png`、`residency-downloads.png`、`home-directories.png`、`home-videos.png`、`works.png`、`search.png`、`home-tablet-portrait.png`、`mobile-home.png`、`mobile-menu.png`、`mobile-egfr.png`、`mobile-classics.png`、`mobile-western.png`、`mobile-residency.png`、`mobile-videos.png`、`mobile-books.png`、`mobile-guidelines.png`、`mobile-guidelines-hnys.png`、`mobile-guidelines-zhongliujie.png`。手机端展示 960px 全屏导航与 390×844 视口下的阅读效果。

## 内容规模

- **1,736 部医学图书与古籍影印本**（18 部现代开放教材与参考书 + 1,718 条可下载中医古籍；全库分类：中医经典 173、临证各科 1,306、本草与食疗 156、医史与人文 83、基础医学 5、临床与护理 8、药理与用药 2、综合参考 3）：
  - 现代开放教材与在线参考书 18 部：OpenStax 5 部、OpenRN 10 部、NCBI Bookshelf 3 部；西医书籍栏目保持不变。
  - **中医古籍只保留可下载的影印本，共 1,718 条**，不收录纯文本网页、仅有在线浏览而无下载的条目或单页图像。每本书的卡片顶部均有以书名为主题的题名封面，下载入口和原藏机构逐条标明。
  - **书格高清影印医籍 37 条**：中医经典 10、临证各科 9、本草与食疗 11、医史与人文 7；均链接书格详情页，页面提供高清 PDF 下载入口。
  - **早稻田大学图书馆 706 条**：早期馆藏 144 条与新增 562 条，全部明确带有 PDF 文件，合计 2,581 个 PDF（早期 592、新增 1,989）；无 PDF 的 262 条未导出。
  - **柏林国立图书馆 834 条**：早期 81 条与新增 753 条，原馆提供整册 PDF / ZIP 下载。
  - **美国国会图书馆 64 条（本轮新增 62 条）**：新增《重修政和经史证类备用本草》多种刻本、《世医得效方》《黄帝内经素问》《巢氏病源》《温病条辨》《丹溪心法》《外科大成》《审视瑶函》《伤寒论翼》《本草纲目》1655 与 1871 年刻本等；含《本草纲目》《本草汇言》原 2 条，均可自国会图书馆条目页逐卷下载。
  - **巴伐利亚国立图书馆 76 册（本轮新增）**：来源为该馆 Digitale Sammlungen Ostasien。含《薛氏医按》4 函、《本草求真》11 册、《芥子园重订本草纲目》8 册、《本草纲目》1826 年刻本 13 册、《景岳全书》9 册、《赤水玄珠》6 册、《名医类案》4 册，以及《食物本草会纂》《医学纂要》《信验方》《黄帝经世素问合编》《伤寒补注精法》《增补万病回春》《本草经疏辑要》《经验奇方》《脉理求真》《种痘新书》《引痘方书》《改良外科图说》《产科发蒙》《雷公药性解撰次》《温泉小言》《神遗方》等。每一数字化分册在馆页均提供 PDF 下载，元数据经 IIIF 清单逐册核对；授权为公版标记或 NoC-NC（非商业用途）等，以原馆为准。
  - **哈佛大学图书馆 1 条**：CURIOSity 藏《重广补注黄帝内经素问》支持 PDF 下载并全文检索。
  - 已移除：中国哲学书电子化计划 6 条在线全文、早稻田大学图书馆 262 条无 PDF 的在线浏览/馆藏目录记录、Wellcome Collection 2 条单页图像。原始采集数据保留作审计存档，网站导出、搜索与统计只使用通过下载筛选且逐条核过的 `books`。
  - 馆藏机构统计（按书目条目、纳入书格页面标注的原藏馆，一条可对应多个馆）：柏林国立图书馆 835、早稻田大学图书馆 706、巴伐利亚国立图书馆 76、美国国会图书馆 67、日本内阁文库 12、京都大学图书馆 5、宫内厅书陵部 4、哈佛大学图书馆 4、台北故宫博物院 4、台北国家图书馆 2、香港中文大学图书馆 2，另有 9 家机构各 1 条，共 20 家；馆藏标注合计 1,726 条。
- **25 个临床工具**：BMI、BSA、CKD-EPI 2021 eGFR、Cockcroft-Gault、CHA₂DS₂-VASc、HAS-BLED、CURB-65、qSOFA、GCS、HbA1c、血糖、肌酐、白蛋白校正血钙、血浆渗透压、Bazett/Fridericia QTc，肿瘤评估 8 个，以及营养与衰弱 2 个：
  - 卡铂 Calvert 剂量、ECOG 体能状态、Khorana 静脉血栓风险、MASCC 发热性中性粒细胞减少风险、ALBI 肝功能分级、Child-Pugh 肝功能分级、IPI 国际预后指数、D'Amico 前列腺癌风险分层。
  - MNA-SF 微型营养评估简表、FRAIL 衰弱量表。
- **344 部指南与共识**：中国 323 部、国际 21 部，肿瘤方向 123 部，覆盖心血管、内分泌与代谢、肾脏、呼吸、神经、精神心理、消化、感染、风湿免疫、血液、骨科、泌尿、外科、麻醉与重症、妇产科、儿科、皮肤、眼科、耳鼻喉、药学、中西医结合、全科与预防等 23 个专科方向。包括 CSCO 官方期刊 PMC 英文全文或更新 9 条，以及两条来源可核验的中文全文集合：肿瘤界 72 条、湖南药事服务网 234 条；中文全文共 306 条，均逐条链接至来源全文页并标注期刊。湖南药事服务网部分从“指南•规范•共识”栏目第 1–61 页逐篇核验，只纳入近三年标题明确为指南或共识且载有完整 PDF 或完整正文的条目；旧版、指南解读、精简版、多指南合集、法规及与现有目录重复的条目均不纳入。另纳入 ASCO、ESMO、NCCN 以及常见恶性肿瘤联合筛查、HER-2低/超低表达乳腺癌中文共识。全部条目均为公开阅读入口，不加入商城或付费页面。
- **3 门全免费医学视听课程**：全部来自中国大学MOOC，为南京医科大学《外科学总论》《护理学基础01》和南京中医药大学《伤寒论》。只保留课程本身可完整免费学习、且课程页面没有付费认证或付费升级项目的课程；已剔除全部学堂在线课程（均有付费认证），以及其他 15 门带付费认证项目的课程。原有 YouTube 频道已全部移除。
- **58 项规培资源**：培训内容 13 项、操作视频 45 个，分为“培训内容 / 操作视频”二级目录。培训内容包含国家卫生健康委住培管理办法与招收考核办法、中国医师协会 2022 年版内容与标准/基地标准/教学活动指南、全科教学查房与教学门诊规范、住培基地临床技能培训中心工作指南、国家中医药管理局中医医师规范化培训实施办法与 2023 版培训标准，以及协和医院、华西医院公开培训视频。操作视频新增桂林医科大学临床医学院教学资源库 30 个：技能操作视频 4 个（下肢开放性骨折夹板固定、上肢骨折夹板固定、创伤止血包扎、电除颤），基本技能操作 26 个（从乳腺及腋窝淋巴结检查到教学查房，含三页全部视频）；另有人民卫生出版社电子音像出版社官方账号 15 个，涵盖心肺复苏、除颤、拆线换药、导尿、腰椎穿刺、胸腔穿刺、清创缝合、全身体格检查和耳鼻咽喉专科操作。9 项政策、标准与教学资料中 7 项提供 PDF 或 Word 下载，其余可在线阅读；全部资源均为中文，可在国内直接访问。
- **5 类个人作品、4 个数字项目**：临床札记、科普文章、学术研究、教学分享、数字项目；当前公开知识站、中医古籍馆藏目录、临床指南与共识全文索引、临床计算与肿瘤评估工具集，不虚构履历或成果。
- **全站本地搜索**：统一检索中医古籍、西医书籍、指南共识、工具、规培资源、视听与作品；图书索引包含早稻田与柏林条目的题名、作者、摘要、馆藏主题/丛书、馆藏机构与 `keywords` 关联词，检索“柏林国立图书馆”“Slg. Unschuld”可定位柏林馆藏。图书结果按“中医古籍”或“西医书籍”标注。
- **古籍来源与学科筛选**：中医古籍页可按学科、书名/作者/馆藏检索，并按“书格影印 / 海外馆藏”与“原藏机构”筛选；医学图书总览可按全书 8 类学科筛选。全库 1,736 条，桌面端每页显示 60 条、手机端每页显示 24 条，可使用“加载更多”按页展开；搜索与筛选作用于导出后的全库。原藏机构按书格页面标注与各馆直接来源逐馆统计；每条古籍均有题名封面和通往可下载来源的入口。
- **移动端阅读优化**：960px 以下使用全屏导航抽屉，避免顶部横向滚动导航；961–1120px 采用紧凑桌面导航并隐藏重复的“临床工具”按钮，确保 9 个一级目录单行显示；手机端筛选标签改为横向滑动条，长书目首屏仅展开 24 条；首页移除装饰性右侧卡片、栏目卡片改为双列，正文和表单字号适配触屏，输入控件使用 16px 字号避免 iOS 自动放大；固定“返回顶部”按钮适配安全区。桌面端保留完整多栏导航与宽屏布局。
- **古籍数据筛选与原始目录**：`src/data/books.ts` 在导出前按来源校验下载能力；`src/data/loc-extra-books.ts` 收录美国国会图书馆新增 62 条善本，`src/data/bayerische-books.ts` 收录巴伐利亚国立图书馆 76 册 IIIF 数字影像。书格原始采集、早稻田 824 条新增目录、柏林 753 条新增馆藏等原始结果保留在对应数据文件中供审计；导出 `books` 时只保留可下载且经核对的来源，并在卡片上统一显示下载入口。可下载来源的判定为：书格提供 PDF 下载入口、早稻田馆藏明确带有 PDF 文件、柏林原馆提供整册 PDF / ZIP、巴伐利亚国立图书馆逐册提供 PDF、美国国会图书馆与哈佛大学图书馆提供整册或分卷下载。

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
| 早稻田新增医学古籍原始目录（824 部，导出 562 部带 PDF 的条目） | `src/data/waseda-books.ts` |
| 早稻田书目采集/生成脚本 | `../.tools/generate_waseda.py` |
| 柏林国立图书馆新增医学古籍（753 部，全部导出） | `src/data/sbb-books.ts` |
| 美国国会图书馆新增可下载善本（62 条） | `src/data/loc-extra-books.ts` |
| 巴伐利亚国立图书馆可下载中医古籍（76 册） | `src/data/bayerische-books.ts` |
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

站点作者为刘平庄，现就职于广州医科大学附属中医医院肿瘤中心。作者业余时间手工搭建并维护本站，用来记录零散但有用的医学资源，也希望能帮助更多医学爱好者学习。专业资料可核对医院官方专家页；本站不包含任何虚构的学术成果或患者数据。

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
