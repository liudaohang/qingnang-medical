import test from 'node:test';
import assert from 'node:assert/strict';
import { residency, residencyCategories } from '../src/data/residency.ts';

test('规培栏目只保留培训课程与操作视频，全部为在线视频', () => {
  assert.equal(residency.length, 49);
  const categoryCounts = Object.fromEntries(residencyCategories.map((category) => [
    category,
    residency.filter((item) => item.category === category).length,
  ]));
  assert.deepEqual(residencyCategories, ['培训课程', '操作视频']);
  assert.deepEqual(categoryCounts, { 培训课程: 4, 操作视频: 45 });
  assert.equal(new Set(residency.map((item) => item.id)).size, residency.length);
  assert.ok(residency.every((item) => item.format === '在线视频' && item.access === '在线播放'));
  assert.ok(residency.every((item) => item.url.startsWith('https://') && item.title && item.source && item.via));
  assert.ok(residency.every((item) => item.year && item.spec && item.description && item.focus.length === 3));
  assert.ok(residency.every((item) => residencyCategories.includes(item.category)));
  assert.ok(residency.every((item) => !/\.pdf(?:\?|$)/i.test(item.url) && !/PDF|Word|可下载|在线阅读/.test(`${item.format} ${item.access} ${item.spec}`)));
  assert.ok(!residency.some((item) => /管理办法|招收与考核实施办法|基地标准|教学活动指南|教学查房规范|教学门诊规范|技能培训中心工作指南|培训内容与标准/.test(item.title)));
});

test('规培资源只指向官方公开视频页面，操作视频来自人卫社和桂林医科大学', () => {
  const allowedHosts = new Set([
    'www.cmtopdr.com',
    'it.wchscu.cn',
    'www.bilibili.com',
    'www.glmu.edu.cn',
  ]);
  assert.ok(residency.every((item) => allowedHosts.has(new URL(item.url).hostname)));
  assert.ok(residency.every((item) => !/youtube|youtu\.be/i.test(JSON.stringify(item))));

  const operationVideos = residency.filter((item) => item.category === '操作视频');
  assert.equal(operationVideos.length, 45);
  assert.ok(operationVideos.every((item) => item.format === '在线视频' && item.access === '在线播放'));
  const renweiVideos = operationVideos.filter((item) => item.source === '人卫电子音像出版社');
  const glmuVideos = operationVideos.filter((item) => item.source === '桂林医科大学');
  assert.equal(renweiVideos.length, 15);
  assert.equal(glmuVideos.length, 30);
  assert.ok(renweiVideos.every((item) => item.via === '哔哩哔哩官方账号'));
  assert.ok(renweiVideos.every((item) => /^https:\/\/www\.bilibili\.com\/video\/BV[\w]+\/$/.test(item.url)));
  assert.ok(glmuVideos.every((item) => item.via === '临床医学院教学资源库'));
  assert.ok(glmuVideos.every((item) => /^https:\/\/www\.glmu\.edu\.cn\/lcyxzyk\/info\/108[67]\/\d+\.htm$/.test(item.url)));
  assert.ok(glmuVideos.some((item) => item.title === '电除颤术' && item.year === '2026'));
  assert.ok(glmuVideos.some((item) => item.title === '临床基本技能操作（24）：腰椎穿刺术' && item.year === '2023'));

  const courseVideos = residency.filter((item) => item.category === '培训课程');
  assert.equal(courseVideos.length, 4);
  assert.deepEqual(courseVideos.map((item) => item.source), [
    '北京协和医院 × 中国医学论坛报',
    '四川大学华西医院',
    '四川大学华西医院',
    '四川大学华西医院',
  ]);
});
