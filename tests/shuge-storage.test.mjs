import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories } from '../src/data/books.ts';
import { shugeStorageBooks } from '../src/data/shuge-storage-books.ts';
import { searchIndex } from '../src/scripts/search-index.js';

const textOf = (item) => `${item.text} ${item.title}`.toLowerCase();

test('书格存储新增30条中文医籍，保持书格来源与题名封面字段完整', () => {
  assert.equal(shugeStorageBooks.length, 30);
  assert.equal(books.filter((book) => book.id.startsWith('shuge-m-')).length, 30);
  assert.equal(books.filter((book) => book.sourceLabel === '书格 Shuge').length, 66);
  assert.equal(books.filter((book) => book.shelf === '书格影印').length, 66);
  assert.equal(new Set(shugeStorageBooks.map((book) => book.id)).size, 30);
  assert.equal(new Set(shugeStorageBooks.map((book) => book.title)).size, 30);
  assert.equal(new Set(shugeStorageBooks.map((book) => book.coverTitle)).size, 30);
  assert.equal(new Set(shugeStorageBooks.map((book) => book.url)).size, 30);
  for (const book of shugeStorageBooks) {
    assert.ok(book.id.startsWith('shuge-m-'));
    assert.equal(book.language, '文言文');
    assert.equal(book.shelf, '书格影印');
    assert.equal(book.sourceLabel, '书格 Shuge');
    assert.equal(book.license, '公版古籍 · 书格影印');
    assert.equal(book.licenseType, 'public-domain');
    assert.equal(book.format, '古籍影印本 · 书格存储整本 PDF 下载');
    assert.ok(book.title && book.author && book.year && book.audience && book.coverTitle && book.coverMark && book.palette);
    assert.ok(bookCategories.includes(book.category));
    assert.equal(book.highlights.length, 3);
    assert.ok(book.keywords.length >= 3);
    assert.match(book.summary, /书格存储提供整本 PDF 直链下载（原文件约 \d+ MB）。$/);
    assert.ok(book.highlights[2].startsWith('书格存储整本 PDF · 约 '));
    assert.equal(new URL(book.url).hostname, 'shuge.hanjihebi.com');
    const path = decodeURIComponent(new URL(book.url).pathname);
    assert.ok(path.startsWith('/p/书格网站资源/医学类/'));
    assert.ok(path.endsWith('.pdf'));
  }
});

test('新增条目涵盖经典、临证、本草与导引，并保留同名著作的不同版本', () => {
  const counts = Object.fromEntries(['中医经典', '临证各科', '本草与食疗', '医史与人文'].map((category) => [category, shugeStorageBooks.filter((book) => book.category === category).length]));
  assert.deepEqual(counts, { '中医经典': 9, '临证各科': 12, '本草与食疗': 8, '医史与人文': 1 });
  const get = (id) => shugeStorageBooks.find((book) => book.id === id);
  assert.equal(get('shuge-m-zhongjing-quanshu').author.includes('赵开美') && get('shuge-m-zhongjing-quanshu').year.startsWith('1599'), true);
  assert.equal(get('shuge-m-shanghan-zongbinglun').year.startsWith('1823'), true);
  assert.equal(get('shuge-m-qianjin-yifang').author.includes('孙思邈'), true);
  assert.equal(get('shuge-m-zhenjiu-jia-yijing').category, '中医经典');
  assert.equal(get('shuge-m-yijinjing-waijing').category, '医史与人文');
  assert.equal(get('shuge-m-shaoxing-bencao-tuhua').year.includes('1830'), true);
  const huiyuan = shugeStorageBooks.filter((book) => book.title.startsWith('新锲药性会元'));
  assert.equal(huiyuan.length, 2);
  assert.ok(huiyuan.every((book) => book.author.includes('梅得春') && book.category === '本草与食疗'));
  assert.ok(huiyuan.some((book) => book.title.includes('明万历二十三年序刊本') && book.year.startsWith('1595')));
  assert.ok(huiyuan.some((book) => book.title.includes('清钞本') && book.year === '清代钞本'));
  assert.notEqual(huiyuan[0].url, huiyuan[1].url);
});

test('新增记录不重复冒充他馆馆藏，只保留文件名明确给出的原藏机构', () => {
  assert.deepEqual(shugeStorageBooks.find((book) => book.id === 'shuge-m-zhongjing-quanshu').holdings, ['台北故宫博物院']);
  assert.deepEqual(shugeStorageBooks.find((book) => book.id === 'shuge-m-shanghan-zhijie').holdings, ['南京中医药大学图书馆']);
  assert.deepEqual(shugeStorageBooks.find((book) => book.id === 'shuge-m-qiusi-jiejing').holdings, ['韩国国家图书馆']);
  assert.equal(shugeStorageBooks.filter((book) => book.holdings?.length).length, 3);
  assert.ok(shugeStorageBooks.every((book) => !book.holdings || book.holdings.every((name) => name && name !== '书格 Shuge')));
});

test('新增中文明清医籍支持简繁检索，且没有混入已排除的日文、德文或兽医书', () => {
  const storageIds = new Set(shugeStorageBooks.map((book) => book.id));
  const idsFor = (query) => searchIndex.filter((item) => item.type === 'book' && storageIds.has(item.url.split('#').at(-1)) && textOf(item).includes(query.toLowerCase())).map((item) => item.url.split('#').at(-1));
  assert.deepEqual(idsFor('仲景全書'), ['shuge-m-zhongjing-quanshu']);
  assert.deepEqual(idsFor('傷寒總病論'), ['shuge-m-shanghan-zongbinglun']);
  assert.equal(idsFor('新鍥藥性會元').length, 2);
  assert.deepEqual(idsFor('本草彙'), ['shuge-m-bencao-hui']);
  assert.deepEqual(idsFor('紹興本草圖畫'), ['shuge-m-shaoxing-bencao-tuhua']);
  assert.deepEqual(idsFor('易筋經外經圖說'), ['shuge-m-yijinjing-waijing']);
  assert.deepEqual(idsFor('針灸甲乙經'), ['shuge-m-zhenjiu-jia-yijing']);
  for (const title of ['产育全书', '本草图汇', '本草通串证图', '素问记闻', '司牧安骥集', '医学漫画史', '百科手稿包含寓言和医疗绘图']) {
    assert.ok(!shugeStorageBooks.some((book) => book.title === title), `不应纳入：${title}`);
  }
  assert.ok(shugeStorageBooks.every((book) => !/德文|日文撰写|木版色刷/.test(book.summary)));
});
