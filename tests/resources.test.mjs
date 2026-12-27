import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories } from '../src/data/books.ts';
import { guidelines, guidelineSpecialties } from '../src/data/guidelines.ts';
import { videos, videoCategories } from '../src/data/videos.ts';
import { works, workCategories } from '../src/data/works.ts';

test('图书总数与古籍来源分层正确', () => {
  assert.equal(books.length, 1105);
  assert.equal(books.filter((book) => !book.shelf).length, 10);
  assert.equal(books.filter((book) => book.shelf === '通行读本').length, 4);
  assert.equal(books.filter((book) => book.shelf === '书格影印').length, 37);
  assert.equal(books.filter((book) => book.shelf === '海外馆藏').length, 1054);
  assert.equal(books.filter((book) => book.category === '中医经典').length, 148);
  assert.equal(books.filter((book) => book.category === '临证各科').length, 809);
  assert.equal(books.filter((book) => book.category === '本草与食疗').length, 88);
  assert.equal(books.filter((book) => book.category === '医史与人文').length, 50);
  assert.equal(books.filter((book) => book.sourceLabel === '书格 Shuge').length, 37);
  assert.equal(books.filter((book) => book.id.startsWith('zysj-')).length, 225);
});

test('全部图书字段完整、ID 唯一且为 https 链接', () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length);
  assert.equal(new Set(books.map((book) => book.url)).size, books.length);
  for (const book of books) {
    assert.ok(book.title && book.author && book.year && book.summary && book.format && book.url);
    assert.ok(bookCategories.includes(book.category));
    assert.ok(book.highlights.length === 3);
    assert.match(book.url, /^https:\/\//);
    if (book.category === '中医经典') assert.ok(['通行读本', '书格影印', '海外馆藏'].includes(book.shelf));
  }
});

test('书格与海外馆藏条目来自明确机构且链接域名正确', () => {
  const shuge = books.filter((book) => book.shelf === '书格影印');
  assert.ok(shuge.every((book) => book.sourceLabel === '书格 Shuge'));
  assert.ok(shuge.every((book) => /^https:\/\/(www|old)\.shuge\.org\//.test(book.url)));
  assert.equal(new Set(shuge.map((book) => book.title)).size, shuge.length, '同一书格古籍不得重复收录');
  // 新增书格条目必须使用当前 www.shuge.org 的 /view/ 详情页。
  const currentShuge = shuge.filter((book) => book.id !== 'shuge-ben-cao-gang-mu'
    && book.id !== 'shuge-huangdi-neijing-suwen'
    && book.id !== 'shuge-xin-kan-ling-shu'
    && book.id !== 'shuge-he-jia-shi-shang-han-lun'
    && book.id !== 'shuge-bei-ji-qian-jin-yao-fang');
  assert.equal(currentShuge.length, 32);
  assert.ok(currentShuge.every((book) => /^https:\/\/www\.shuge\.org\/view\/[a-z0-9_]+\/$/.test(book.url)));
  const overseas = books.filter((book) => book.shelf === '海外馆藏');
  const hosts = new Set(overseas.map((book) => new URL(book.url).hostname));
  assert.deepEqual([...hosts].sort(), [
    'id.lib.harvard.edu',
    'resolver.staatsbibliothek-berlin.de',
    'waseda.primo.exlibrisgroup.com',
    'wellcomecollection.org',
    'www.loc.gov',
  ]);
  assert.equal(overseas.filter((book) => book.sourceLabel === '美国国会图书馆').length, 2);
  assert.equal(overseas.filter((book) => book.sourceLabel === 'Wellcome Collection').length, 2);
  assert.equal(overseas.filter((book) => book.sourceLabel === '哈佛大学图书馆').length, 1);
  assert.equal(overseas.filter((book) => book.sourceLabel === '早稻田大学图书馆').length, 968);
  assert.equal(overseas.filter((book) => book.sourceLabel === '柏林国立图书馆').length, 81);
  const wellcome = overseas.filter((book) => book.sourceLabel === 'Wellcome Collection');
  assert.ok(wellcome.every((book) => book.format.includes('单页') && book.summary.includes('并非全本')));
});

test('早稻田大学新增医学古籍为公版馆藏且不重复', () => {
  const waseda = books.filter((book) => book.id.startsWith('waseda-'));
  assert.equal(waseda.length, 824);
  assert.ok(waseda.every((book) => book.sourceLabel === '早稻田大学图书馆'));
  assert.ok(waseda.every((book) => book.shelf === '海外馆藏'));
  assert.ok(waseda.every((book) => /^https:\/\/waseda\.primo\.exlibrisgroup\.com\/discovery\/fulldisplay\?docid=alma\d+&context=L&vid=81SOKEI_WUNI:WINE$/.test(book.url)));
  assert.ok(waseda.every((book) => book.language === '日文/汉文'));
  assert.ok(waseda.every((book) => ['free-read', 'public-domain'].includes(book.licenseType)));
  assert.ok(waseda.every((book) => Array.isArray(book.keywords) && book.keywords.length >= 3));
  assert.ok(waseda.every((book) => book.highlights.length === 3));
  assert.ok(waseda.every((book) => book.format.startsWith('数字影像') || book.format.startsWith('馆藏记录')));
  assert.equal(new Set(waseda.map((book) => book.id)).size, waseda.length);
  assert.equal(new Set(waseda.map((book) => book.url)).size, waseda.length);
  assert.equal(new Set(waseda.map((book) => book.title)).size, waseda.length);
  assert.ok(waseda.some((book) => book.title.includes('医籍考')));
  assert.ok(waseda.some((book) => book.title.includes('药方选')));
  assert.ok(waseda.some((book) => book.format.startsWith('馆藏记录')));
  // 1931 年及以后的现代版权书不纳入电子书库。
  assert.ok(!waseda.some((book) => /黄帝内经素问译释|金匮要略语释|汉方概论/.test(book.title)));
});

test('中医世家新增医籍直链原始图书馆并按目录分类正确', () => {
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
  // 仅早稻田条目在中医世家页面附有逐册 PDF 链接；共 592 个。
  const pdfCount = waseda.reduce((sum, book) => {
    const match = book.format.match(/(\d+) 个 PDF 文件/);
    return sum + (match ? Number(match[1]) : 0);
  }, 0);
  assert.equal(pdfCount, 592);
  assert.ok(berlin.every((book) => book.format === '数字影像 · 原馆在线浏览'));
  const byCategory = (category) => zysj.filter((book) => book.category === category).length;
  assert.equal(byCategory('中医经典'), 35);
  assert.equal(byCategory('临证各科'), 168);
  assert.equal(byCategory('本草与食疗'), 12);
  assert.equal(byCategory('医史与人文'), 10);
});

test('指南、视听与作品目录保持完整', () => {
  assert.equal(guidelines.length, 23);
  assert.equal(guidelines.filter((item) => item.region === '中国').length, 7);
  assert.equal(guidelines.filter((item) => item.specialty === '中西医结合').length, 2);
  assert.ok(guidelines.every((item) => guidelineSpecialties.includes(item.specialty) && item.url.startsWith('http')));
  assert.equal(videos.length, 10);
  assert.ok(videos.every((item) => videoCategories.includes(item.category) && item.url.startsWith('https://')));
  assert.equal(workCategories.length, 5);
  assert.ok(works.length >= 1 && works.every((item) => workCategories.some((category) => category.id === item.category)));
});
