import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookLicenseLabels } from '../src/data/books.ts';
import { ubcBooks } from '../src/data/ubc-books.ts';
import { searchIndex } from '../src/scripts/search-index.js';

const SEARCH_TEXT = (item) => `${item.text} ${item.typeLabel} ${item.meta}`.toLowerCase();

test('UBC Library 只新增 7 册中文医籍，标注研究阅览许可及整册 PDF 地址', () => {
  assert.equal(ubcBooks.length, 7);
  assert.equal(books.filter((book) => book.sourceLabel === '不列颠哥伦比亚大学图书馆').length, 7);
  assert.equal(bookLicenseLabels['research-access'], '研究阅览免费');
  const expected = [
    ['ubc-10368541', '1.0368541'], ['ubc-10368542', '1.0368542'], ['ubc-10368522', '1.0368522'], ['ubc-10368536', '1.0368536'],
    ['ubc-10362546', '1.0362546'], ['ubc-10362552', '1.0362552'], ['ubc-10362281', '1.0362281'],
  ];
  assert.deepEqual(ubcBooks.map((book) => [book.id, new URL(book.url).pathname.split('/').at(-2)]), expected);
  for (const book of ubcBooks) {
    assert.equal(book.sourceLabel, '不列颠哥伦比亚大学图书馆');
    assert.equal(book.shelf, '海外馆藏');
    assert.equal(book.language, '文言文');
    assert.equal(book.licenseType, 'research-access');
    assert.match(book.license, /研究阅览免费.*UBC图书馆/);
    assert.match(book.format, /原馆提供整册 PDF 下载/);
    assert.match(book.url, /^https:\/\/open\.library\.ubc\.ca\/media\/download\/pdf\/chineserare\/1\.\d{7}\/0$/);
    assert.ok(book.title.includes('不列颠哥伦比亚大学图书馆藏本'));
    assert.ok(book.year && book.author && book.audience && book.coverTitle && book.coverMark && book.palette);
    assert.equal(book.highlights.length, 3);
    assert.ok(book.summary.includes('UBC Library'));
    assert.ok(book.summary.includes('研究与参考') && book.summary.includes('未经UBC Digitization Centre许可不得出版、复制'));
    assert.ok(book.summary.includes('原馆公开下载') && book.summary.includes('不转存'));
    assert.ok(book.keywords.includes('不列颠哥伦比亚大学图书馆') && book.keywords.includes('UBC Library') && book.keywords.includes('中医古籍'));
    assert.equal(book.holdings, undefined, '直接来源由 sourceLabel 推导，不强加其他原藏馆');
    assert.ok(bookHoldingsSafe(book).includes('不列颠哥伦比亚大学图书馆'));
  }
  assert.equal(new Set(ubcBooks.map((book) => book.id)).size, 7);
  assert.equal(new Set(ubcBooks.map((book) => book.url)).size, 7);
  assert.equal(new Set(ubcBooks.map((book) => book.title)).size, 7);
  assert.equal(new Set(ubcBooks.map((book) => book.coverTitle)).size, 7);
});

function bookHoldingsSafe(book) {
  return book.holdings?.length ? book.holdings : [book.sourceLabel];
}

test('UBC 新增条目分别来自庞镜塘与梁氏中医旧藏，册次、卷数与来源可核对', () => {
  const nanjing = ubcBooks.filter((book) => book.title.startsWith('圖註八十一難經'));
  assert.equal(nanjing.length, 4);
  assert.ok(nanjing.every((book) => book.author.includes('扁鹊') && book.author.includes('张世贤') && book.year === '1510（明正德五年）' && book.category === '中医经典'));
  assert.ok(nanjing.every((book) => book.summary.includes('Asian Rare-4 no.92') && book.summary.includes('Pang Jingtang Collection') && book.summary.includes('卷二首叶残缺')));
  for (const [ordinal, pages] of [['第一冊', 98], ['第二冊', 88], ['第三冊', 94], ['第四冊', 64]]) {
    assert.ok(nanjing.some((book) => book.title.includes(`（${ordinal}）`) && book.summary.includes(`本册为${ordinal}，共${pages}页`)), `缺少难经${ordinal}`);
  }
  assert.equal(nanjing.find((book) => book.title.includes('（第三冊）')).id, 'ubc-10368522');
  assert.equal(nanjing.find((book) => book.title.includes('（第四冊）')).id, 'ubc-10368536');

  const guide = ubcBooks.filter((book) => book.title.startsWith('種福堂續選臨證指南'));
  assert.equal(guide.length, 2);
  assert.ok(guide.every((book) => book.author.includes('叶天士') && book.category === '临证各科' && book.year === '清末（1821–1911）'));
  assert.ok(guide.every((book) => book.summary.includes('Asian Rare-5 no.167') && book.summary.includes('Leung Collection of Traditional Chinese Medicine') && book.summary.includes('温病')));
  for (const [ordinal, pages] of [['第一冊', 196], ['第二冊', 204]]) {
    assert.ok(guide.some((book) => book.title.includes(`（${ordinal}）`) && book.summary.includes(`本册为${ordinal}，共${pages}页`)));
  }

  assert.equal(ubcBooks.filter((book) => book.title.startsWith('理瀹駢文摘要')).length, 1);
  const plasters = ubcBooks.find((book) => book.title.startsWith('理瀹駢文摘要'));
  assert.equal(plasters.id, 'ubc-10362281');
  assert.ok(plasters.author.includes('吴师机') && plasters.year === '1887（清光绪十三年）' && plasters.category === '临证各科');
  assert.ok(plasters.summary.includes('Asian Rare-5 no.111') && plasters.summary.includes('二十一种膏药'));
  assert.ok(plasters.summary.includes('一册166页') && plasters.summary.includes('膏药熬制方法'));
});

test('UBC 新增条目支持简体、繁体与馆藏名检索', () => {
  const ubcIndex = searchIndex.filter((item) => item.type === 'book' && item.url.includes('#ubc-'));
  assert.equal(ubcIndex.length, 7);
  assert.equal(ubcIndex.filter((item) => SEARCH_TEXT(item).includes('不列颠哥伦比亚大学图书馆')).length, 7);
  assert.equal(ubcIndex.filter((item) => SEARCH_TEXT(item).includes('ubc')).length, 7);
  assert.equal(ubcIndex.filter((item) => SEARCH_TEXT(item).includes('图注八十一难经')).length, 4);
  assert.equal(ubcIndex.filter((item) => SEARCH_TEXT(item).includes('种福堂续选临证指南')).length, 2);
  assert.equal(ubcIndex.filter((item) => SEARCH_TEXT(item).includes('黄元御全集')).length, 0);
});
