import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories } from '../src/data/books.ts';
import { keioFujikawaBooks } from '../src/data/keio-fujikawa-books.ts';
import { searchIndex } from '../src/scripts/search-index.js';

const textOf = (item) => `${item.text} ${item.title}`.toLowerCase();

test('庆应义塾大学富士川文库新增39册汉字医籍，采用研究阅览许可并直达原馆PDF', () => {
  assert.equal(keioFujikawaBooks.length, 39);
  assert.equal(books.filter((book) => book.sourceLabel === '庆应义塾大学图书馆').length, 39);
  assert.equal(books.filter((book) => book.id.startsWith('keio-fujikawa-')).length, 39);
  for (const [prefix, count] of [['keio-fujikawa-ho47-', 34], ['keio-fujikawa-chi22-', 3], ['keio-fujikawa-he10-', 2]]) {
    const series = keioFujikawaBooks.filter((book) => book.id.startsWith(prefix));
    assert.equal(series.length, count);
    assert.deepEqual(series.map((book) => Number(book.id.split('-').at(-1))), Array.from({ length: count }, (_, i) => i + 1));
  }
  for (const key of ['id', 'url', 'title', 'coverTitle']) {
    assert.equal(new Set(keioFujikawaBooks.map((book) => book[key])).size, 39, `${key} 应唯一`);
  }
  for (const book of keioFujikawaBooks) {
    assert.equal(book.language, '文言文');
    assert.equal(book.shelf, '海外馆藏');
    assert.equal(book.sourceLabel, '庆应义塾大学图书馆');
    assert.equal(book.licenseType, 'research-access', '不能把馆方数字图像误标为公版开放');
    assert.equal(book.license, '研究阅览免费 · 庆应义塾大学图书馆');
    assert.equal(book.format, '数字影像 · 原馆提供整本 PDF 下载');
    assert.ok(bookCategories.includes(book.category));
    assert.ok(book.author && book.year && book.summary && book.audience && book.coverMark && book.coverTitle && book.palette);
    assert.equal(book.highlights.length, 3);
    assert.ok(book.keywords.length >= 8);
    assert.equal(book.holdings, undefined, '原藏机构由 sourceLabel 明确，不重复添加');
    const url = new URL(book.url);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.hostname, 'iiif.lib.keio.ac.jp');
    assert.equal(url.search, '');
    assert.match(url.pathname, /^\/FJK\/F-(ho-47|chi-22|he-10)-\d+\/pdf\/F-(ho-47|chi-22|he-10)-\d+\.pdf$/);
    assert.ok(book.summary.includes('原馆数字图像仅供阅览并仅允许下载PDF，未经许可不得复制、转载或再发布；本站只链接原馆PDF，不转存。'));
    assert.match(book.summary, /本册为.+，原馆PDF共\d+页（按IIIF画布计）。$/);
    assert.match(book.highlights[2], /原PDF共\d+页$/);
  }
});

test('三套庆应医籍分别为吴氏重订本草纲目、中藏经与扁鹊心书，卷册和页数吻合', () => {
  const counts = Object.fromEntries(['中医经典', '临证各科', '本草与食疗', '医史与人文'].map((category) => [category, keioFujikawaBooks.filter((book) => book.category === category).length]));
  assert.deepEqual(counts, { '中医经典': 3, '临证各科': 2, '本草与食疗': 34, '医史与人文': 0 });

  const bencao = keioFujikawaBooks.filter((book) => book.id.startsWith('keio-fujikawa-ho47-'));
  assert.equal(bencao.reduce((sum, book) => sum + Number(book.summary.match(/原馆PDF共(\d+)页/)[1]), 0), 3390);
  assert.ok(bencao.every((book) => book.title.startsWith('吴氏重订本草纲目·') && book.year === '1655（清顺治十二年）'
    && book.author.includes('李时珍') && book.author.includes('吴毓昌') && book.category === '本草与食疗'
    && book.summary.includes('大和堂藏版') && book.summary.includes('唐本') && book.url.includes('/F-ho-47-')));
  assert.ok(bencao[0].title.includes('卷序与图卷上') && bencao[0].summary.includes('原馆PDF共121页'));
  assert.ok(bencao[19].title.includes('卷二十六') && bencao[19].summary.includes('原馆PDF共79页'));
  assert.ok(bencao[33].title.includes('卷五十一下至五十二') && bencao[33].summary.includes('原馆PDF共93页'));

  const zhongzang = keioFujikawaBooks.filter((book) => book.id.startsWith('keio-fujikawa-chi22-'));
  assert.equal(zhongzang.reduce((sum, book) => sum + Number(book.summary.match(/原馆PDF共(\d+)页/)[1]), 0), 66);
  assert.deepEqual(zhongzang.map((book) => book.title), ['卷上', '卷中', '卷下'].map((part) => `中藏经（附内昭法）·${part}（庆应义塾大学图书馆藏本）`));
  assert.ok(zhongzang.every((book) => book.author.includes('华佗') && book.category === '中医经典' && book.summary.includes('重刊、唐本') && book.url.includes('/F-chi-22-')));
  assert.ok(zhongzang.every((book) => book.summary.includes('原馆PDF共22页')));

  const pianque = keioFujikawaBooks.filter((book) => book.id.startsWith('keio-fujikawa-he10-'));
  assert.deepEqual(pianque.map((book) => [book.title.match(/·(第一册|第二册)/)?.[1], Number(book.summary.match(/原馆PDF共(\d+)页/)[1])]), [['第一册', 37], ['第二册', 27]]);
  assert.ok(pianque.every((book) => book.author.includes('窦材') && book.category === '临证各科' && book.summary.includes('附《神方》') && book.summary.includes('唐本') && book.url.includes('/F-he-10-')));
});

test('庆应新增条目支持简繁题名、作者、版本与馆藏名检索', () => {
  const ids = new Set(keioFujikawaBooks.map((book) => book.id));
  const idsFor = (query) => searchIndex.filter((item) => item.type === 'book' && ids.has(item.url.split('#').at(-1)) && textOf(item).includes(query.toLowerCase())).map((item) => item.url.split('#').at(-1));
  assert.equal(idsFor('吴氏重订本草纲目').length, 34);
  assert.equal(idsFor('吳氏重訂本草綱目').length, 34);
  assert.equal(idsFor('吴毓昌').length, 34);
  assert.equal(idsFor('中藏经').length, 3);
  assert.equal(idsFor('扁鵲心書').length, 2);
  assert.equal(idsFor('窦材').length, 2);
  assert.equal(idsFor('富士川文庫').length, 39);
  assert.equal(idsFor('唐本').length, 39);
  assert.equal(idsFor('大和堂').length, 34);
  assert.equal(new Set([...idsFor('吴氏重订本草纲目'), ...idsFor('中藏经'), ...idsFor('扁鹊心书')]).size, 39);
});
