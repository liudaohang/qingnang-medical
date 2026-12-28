import test from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../src/data/site.ts';

test('站点品牌与一级导航使用青囊传承，公开导航不再列英文书栏目', () => {
  assert.equal(site.name, '青囊传承');
  assert.equal(site.englishName, 'qncc.net');
  assert.equal(site.author.name, '刘平庄');
  assert.equal(site.author.role, '广州医科大学附属中医医院肿瘤中心');
  assert.ok(!/医学硕士|硕士生导师|副教授|副主任中医师|百度健康|health\.baidu\.com/.test(JSON.stringify(site)));
  assert.ok(!/肿瘤一区/.test(JSON.stringify(site)));
  assert.match(site.author.bio, /业余时间手工搭建/);
  assert.match(site.author.bio, /帮助更多医学爱好者学习/);
  assert.deepEqual(site.author.profileLinks.map((link) => link.label), ['医院官方专家页']);
  assert.ok(site.description.startsWith('青囊传承'));
  assert.match(site.description, /只收中文/);
  assert.ok(!/西医开放教材/.test(site.description));
  assert.deepEqual(site.nav.map((item) => item.label), [
    '首页',
    '中医古籍',
    '指南共识',
    '医学工具',
    '规培资源',
    '医学视听',
    '个人作品',
    '关于本站',
  ]);
  assert.ok(!site.nav.some((item) => item.href === '/western/'));
  assert.equal(new Set(site.nav.map((item) => item.href)).size, site.nav.length);
});
