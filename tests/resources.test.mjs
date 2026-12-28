import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories, bookHoldings, countBookHoldings } from '../src/data/books.ts';
import { guidelines, guidelineSpecialties } from '../src/data/guidelines.ts';
import { videos, videoCategories } from '../src/data/videos.ts';
import { works, workCategories } from '../src/data/works.ts';

test('图书总数与古籍来源分层正确', () => {
  assert.equal(books.length, 1281);
  assert.equal(books.filter((book) => book.language === '文言文').length, 1280);
  assert.equal(books.filter((book) => book.language === '中文').length, 1);
  assert.ok(books.every((book) => ['文言文', '中文'].includes(book.language)));
  assert.ok(books.every((book) => /[\u3400-\u9fff]/.test(book.title)), '中文书库不得混入外文原题');
  assert.equal(books.filter((book) => !book.shelf).length, 0);
  assert.equal(books.filter((book) => book.shelf === '书格影印').length, 66);
  assert.equal(books.filter((book) => book.shelf === '海外馆藏').length, 1215);
  assert.equal(books.filter((book) => book.category === '中医经典').length, 158);
  assert.equal(books.filter((book) => book.category === '临证各科').length, 895);
  assert.equal(books.filter((book) => book.category === '本草与食疗').length, 173);
  assert.equal(books.filter((book) => book.category === '医史与人文').length, 55);
  assert.equal(books.filter((book) => !['中医经典', '临证各科', '本草与食疗', '医史与人文'].includes(book.category)).length, 0);
  assert.equal(books.filter((book) => book.sourceLabel === '中国哲学书电子化计划').length, 0);
  assert.equal(books.filter((book) => book.sourceLabel === '书格 Shuge').length, 66);
  assert.equal(books.filter((book) => book.sourceLabel === '墨尔本大学图书馆').length, 28);
  assert.equal(books.filter((book) => book.sourceLabel === '不列颠哥伦比亚大学图书馆').length, 7);
  assert.equal(books.filter((book) => book.sourceLabel === '韩国国家图书馆').length, 34);
  assert.equal(books.filter((book) => book.sourceLabel === '庆应义塾大学图书馆').length, 39);
  assert.equal(books.filter((book) => book.id.startsWith('openrn-') || book.id.startsWith('openstax-') || book.id.startsWith('ncbi-')).length, 0);
  assert.equal(books.filter((book) => book.language === '英文' || book.language === '日文/汉文' || book.language === '德文').length, 0);
  assert.equal(books.filter((book) => book.id.startsWith('zysj-')).length, 225);
  assert.equal(books.filter((book) => !book.shelf).length
    + books.filter((book) => book.shelf).length, books.length);
});

test('全部图书字段完整、ID 唯一且为 https 链接', () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length);
  assert.equal(new Set(books.map((book) => book.url)).size, books.length);
  for (const book of books) {
    assert.ok(book.title && book.author && book.year && book.summary && book.format && book.url);
    assert.ok(bookCategories.includes(book.category));
    assert.ok(book.highlights.length === 3);
    assert.match(book.url, /^https:\/\//);
    if (book.category === '中医经典') assert.ok(['书格影印', '海外馆藏'].includes(book.shelf));
  }
});

