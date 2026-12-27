import test from 'node:test';
import assert from 'node:assert/strict';
import { residency, residencyCategories } from '../src/data/residency.ts';

test('规培资源目录包含培训内容与操作视频，并标注访问方式', () => {
  assert.equal(residency.length, 58);
  const categoryCounts = Object.fromEntries(residencyCategories.map((category) => [
    category,
    residency.filter((item) => item.category === category).length,
  ]));
  assert.deepEqual(categoryCounts, { 培训内容: 13, 操作视频: 45 });
  assert.equal(new Set(residency.map((item) => item.id)).size, residency.length);
  assert.equal(residency.filter((item) => item.access.includes('可下载')).length, 7);
  assert.equal(residency.filter((item) => item.access.includes('在线阅读')).length, 3);
  assert.equal(residency.filter((item) => item.access.includes('在线播放')).length, 49);
  assert.deepEqual(
    Object.fromEntries([...new Set(residency.map((item) => item.format))].map((format) => [
      format,
      residency.filter((item) => item.format === format).length,
    ])),
    { 网页: 2, PDF: 6, '网页 + Word': 1, 在线视频: 49 },
  );
  assert.ok(residency.every((item) => item.url.startsWith('https://') && item.title && item.source && item.via));
  assert.ok(residency.every((item) => item.year && item.spec && item.description && item.focus.length === 3));
  assert.ok(residency.every((item) => residencyCategories.includes(item.category)));
});

test('规培资源只指向官方或公开机构，操作视频来自人卫社和桂林医科大学公开资源', () => {
  const allowedHosts = new Set([
    'www.gov.cn',
    'www.nhc.gov.cn',
    'ccgme-newslogin.oss-cn-beijing.aliyuncs.com',
    'www.rjh.com.cn',
    'www.bj-fxh.com.cn',
    'www.cmda.net',
    'oss.nxsyy.com',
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

  const trainingVideos = residency.filter((item) => item.category === '培训内容' && item.format === '在线视频');
  assert.deepEqual(trainingVideos.map((item) => item.source), [
    '北京协和医院 × 中国医学论坛报',
    '四川大学华西医院',
    '四川大学华西医院',
    '四川大学华西医院',
  ]);
});
