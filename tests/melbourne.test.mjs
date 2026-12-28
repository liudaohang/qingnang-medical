import test from 'node:test';
import assert from 'node:assert/strict';
import { books } from '../src/data/books.ts';
import { melbourneBooks } from '../src/data/melbourne-books.ts';
import { searchIndex } from '../src/scripts/search-index.js';

const SEARCH_TEXT = (item) => `${item.text} ${item.typeLabel} ${item.meta}`.toLowerCase();

test('墨尔本大学 Thomas Chong Collection 只新增 28 条中文中医古籍及可下载原馆 PDF', () => {
  assert.equal(melbourneBooks.length, 28);
  assert.equal(books.filter((book) => book.sourceLabel === '墨尔本大学图书馆').length, 28);
  assert.deepEqual(melbourneBooks.map((book) => book.id), Array.from({ length: 28 }, (_, index) => `melb-${356862 + index}`));
  const allowedCategories = ['中医经典', '临证各科', '本草与食疗'];
  for (const book of melbourneBooks) {
    assert.match(book.id, /^melb-3568(?:6[2-9]|7\d|8[0-9])$/);
    assert.equal(book.sourceLabel, '墨尔本大学图书馆');
    assert.equal(book.shelf, '海外馆藏');
    assert.equal(book.language, '文言文');
    assert.equal(book.license, '公版古籍 · 墨尔本大学图书馆');
    assert.equal(book.licenseType, 'public-domain');
    assert.equal(book.format, '数字影像 · 原馆提供 PDF 下载');
    assert.match(book.url, /^https:\/\/minerva-access\.unimelb\.edu\.au\/server\/api\/core\/bitstreams\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/content$/);
    assert.ok(book.title.includes('墨尔本大学图书馆藏本'));
    assert.ok(allowedCategories.includes(book.category));
    assert.ok(book.year && book.author && book.audience && book.coverTitle && book.coverMark && book.palette);
    assert.equal(book.highlights.length, 3);
    assert.ok(book.summary.includes('墨尔本大学图书馆') && book.summary.includes('Thomas Chong Collection'));
    assert.ok(book.summary.includes('版权已过期') && book.summary.includes('公版') && book.summary.includes('PDF'));
    assert.ok(book.keywords.includes('墨尔本大学图书馆') && book.keywords.includes('Thomas Chong Collection') && book.keywords.includes('中医古籍'));
    assert.ok(bookHoldingsSafe(book).includes('墨尔本大学图书馆'));
  }
  assert.equal(new Set(melbourneBooks.map((book) => book.id)).size, 28);
  assert.equal(new Set(melbourneBooks.map((book) => book.url)).size, 28);
  assert.equal(new Set(melbourneBooks.map((book) => book.title)).size, 28);
  assert.equal(new Set(melbourneBooks.map((book) => book.coverTitle)).size, 28);
});

function bookHoldingsSafe(book) {
  return book.holdings?.length ? book.holdings : [book.sourceLabel];
}

test('墨尔本新增条目按著作与册次完整，排除西医译著及非医学科学图册', () => {
  const titles = melbourneBooks.map((book) => book.title);
  assert.equal(melbourneBooks.filter((book) => book.title.startsWith('校正增圖東醫寶鑑·')).length, 16);
  assert.equal(melbourneBooks.filter((book) => book.title.startsWith('溫熱經緯（')).length, 4);
  assert.equal(melbourneBooks.filter((book) => book.title.startsWith('醫書八種：')).length, 2);
  assert.ok(titles.some((title) => title.startsWith('醫林改錯')));
  assert.ok(titles.some((title) => title.startsWith('王氏醫案（卷1–2）暨醫案續編（卷1）')));
  assert.ok(titles.some((title) => title.startsWith('醫案續編（卷2–8）')));
  assert.ok(titles.some((title) => title.startsWith('隨息居飲食譜')));
  assert.ok(titles.some((title) => title.startsWith('隨息居霍亂論')));
  assert.ok(titles.some((title) => title.startsWith('馬培之先生評外科症治全生')));
  for (const part of ['目錄', '內景篇卷1–2', '內景篇卷3–4', '外形篇卷1–2', '外形篇卷3', '外形篇卷4', '雜病篇卷1', '雜病篇卷2', '雜病篇卷3–4', '雜病篇卷5–6', '雜病篇卷7–8', '雜病篇卷9–10', '雜病篇卷11', '湯液篇卷1', '湯液篇卷2–3', '鍼灸篇']) {
    assert.ok(titles.includes(`校正增圖東醫寶鑑·${part}（墨尔本大学图书馆藏本）`), `缺少东医宝鉴册次：${part}`);
  }
  // 原馆确有数字化影像，但属于西医译著、西医妇科或普通科学图册，不冒充中医古籍。
  for (const suffix of [356853, 356854, 356855, 356856, 356857, 356858, 356859, 356860, 356861, 356890, 356891, 356892, 356893, 356894]) {
    assert.ok(!books.some((book) => book.id === `melb-${suffix}`), `不应收录 melb-${suffix}`);
  }
});

test('墨尔本新增 28 册可被原文与简体关键词检索到', () => {
  assert.equal(searchIndex.filter((item) => item.type === 'book' && SEARCH_TEXT(item).includes('墨尔本大学')).length, 28);
  assert.equal(searchIndex.filter((item) => item.type === 'book' && SEARCH_TEXT(item).includes('墨尔本大学图书馆')).length, 28);
  assert.ok(searchIndex.some((item) => item.type === 'work' && item.url === '/works/#qingnang-classics-catalog' && SEARCH_TEXT(item).includes('墨尔本大学')));
  assert.equal(searchIndex.filter((item) => SEARCH_TEXT(item).includes('东医宝鉴') && item.url.startsWith('/books/#melb-')).length, 16);
  assert.equal(searchIndex.filter((item) => item.type === 'book' && SEARCH_TEXT(item).includes('东医宝鉴') && !item.url.startsWith('/books/#melb-') && !item.url.startsWith('/books/#nlk-dongui-')).length, 2);
  assert.equal(searchIndex.filter((item) => item.type === 'book' && SEARCH_TEXT(item).includes('东医宝鉴') && item.url.startsWith('/books/#nlk-dongui-')).length, 25);
  assert.ok(searchIndex.some((item) => item.url === '/books/#melb-356862' && SEARCH_TEXT(item).includes('医林改错')));
  assert.ok(searchIndex.some((item) => item.url === '/books/#melb-356866' && SEARCH_TEXT(item).includes('温热经纬')));
  assert.ok(searchIndex.some((item) => item.url === '/books/#melb-356889' && SEARCH_TEXT(item).includes('外科症治全生')));
});