test('中医古籍只保留可下载的图书馆影印内容，并为每本书提供题名封面', () => {
  const classics = books.filter((book) => book.shelf);
  assert.equal(classics.length, 1281);
  assert.ok(classics.every((book) => book.coverTitle?.trim()));
  assert.ok(classics.every((book) => book.format.includes('下载')));
  assert.ok(!classics.some((book) => /ctext\.org|中国哲学书电子化计划/i.test(JSON.stringify(book))));
  assert.ok(!books.some((book) => book.id.startsWith('ctext-')));

  const shuge = classics.filter((book) => book.sourceLabel === '书格 Shuge');
  assert.equal(shuge.length, 66);
  const legacyShuge = shuge.filter((book) => !book.id.startsWith('shuge-m-'));
  const storageShuge = shuge.filter((book) => book.id.startsWith('shuge-m-'));
  assert.equal(legacyShuge.length, 36);
  assert.ok(legacyShuge.every((book) => book.format === '高清影印本 · 书格页面提供下载入口'));
  assert.equal(storageShuge.length, 30);
  assert.ok(storageShuge.every((book) => book.format === '古籍影印本 · 书格存储整本 PDF 下载'));

  const waseda = classics.filter((book) => book.sourceLabel === '早稻田大学图书馆');
  assert.equal(waseda.length, 144);
  assert.ok(waseda.every((book) => /^数字影像 · 可下载 [1-9]\d* 个 PDF 文件$/.test(book.format)));
  assert.ok(!books.some((book) => book.id === 'waseda-991020335239704032'), '仅有在线浏览、没有 PDF 的早稻田条目不得进入书库');

  const berlin = classics.filter((book) => book.sourceLabel === '柏林国立图书馆');
  assert.equal(berlin.length, 825);
  assert.ok(berlin.every((book) => /^数字影像 · 原馆可下载整册 PDF \/ ZIP( · PPN[0-9X]+)?$/.test(book.format)));

  const loc = classics.filter((book) => book.sourceLabel === '美国国会图书馆');
  assert.equal(loc.length, 64);
  assert.ok(loc.every((book) => book.format.includes('下载')));

  const harvard = classics.filter((book) => book.sourceLabel === '哈佛大学图书馆');
  assert.equal(harvard.length, 1);
  assert.ok(harvard.every((book) => book.format === '数字影像 · Wikimedia Commons 提供 51 册 PDF 下载' && book.url.startsWith('https://commons.wikimedia.org/wiki/Category%3A')));
  assert.equal(classics.filter((book) => book.sourceLabel === 'Wellcome Collection').length, 0);
  assert.ok(!classics.some((book) => /单页|并非全本|在线高清图像/.test(book.format)));
});

test('新增美国国会图书馆与巴伐利亚国立图书馆可下载古籍及题名封面', () => {
  const loc = books.filter((book) => book.sourceLabel === '美国国会图书馆');
  assert.equal(loc.length, 64, '保留原有 2 条并新增 62 条国会图书馆善本');
  assert.ok(loc.every((book) => book.shelf === '海外馆藏' && book.id.startsWith('loc-')));
  assert.ok(loc.every((book) => /^https:\/\/tile\.loc\.gov\/(?:storage-services\/public\/asian\/[A-Za-z0-9_]+\/[A-Za-z0-9_]+\.pdf|image-services\/iiif\/service:asian:lcnclscd:[A-Za-z0-9]+:[A-Za-z0-9]+:[A-Za-z0-9]+\/full\/full\/0\/default\.jpg)$/.test(book.url)));
  assert.equal(loc.filter((book) => book.url.endsWith('.pdf')).length, 33, '33 条图书馆提供了原馆直链 PDF');
  assert.equal(loc.filter((book) => book.url.endsWith('.jpg')).length, 31, '31 条影像型馆藏直链到原馆高清首叶');
  assert.ok(loc.every((book) => book.volumesUrl?.startsWith('/books/loc/') && book.volumesUrl.endsWith('/')));
  assert.ok(loc.every((book) => book.volumeCount >= 2 && book.volumePageCount >= book.volumeCount && book.volumePdfCount !== undefined));
  assert.ok(loc.every((book) => book.format.startsWith('数字馆藏 · ') && book.format.includes('下载')));
  assert.ok(loc.every((book) => book.summary.includes('现改为卷册总览')));
  assert.ok(loc.every((book) => !book.summary.includes('本条目按钮直达原馆公开的')));
  assert.ok(loc.every((book) => !/可在原馆条目页逐卷浏览并下载/.test(book.summary)));
  assert.ok(loc.every((book) => book.licenseType === 'public-domain' && book.coverTitle?.trim()));
  assert.equal(new Set(loc.map((book) => book.url)).size, loc.length);
  assert.equal(new Set(loc.map((book) => book.id)).size, loc.length);
  assert.ok(loc.some((book) => book.id === 'loc-2012402727' && book.title.includes('證類備用本草')));
  assert.ok(loc.some((book) => book.id === 'loc-2012402769' && book.title.startsWith('黃帝內經素問')));
  assert.ok(loc.some((book) => book.id === 'loc-2014514194' && book.category === '临证各科'));
  assert.ok(loc.some((book) => book.id === 'loc-2012402412' && book.category === '医史与人文'));
  assert.ok(loc.some((book) => book.id === 'loc-2014514044' && book.title.includes('湯液本草')));
  assert.ok(loc.some((book) => book.id === 'loc-c60001095' && book.title.includes('巢氏病源')));
  assert.ok(!loc.some((book) => book.title.includes('黃牛經') || book.title.includes('虎鈐經')));

  const bsb = books.filter((book) => book.sourceLabel === '巴伐利亚国立图书馆');
  assert.equal(bsb.length, 73);
  assert.ok(bsb.every((book) => book.shelf === '海外馆藏' && book.id.startsWith('bsb-')));
  assert.ok(bsb.every((book) => /^https:\/\/eastasia\.digitale-sammlungen\.de\/view\/bsb\d+$/.test(book.url)));
  assert.ok(bsb.every((book) => book.format === '数字影像 · 原馆提供 PDF 下载'));
  assert.ok(bsb.every((book) => ['public-domain', 'free-read'].includes(book.licenseType)));
  assert.ok(bsb.every((book) => book.coverTitle?.trim() && book.summary.includes('下载 PDF')));
  assert.equal(new Set(bsb.map((book) => book.url)).size, bsb.length);
  assert.equal(new Set(bsb.map((book) => book.id)).size, bsb.length);
  for (const term of ['本草綱目', '本草求真', '景岳全書', '赤水玄珠', '名醫類案', '黃帝經世素問合編', '傷寒補注精法', '增補萬病回春', '食物本草會纂', '雷公藥性解']) {
    assert.ok(bsb.some((book) => book.title.includes(term)), `缺少巴伐利亚馆藏：${term}`);
  }
  assert.ok(!bsb.some((book) => book.language === '日文/汉文'), '日文/汉文写本不纳入中文书库');
  assert.ok(!bsb.some((book) => /療牛|瘋馬|相馬|馬經/.test(book.title)), '兽医学古籍不纳入中医古籍目录');
});

