import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const siteName = '青囊传承';
const siteOrigin = 'https://www.qncc.net';
const dist = join(process.cwd(), 'dist');
const failures = [];

if (!existsSync(dist)) {
  throw new Error('未找到 dist/，请先运行 npm run build');
}

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([a-zA-Z][\w:-]*)="([^"]*)"/g)].map((match) => [match[1], match[2]]));
const metas = (html) => [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => attrs(match[0]));
const decode = (value) => value
  .replace(/&#39;|&apos;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&');

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const label = relative(dist, file).replaceAll('\\', '/');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? '');
  if (!title.includes(siteName)) failures.push(`${label}: <title> 未包含“${siteName}”`);
  if (html.includes('青囊集')) failures.push(`${label}: 仍有旧站名“青囊集”`);
  if (html.includes('\u4e2d\u533b\u4e16\u5bb6') || html.includes('zysjw')) failures.push(`${label}: 仍有已移除的来源站说明`);
  if (html.includes('QINGNANG') || html.includes('Qingnang')) failures.push(`${label}: 仍有旧英文标识 QINGNANG/Qingnang`);
  if (html.includes('肿瘤一区')) failures.push(`${label}: 仍有旧单位名称“肿瘤一区”`);
  if (html.includes('qingnang-medical.pages.dev')) failures.push(`${label}: 仍指向旧 pages.dev 域名`);
  if (/qncc\.com/i.test(html)) failures.push(`${label}: 仍有未注册的旧域名 qncc.com`);
  if (/ctext\.org|中国哲学书电子化计划/i.test(html)) failures.push(`${label}: 仍有已移除的中国哲学书电子化计划内容`);
  if ((html.match(/class="book-card"/g) ?? []).length !== (html.match(/class="book-cover-title"/g) ?? []).length) failures.push(`${label}: 存在没有题名封面的图书卡片`);
  if (/youtube\.com|youtu\.be/i.test(html)) failures.push(`${label}: 仍包含 YouTube 视频链接`);
  if (/xuetangx\.com|学堂在线|认证学习|¥\s*\d|￥\s*\d/.test(html)) failures.push(`${label}: 仍包含学堂在线或付费课程入口`);
  if (/pmphmall\.com|onlineshowproductinfo|official-order|官方订购页/i.test(html)) failures.push(`${label}: 仍包含指南购买或订购链接`);
  if (/(购买|预订|预定|订购|商城|商品)/.test(html)) failures.push(`${label}: 出现购买或订购类商业文案`);

  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => attrs(match[0])).find((item) => item.rel === 'canonical');
  const canonical = canonicalTag?.href ?? '';
  if (!canonical.startsWith(`${siteOrigin}/`)) failures.push(`${label}: canonical 未指向 ${siteOrigin}`);

  const meta = metas(html);
  const metaValue = (key, value) => meta.find((item) => item[key] === value)?.content ?? '';
  if (metaValue('property', 'og:site_name') !== siteName) failures.push(`${label}: og:site_name 不是“${siteName}”`);
  if (decode(metaValue('property', 'og:title')) !== title) failures.push(`${label}: og:title 与页面标题不一致`);
  if (metaValue('property', 'og:url') !== canonical) failures.push(`${label}: og:url 与 canonical 不一致`);
}

for (const required of ['index.html', 'classics/index.html', 'books/index.html', 'guidelines/index.html', 'residency/index.html', '404.html']) {
  if (!htmlFiles.some((file) => relative(dist, file).replaceAll('\\', '/') === required)) failures.push(`缺少输出页面：${required}`);
}
if (existsSync(join(dist, 'western', 'index.html'))) failures.push('英文书栏目 western/ 已删除，不应继续生成空页面');

const searchPage = join(dist, 'search', 'index.html');
if (!existsSync(searchPage)) {
  failures.push('缺少输出页面：search/index.html');
} else {
  const searchHtml = readFileSync(searchPage, 'utf8');
  if (searchHtml.includes('id="search-index"')) failures.push('搜索页仍把完整索引内联在 HTML 中，会阻塞页面加载');
  const searchScripts = [...searchHtml.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((match) => join(dist, match[1]));
  if (!searchScripts.some((file) => existsSync(file) && readFileSync(file, 'utf8').includes('/search-index.json'))) failures.push('搜索页脚本未引用独立的 /search-index.json 索引');
  if (statSync(searchPage).size > 200_000) failures.push(`搜索页 HTML 过大（${statSync(searchPage).size} 字节），索引应保持异步加载`);
}
const searchIndexFile = join(dist, 'search-index.json');
if (!existsSync(searchIndexFile)) {
  failures.push('缺少独立搜索索引：search-index.json');
} else {
  try {
    const searchData = JSON.parse(readFileSync(searchIndexFile, 'utf8'));
    if (!Array.isArray(searchData) || searchData.length < 1638) failures.push('search-index.json 条目数不足或格式错误');
    if (!searchData.every((item) => item.title && item.text && item.url?.startsWith('/'))) failures.push('search-index.json 存在字段不完整的条目');
    if (searchData.some((item) => (item.type === 'book' && item.typeLabel !== '中医古籍') || /#(?:openstax-|openrn-|ncbi-|waseda-|sbb-ppn33713885)/.test(item.url))) failures.push('search-index.json 仍包含已排除的英文或非中文条目');
    if (searchData.some((item) => item.type === 'guideline' && !/[\u3400-\u9fff]/.test(item.title))) failures.push('search-index.json 仍包含无中文题名的英文指南');
  } catch (error) {
    failures.push(`search-index.json 解析失败：${error.message}`);
  }
}

const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap-index.xml`)) failures.push('robots.txt 中的 Sitemap 地址不正确');

const sitemapTexts = files.filter((file) => file.endsWith('.xml')).map((file) => readFileSync(file, 'utf8')).join('\n');
const locations = [...sitemapTexts.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!locations.length) failures.push('sitemap 中没有找到 URL');
for (const location of locations) {
  if (!location.startsWith(`${siteOrigin}/`)) failures.push(`sitemap URL 未指向 ${siteOrigin}: ${location}`);
}
for (const path of ['/classics/', '/books/', '/guidelines/', '/residency/']) {
  if (!locations.some((location) => location === `${siteOrigin}${path}`)) failures.push(`sitemap 未包含 ${path}`);
}

if (failures.length) {
  console.error(`站点输出校验失败（${failures.length} 项）：`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`站点输出校验通过：${htmlFiles.length} 个 HTML 页面均包含“${siteName}”标题，canonical / OG 指向 ${siteOrigin}；sitemap 共 ${locations.length} 条 URL。`);
