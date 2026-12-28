import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories } from '../src/data/books.ts';
import { koreaNlkBooks } from '../src/data/korea-nlk-books.ts';
import { searchIndex } from '../src/scripts/search-index.js';

const textOf = (item) => `${item.text} ${item.title}`.toLowerCase();

test('韩国国家图书馆新增34册公版中文医籍，分属三套完整数字化典籍', () => {
  assert.equal(koreaNlkBooks.length, 34);
  assert.equal(books.filter((book) => book.sourceLabel === '韩国国家图书馆').length, 34);
  assert.equal(books.filter((book) => book.id.startsWith('nlk-')).length, 34);
  for (const [prefix, count] of [['nlk-dongui-', 25], ['nlk-jejung-', 5], ['nlk-hyangyak-', 4]]) {
    const series = koreaNlkBooks.filter((book) => book.id.startsWith(prefix));
    assert.equal(series.length, count);
    assert.deepEqual(series.map((book) => Number(book.id.split('-').at(-1))), Array.from({ length: count }, (_, i) => i + 1));
  }
  for (const key of ['id', 'url', 'title', 'coverTitle']) {
    assert.equal(new Set(koreaNlkBooks.map((book) => book[key])).size, 34, `${key} 应唯一`);
  }
  for (const book of koreaNlkBooks) {
    assert.equal(book.language, '文言文');
    assert.equal(book.shelf, '海外馆藏');
    assert.equal(book.sourceLabel, '韩国国家图书馆');
    assert.equal(book.licenseType, 'public-domain');
    assert.equal(book.license, '公版古籍 · Wikimedia Commons（韩国国家图书馆扫描）');
    assert.equal(book.format, '数字影像 · Wikimedia Commons 提供分册 PDF 下载');
    assert.ok(bookCategories.includes(book.category));
    assert.ok(book.author && book.year && book.summary && book.audience && book.coverMark && book.coverTitle && book.palette);
    assert.equal(book.highlights.length, 3);
    assert.ok(book.keywords.length >= 8);
    assert.equal(book.holdings, undefined, '原藏馆由 sourceLabel 明确为韩国国家图书馆，不重复添加');

    const url = new URL(book.url);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.hostname, 'upload.wikimedia.org');
    assert.equal(url.search, '');
    assert.ok(decodeURIComponent(url.pathname).endsWith('.pdf'));
    assert.match(decodeURIComponent(url.pathname), /^\/wikipedia\/commons\/[0-9a-f]\/[0-9a-f]{2}\/CNTS-\d+_\d+_/);
    assert.match(book.summary, /原PDF共\d+页，约[\d.]+ MB。韩国国家图书馆数字馆藏经Wikimedia Commons开放，Commons元数据标注 Public domain（PD-South Korea／PD-scan）。$/);
  }
});

test('东医宝鉴25册、济众新编5册、乡药集成方4册的元数据和页数吻合', () => {
  const counts = Object.fromEntries(['中医经典', '临证各科', '本草与食疗', '医史与人文'].map((category) => [category, koreaNlkBooks.filter((book) => book.category === category).length]));
  assert.deepEqual(counts, { '中医经典': 25, '临证各科': 9, '本草与食疗': 0, '医史与人文': 0 });

  const dongui = koreaNlkBooks.filter((book) => book.id.startsWith('nlk-dongui-'));
  assert.equal(dongui.reduce((sum, book) => sum + Number(book.summary.match(/原PDF共(\d+)页/)[1]), 0), 3148);
  assert.ok(dongui.every((book) => book.title.startsWith('东医宝鉴·第') && book.year === '1613（朝鲜光海君五年）'
    && book.author.includes('许浚') && book.category === '中医经典' && book.summary.includes('五台山史库本')
    && book.summary.includes('1613年内医院初刊本') && decodeURIComponent(new URL(book.url).pathname).includes('CNTS-00047967907_')));
  assert.equal(dongui[0].coverTitle, '东医宝鉴·第01册');
  assert.ok(dongui[0].summary.includes('本册为第一册，原PDF共124页'));
  assert.ok(dongui[24].summary.includes('本册为第二十五册，原PDF共136页'));

  const jejung = koreaNlkBooks.filter((book) => book.id.startsWith('nlk-jejung-'));
  assert.equal(jejung.reduce((sum, book) => sum + Number(book.summary.match(/原PDF共(\d+)页/)[1]), 0), 633);
  assert.ok(jejung.every((book) => book.title.startsWith('济众新编·第') && book.year === '1799（朝鲜正祖二十三年）'
    && book.author.includes('康命吉') && book.category === '临证各科' && book.summary.includes('八卷五册')
    && book.summary.includes('1799年木版本') && decodeURIComponent(new URL(book.url).pathname).includes('CNTS-00047978221_')));
  assert.ok(jejung[4].summary.includes('本册为第五册，原PDF共111页'));

  const hyangyak = koreaNlkBooks.filter((book) => book.id.startsWith('nlk-hyangyak-'));
  assert.equal(hyangyak.reduce((sum, book) => sum + Number(book.summary.match(/原PDF共(\d+)页/)[1]), 0), 793);
  assert.ok(hyangyak.every((book) => book.title.startsWith('乡药集成方·第') && book.year === '1942年杏林书院刊本（原书1433年成书）'
    && book.author.includes('俞孝通') && book.category === '临证各科' && book.year.includes('原书1433年成书') && book.summary.includes('1433')
    && book.summary.includes('1942年杏林书院刊本') && book.summary.includes('不把它误作1433年原刊本')
    && decodeURIComponent(new URL(book.url).pathname).includes('CNTS-00047980369_')));
  assert.ok(hyangyak[0].summary.includes('本册为第一册，原PDF共294页'));
  assert.ok(hyangyak[3].summary.includes('本册为第四册，原PDF共25页'));
});

test('韩国国家图书馆新增条目支持中文繁体、简体与韩文检索', () => {
  const koreaIds = new Set(koreaNlkBooks.map((book) => book.id));
  const idsFor = (query) => searchIndex.filter((item) => item.type === 'book' && koreaIds.has(item.url.split('#').at(-1)) && textOf(item).includes(query.toLowerCase())).map((item) => item.url.split('#').at(-1));
  assert.equal(idsFor('동의보감').length, 25);
  assert.equal(idsFor('제중신편').length, 5);
  assert.equal(idsFor('향약집성방').length, 4);
  assert.equal(idsFor('東醫寶鑑').length, 25);
  assert.equal(idsFor('濟衆新編').length, 5);
  assert.equal(idsFor('鄕藥集成方').length, 4);
  assert.equal(idsFor('五臺山史庫本').length, 25);
  assert.equal(idsFor('东医宝鉴').length, 25);
  assert.equal(idsFor('济众新编').length, 5);
  assert.equal(idsFor('乡药集成方').length, 4);
  assert.equal(new Set([...idsFor('동의보감'), ...idsFor('제중신편'), ...idsFor('향약집성방')]).size, 34);
});