test('书格与海外馆藏条目来自明确机构且链接域名正确', () => {
  const shuge = books.filter((book) => book.shelf === '书格影印');
  assert.ok(shuge.every((book) => book.sourceLabel === '书格 Shuge'));
  const legacyShuge = shuge.filter((book) => !book.id.startsWith('shuge-m-'));
  const storageShuge = shuge.filter((book) => book.id.startsWith('shuge-m-'));
  assert.ok(legacyShuge.every((book) => /^https:\/\/(www|old)\.shuge\.org\//.test(book.url)));
  assert.equal(storageShuge.length, 30);
  assert.ok(storageShuge.every((book) => /^https:\/\/shuge\.hanjihebi\.com\/p\//.test(book.url)));
  assert.equal(new Set(shuge.map((book) => book.title)).size, shuge.length, '同一书格古籍不得重复收录');
  // 新增书格条目必须使用当前 www.shuge.org 的 /view/ 详情页。
  const currentShuge = legacyShuge.filter((book) => book.id !== 'shuge-ben-cao-gang-mu'
    && book.id !== 'shuge-huangdi-neijing-suwen'
    && book.id !== 'shuge-xin-kan-ling-shu'
    && book.id !== 'shuge-he-jia-shi-shang-han-lun'
    && book.id !== 'shuge-bei-ji-qian-jin-yao-fang');
  assert.equal(currentShuge.length, 31);
  assert.ok(currentShuge.every((book) => /^https:\/\/www\.shuge\.org\/view\/[a-z0-9_]+\/$/.test(book.url)));
  const overseas = books.filter((book) => book.shelf === '海外馆藏');
  const hosts = new Set(overseas.map((book) => new URL(book.url).hostname));
  assert.deepEqual([...hosts].sort(), [
    'commons.wikimedia.org',
    'digital.staatsbibliothek-berlin.de',
    'eastasia.digitale-sammlungen.de',
    'iiif.lib.keio.ac.jp',
    'minerva-access.unimelb.edu.au',
    'open.library.ubc.ca',
    'resolver.staatsbibliothek-berlin.de',
    'tile.loc.gov',
    'upload.wikimedia.org',
    'waseda.primo.exlibrisgroup.com',
  ]);
  assert.equal(overseas.filter((book) => book.sourceLabel === '美国国会图书馆').length, 64);
  assert.equal(overseas.filter((book) => book.sourceLabel === '巴伐利亚国立图书馆').length, 73);
  assert.equal(overseas.filter((book) => book.sourceLabel === '墨尔本大学图书馆').length, 28);
  assert.equal(overseas.filter((book) => book.sourceLabel === '不列颠哥伦比亚大学图书馆').length, 7);
  assert.equal(overseas.filter((book) => book.sourceLabel === '韩国国家图书馆').length, 34);
  assert.equal(overseas.filter((book) => book.sourceLabel === '庆应义塾大学图书馆').length, 39);
  assert.equal(overseas.filter((book) => book.sourceLabel === 'Wellcome Collection').length, 0);
  assert.equal(overseas.filter((book) => book.sourceLabel === '哈佛大学图书馆').length, 1);
  assert.equal(overseas.filter((book) => book.sourceLabel === '早稻田大学图书馆').length, 144);
  assert.equal(overseas.filter((book) => book.sourceLabel === '柏林国立图书馆').length, 825);
});

test('书格条目逐馆记录原藏机构，馆藏统计不再低估哈佛与国会图书馆', () => {
  const shuge = books.filter((book) => book.sourceLabel === '书格 Shuge');
  assert.equal(shuge.length, 66);
  const legacyShuge = shuge.filter((book) => !book.id.startsWith('shuge-m-'));
  const storageShuge = shuge.filter((book) => book.id.startsWith('shuge-m-'));
  assert.equal(legacyShuge.length, 36);
  assert.ok(legacyShuge.every((book) => Array.isArray(book.holdings) && book.holdings.length >= 1));
  assert.ok(legacyShuge.every((book) => new Set(book.holdings).size === book.holdings.length));
  assert.ok(legacyShuge.every((book) => book.holdings.every((name) => name && name !== '书格 Shuge')));
  assert.equal(storageShuge.filter((book) => book.holdings?.length).length, 3);
  assert.ok(storageShuge.every((book) => !book.holdings || book.holdings.every((name) => name && name !== '书格 Shuge')));

  const counts = Object.fromEntries(countBookHoldings(books));
  assert.equal(Object.keys(counts).length, 22);
  assert.equal(counts['巴伐利亚国立图书馆'], 73);
  assert.equal(counts['美国国会图书馆'], 67);
  assert.equal(counts['墨尔本大学图书馆'], 28);
  assert.equal(counts['不列颠哥伦比亚大学图书馆'], 8);
  assert.equal(counts['哈佛大学图书馆'], 4);
  assert.equal(counts['Wellcome Collection'], undefined);
  assert.equal(counts['柏林国立图书馆'], 826);
  assert.equal(counts['早稻田大学图书馆'], 144);
  assert.equal(counts['日本内阁文库'], 12);
  assert.equal(counts['京都大学图书馆'], 5);
  assert.equal(counts['宫内厅书陵部'], 4);
  assert.equal(counts['台北故宫博物院'], 5);
  assert.equal(counts['韩国国家图书馆'], 35);
  assert.equal(counts['庆应义塾大学图书馆'], 40);
  assert.equal(counts['南京中医药大学图书馆'], 1);
  assert.equal(counts['台北国家图书馆'], 2);
  assert.equal(counts['香港中文大学图书馆'], 2);
  assert.equal(Object.values(counts).reduce((sum, count) => sum + count, 0), 1262);

  const byId = (id) => books.find((book) => book.id === id);
  assert.deepEqual(byId('shuge-huangdi-neijing-suwen')?.holdings, ['哈佛大学图书馆', '台北国家图书馆']);
  assert.deepEqual(byId('shuge-lei-jing')?.holdings, ['哈佛大学图书馆', '京都大学图书馆']);
  assert.deepEqual(byId('shuge-yi-shuo')?.holdings, ['南京图书馆', '美国国会图书馆', '甘肃省图书馆']);
  assert.deepEqual(byId('shuge-bei-ji-qian-jin-yao-fang')?.holdings, ['香港中文大学图书馆']);
  assert.deepEqual(byId('shuge-he-jia-shi-shang-han-lun')?.holdings, ['柏林国立图书馆']);
  assert.deepEqual(byId('shuge-yu-zuan-yi-zong-jin-jian')?.holdings, ['哈佛大学图书馆']);
  assert.deepEqual(bookHoldings(byId('loc-bencao-gangmu-1784')), ['美国国会图书馆']);
  assert.deepEqual(bookHoldings(byId('harvard-huangdi-neijing-suwen')), ['哈佛大学图书馆']);
  assert.equal(byId('ctext-huangdi-neijing'), undefined);
  assert.equal(byId('shuge-medizin-karikatur'), undefined, '德文《医学漫画史》不得进入中文书库');
  assert.equal(byId('openstax-anatomy-physiology-2e'), undefined, '英文 OpenStax 教材不得进入中文书库');
});

test('早稻田新增日文／汉文写本不进入公开书库，早年中文古籍保留', () => {
  const waseda = books.filter((book) => book.id.startsWith('waseda-'));
  assert.equal(waseda.length, 0, '标注日文／汉文的 562 条新增早稻田馆藏不再公开');
  const wasedaChinese = books.filter((book) => book.sourceLabel === '早稻田大学图书馆');
  assert.equal(wasedaChinese.length, 144);
  assert.ok(wasedaChinese.every((book) => book.id.startsWith('zysj-') && book.language === '文言文'));
  assert.ok(wasedaChinese.every((book) => book.shelf === '海外馆藏' && book.format.includes('下载')));
  assert.equal(new Set(wasedaChinese.map((book) => book.url)).size, wasedaChinese.length);
  assert.equal(new Set(wasedaChinese.map((book) => book.title)).size, wasedaChinese.length);
  assert.ok(wasedaChinese.some((book) => book.title === '保婴撮要'));
  assert.ok(wasedaChinese.some((book) => book.title === '本草摘要'));
  assert.ok(!books.some((book) => book.id === 'waseda-991020333379704032'));
});

test('柏林国立图书馆新增医学古籍保留跨馆同名副本并标注馆藏', () => {
  const sbb = books.filter((book) => book.id.startsWith('sbb-'));
  assert.equal(sbb.length, 744);
  assert.ok(sbb.every((book) => book.sourceLabel === '柏林国立图书馆'));
  assert.ok(sbb.every((book) => book.shelf === '海外馆藏'));
  assert.ok(sbb.every((book) => /^https:\/\/digital\.staatsbibliothek-berlin\.de\/werkansicht\/\?PPN=PPN[0-9X]+$/.test(book.url)));
  assert.ok(sbb.every((book) => book.summary.includes('柏林国立图书馆')));
  assert.ok(sbb.every((book) => Array.isArray(book.keywords) && book.keywords.length >= 3 && book.keywords.length <= 12));
  assert.ok(sbb.every((book) => book.highlights.length === 3));
  assert.ok(sbb.every((book) => ['public-domain', 'free-read'].includes(book.licenseType)));
  assert.equal(new Set(sbb.map((book) => book.id)).size, sbb.length);
  assert.equal(new Set(sbb.map((book) => book.url)).size, sbb.length);
  assert.equal(new Set(sbb.map((book) => book.title)).size, sbb.length);
  assert.ok(sbb.every((book) => book.language === '文言文'));
  assert.equal(sbb.filter((book) => book.licenseType === 'public-domain').length, 450);
  assert.equal(sbb.filter((book) => book.license.includes('CC BY-NC-SA')).length, 0);
  assert.ok(!sbb.some((book) => ['sbb-ppn3371388549', 'sbb-ppn3371388557'].includes(book.id)), '两件原馆误标为汉文的 Christian Mentzel 德文写本不得进入书库');
  assert.equal(sbb.filter((book) => book.category === '中医经典').length, 30);
  assert.equal(sbb.filter((book) => book.category === '临证各科').length, 634);
  assert.equal(sbb.filter((book) => book.category === '本草与食疗').length, 45);
  assert.equal(sbb.filter((book) => book.category === '医史与人文').length, 35);
  // 示例 PPN 属于此前已收录的 81 条柏林记录，同一馆藏记录不重复登记。
  assert.ok(!sbb.some((book) => book.url.endsWith('PPN=PPN3346231356')));
  const example = books.find((book) => book.id === 'zysj-tangtougejue');
  assert.equal(example?.title, '汤头歌诀');
  assert.equal(example?.sourceLabel, '柏林国立图书馆');
  assert.equal(example?.url, 'https://resolver.staatsbibliothek-berlin.de/SBB000060C500000000');
  // 同一著作的不同图书馆藏本、以及柏林不同 PPN 的副本，全部保留。
  const tangtou = books.filter((book) => book.title === '汤头歌诀' || book.title.startsWith('汤头歌诀（'));
  assert.equal(tangtou.length, 3);
  assert.ok(tangtou.some((book) => book.id === 'zysj-tangtougejue'));
  assert.ok(tangtou.some((book) => book.title === '汤头歌诀（柏林国立图书馆 PPN1853817066）'
    && book.url.endsWith('PPN=PPN1853817066')));
  assert.ok(tangtou.some((book) => book.title === '汤头歌诀（柏林国立图书馆 PPN1879523205）'
    && book.url.endsWith('PPN=PPN1879523205')));
  const sample = sbb.find((book) => book.id === 'sbb-ppn1678623512');
  assert.equal(sample?.title, '外科金鉴');
  assert.ok(sample?.summary.includes('Slg. Unschuld 8053'));
  assert.ok(sample?.highlights[1].includes('线装'));
  // 医史/民俗医疗与丹道文献保留，但兽医、占卜、符咒杂书等不进入书库。
  assert.ok(sbb.some((book) => book.title === '祝由科大全'));
  assert.ok(sbb.some((book) => book.title === '天师神符治百病镇百事凶'));
  assert.ok(sbb.some((book) => book.title === '跌打损伤灵符'));
  assert.ok(sbb.some((book) => book.title === '修真图'));
  assert.ok(sbb.some((book) => book.title === '华佗仙师秘传'));
  assert.ok(sbb.some((book) => book.title.startsWith('草木春秋')));
  assert.ok(!sbb.some((book) => /治马|疗马|医马|马经|牛经|骡马|驼经|堪舆|六壬|八卦十一|算命|符咒抄本|静心灵符|张天师符集|多见而识之|闲观有益/.test(book.title)));
});

test('早期海外馆藏条目直链原始图书馆并按学科分类正确', () => {
  const zysj = books.filter((book) => book.id.startsWith('zysj-'));
  assert.equal(zysj.length, 225);
  assert.ok(zysj.every((book) => book.shelf === '海外馆藏'));
  assert.ok(zysj.every((book) => book.licenseType === 'free-read'));
  assert.equal(new Set(zysj.map((book) => book.url)).size, 225, '原始馆藏链接不得重复');
  assert.equal(new Set(zysj.map((book) => book.title)).size, 225, '书名不得重复');
  const waseda = zysj.filter((book) => book.sourceLabel === '早稻田大学图书馆');
  const berlin = zysj.filter((book) => book.sourceLabel === '柏林国立图书馆');
  assert.equal(waseda.length, 144);
  assert.equal(berlin.length, 81);
  assert.equal(waseda.length + berlin.length, zysj.length);
  assert.ok(waseda.every((book) => new URL(book.url).hostname === 'waseda.primo.exlibrisgroup.com'));
  assert.ok(berlin.every((book) => new URL(book.url).hostname === 'resolver.staatsbibliothek-berlin.de'));
  // 早稻田条目中有逐册 PDF 记录的条目；共 592 个。
  const pdfCount = waseda.reduce((sum, book) => {
    const match = book.format.match(/(\d+) 个 PDF 文件/);
    return sum + (match ? Number(match[1]) : 0);
  }, 0);
  assert.equal(pdfCount, 592);
  assert.ok(berlin.every((book) => book.format === '数字影像 · 原馆可下载整册 PDF / ZIP'));
  const byCategory = (category) => zysj.filter((book) => book.category === category).length;
  assert.equal(byCategory('中医经典'), 35);
  assert.equal(byCategory('临证各科'), 168);
  assert.equal(byCategory('本草与食疗'), 12);
  assert.equal(byCategory('医史与人文'), 10);
  assert.ok(books.every((book) => !JSON.stringify(book).includes('\u4e2d\u533b\u4e16\u5bb6')));
});

test('指南、视听与作品目录保持完整', () => {
  assert.equal(guidelines.length, 315);
  assert.ok(guidelines.every((item) => item.language === '中文'), '指南公开目录只保留中文条目');
  assert.ok(guidelines.every((item) => /[\u3400-\u9fff]/.test(item.title)));
  assert.equal(guidelines.filter((item) => item.region === '中国').length, 314);
  assert.equal(guidelines.filter((item) => item.region === '国际').length, 1);
  assert.equal(guidelines.filter((item) => item.specialty === '中西医结合').length, 15);
  assert.equal(guidelines.filter((item) => item.specialty === '肿瘤').length, 110);
  assert.equal(guidelines.filter((item) => item.organization === 'CSCO').length, 0, 'CSCO 英文期刊全文不进入中文目录');
  assert.equal(guidelines.filter((item) => /^https:\/\/pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC\d+\/$/.test(item.url)).length, 0);
  const zhongliujie = guidelines.filter((item) => item.via === '肿瘤界');
  assert.equal(zhongliujie.length, 72);
  assert.equal(new Set(zhongliujie.map((item) => item.id)).size, 72);
  assert.equal(new Set(zhongliujie.map((item) => item.url)).size, 72);
  assert.equal(new Set(zhongliujie.map((item) => item.title)).size, 72);
  assert.ok(zhongliujie.every((item) => item.region === '中国' && item.specialty === '肿瘤' && item.language === '中文'));
  assert.ok(zhongliujie.every((item) => item.access === '中文全文'));
  assert.ok(zhongliujie.every((item) => /^https:\/\/zhongliujie\.com\/index\.php\/news\/show\/id\/\d+\.shtml$/.test(item.url)));
  assert.ok(zhongliujie.every((item) => Number(item.year) >= 2024 && Number(item.year) <= 2026));
  assert.ok(zhongliujie.every((item) => item.issuer && item.organization && item.summary && item.keywords.length >= 3));
  const hunan = guidelines.filter((item) => item.via === '湖南药事服务网');
  assert.equal(hunan.length, 234);
  assert.equal(hunan.filter((item) => item.region === '中国').length, 233);
  assert.equal(hunan.filter((item) => item.region === '国际').length, 1);
  assert.equal(new Set(hunan.map((item) => item.id)).size, 234);
  assert.equal(new Set(hunan.map((item) => item.url)).size, 234);
  assert.equal(new Set(hunan.map((item) => item.title)).size, 234);
  assert.ok(hunan.every((item) => item.language === '中文' && item.access === '中文全文'));
  assert.ok(hunan.every((item) => /^https:\/\/www\.hnysfww\.com\/article\.php\?id=\d+$/.test(item.url)));
  assert.ok(hunan.every((item) => /^(2024|2025|2026)(-(2024|2025|2026))?$/.test(item.year)));
  assert.ok(hunan.every((item) => item.issuer && item.organization && item.summary && item.keywords.length >= 4));
  assert.ok(hunan.some((item) => item.id === 'hnys-4482' && item.title === '咳嗽的诊断与治疗指南（2026年版）'));
  assert.equal(guidelines.filter((item) => item.access === '中文全文').length, 306);
  assert.equal(guidelines.filter((item) => item.keywords.includes('CSCO')).length, 24);
  assert.equal(guidelines.filter((item) => item.via && item.keywords.includes('CSCO')).length, 24);
  assert.equal(guidelineSpecialties.length, 23);
  assert.equal(new Set(guidelines.map((item) => item.id)).size, guidelines.length);
  assert.equal(new Set(guidelines.map((item) => item.url)).size, guidelines.length);
  assert.ok(guidelines.every((item) => item.access !== '官方订购页'));
  assert.ok(guidelines.every((item) => !/(pmphmall|onlineshowproductinfo|jd\.com|dangdang\.com|tmall\.com|taobao\.com)/i.test(item.url)));
  assert.ok(guidelines.every((item) => !/(购买|预订|预定|订购|预购|商城|商品)/.test(JSON.stringify(item))));
  assert.ok(guidelines.every((item) => guidelineSpecialties.includes(item.specialty) && item.url.startsWith('http')));
  assert.equal(videos.length, 3);
  const videoCategoryCounts = Object.fromEntries(videoCategories.map((category) => [
    category,
    videos.filter((item) => item.category === category).length,
  ]));
  assert.deepEqual(videoCategoryCounts, {
    '临床技能': 2,
    '中医与经典': 1,
  });
  assert.equal(new Set(videos.map((item) => item.id)).size, videos.length);
  assert.equal(videos.filter((item) => item.featured).length, 3);
  assert.equal(videos.filter((item) => item.source === '中国大学MOOC').length, 3);
  assert.ok(videos.every((item) => videoCategories.includes(item.category) && item.url.startsWith('https://')));
  assert.ok(videos.every((item) => item.provider.length > 2 && item.source && item.language === '中文'));
  const allowedVideoHosts = new Set(['www.icourse163.org']);
  assert.ok(videos.every((item) => allowedVideoHosts.has(new URL(item.url).hostname)));
  assert.ok(videos.every((item) => !/youtube|youtu\.be|xuetangx|学堂在线|付费认证|认证学习/i.test(JSON.stringify(item))));
  assert.equal(workCategories.length, 5);
  assert.equal(works.length, 4);
  assert.ok(works.every((item) => workCategories.some((category) => category.id === item.category)));
});
