import test from 'node:test';
import assert from 'node:assert/strict';
import { books, bookCategories } from '../src/data/books.ts';
import { guidelines, guidelineSpecialties } from '../src/data/guidelines.ts';
import { videos, videoCategories } from '../src/data/videos.ts';
import { works, workCategories } from '../src/data/works.ts';

test('图书总数与古籍来源分层正确', () => {
  assert.equal(books.length, 56);
  assert.equal(books.filter((book) => !book.shelf).length, 10);
  assert.equal(books.filter((book) => book.shelf === '通行读本').length, 4);
  assert.equal(books.filter((book) => book.shelf === '书格影印').length, 37);
  assert.equal(books.filter((book) => book.shelf === '海外馆藏').length, 5);
  assert.equal(books.filter((book) => book.category === '中医经典').length, 14);
  assert.equal(books.filter((book) => book.category === '临证各科').length, 9);
  assert.equal(books.filter((book) => book.category === '本草与食疗').length, 16);
  assert.equal(books.filter((book) => book.category === '医史与人文').length, 7);
  assert.equal(books.filter((book) => book.sourceLabel === '书格 Shuge').length, 37);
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
  assert.deepEqual([...hosts].sort(), ['id.lib.harvard.edu', 'wellcomecollection.org', 'www.loc.gov']);
  assert.equal(overseas.filter((book) => book.sourceLabel === '美国国会图书馆').length, 2);
  assert.equal(overseas.filter((book) => book.sourceLabel === 'Wellcome Collection').length, 2);
  assert.equal(overseas.filter((book) => book.sourceLabel === '哈佛大学图书馆').length, 1);
  const wellcome = overseas.filter((book) => book.sourceLabel === 'Wellcome Collection');
  assert.ok(wellcome.every((book) => book.format.includes('单页') && book.summary.includes('并非全本')));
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
