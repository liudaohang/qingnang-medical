import test from 'node:test';
import assert from 'node:assert/strict';
import { searchIndex, searchCounts, searchTypeLabels } from '../src/scripts/search-index.js';

const search = (query, type = 'all') => {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return searchIndex.filter((item) => {
    if (type !== 'all' && item.type !== type) return false;
    const haystack = `${item.text} ${item.typeLabel} ${item.meta}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
};

test('全站搜索索引覆盖图书、指南、工具、规培、视听与作品，条目链接和字段完整', () => {
  assert.equal(searchIndex.length, 1574);
  assert.deepEqual(searchCounts, { all: 1574, book: 1178, guideline: 315, tool: 25, video: 3, residency: 49, work: 4 });
  assert.deepEqual(Object.keys(searchTypeLabels), ['all', 'book', 'guideline', 'tool', 'video', 'residency', 'work']);
  for (const type of Object.keys(searchTypeLabels).filter((key) => key !== 'all')) {
    assert.equal(searchCounts[type], searchIndex.filter((item) => item.type === type).length);
  }
  assert.equal(new Set(searchIndex.map((item) => `${item.type}:${item.url}`)).size, searchIndex.length);
  assert.ok(searchIndex.every((item) => item.typeLabel && item.title && item.description && item.meta && item.text && item.url.startsWith('/')));
  assert.ok(searchIndex.every((item) => item.text.includes(item.title)));
  assert.ok(searchIndex.filter((item) => item.type === 'book').every((item) => item.typeLabel === '中医古籍'));
  assert.ok(searchIndex.filter((item) => item.type === 'guideline').every((item) => !/英文/.test(item.title + item.description + item.meta)));
  assert.ok(!searchIndex.some((item) => /OpenStax|OpenRN|StatPearls|ASCO|ESMO|NCCN|NICE|KDIGO|GINA|GOLD/.test(item.title)));
});

test('全站搜索可查到常见关键词、跨类型结果及馆藏关联词', () => {
  const hypertension = search('高血压');
  assert.equal(hypertension.length, 8);
  assert.ok(hypertension.every((item) => item.type === 'guideline'));
  assert.ok(hypertension.some((item) => item.title === '中国高血压防治指南（2024年修订版）'));
  assert.ok(search('GCS').some((item) => item.type === 'tool' && item.title.includes('格拉斯哥')));
  assert.ok(search('eGFR').some((item) => item.type === 'tool' && item.title.includes('eGFR')));
  assert.ok(search('针灸').some((item) => item.type === 'book'));
  assert.ok(search('心肺复苏').some((item) => item.type === 'residency'));
  assert.ok(search('柏林国立图书馆').some((item) => item.type === 'book'));
  assert.ok(search('Slg. Unschuld').some((item) => item.type === 'book'));
  assert.equal(search('规培').length, 49, '含“规培”的旧英文书籍已不再被搜索到');
  assert.ok(search('高血压', 'guideline').every((item) => item.type === 'guideline'));
  assert.equal(search('高血压', 'tool').length, 0);
  assert.equal(search('不存在的检索词青囊XYZ').length, 0);
  assert.ok(search('高血压 心血管').length >= 1);
  assert.ok(search('高血压 心血管').every((item) => `${item.text} ${item.typeLabel} ${item.meta}`.includes('高血压') && `${item.text} ${item.typeLabel} ${item.meta}`.includes('心血管')));
});
