import test from 'node:test';
import assert from 'node:assert/strict';
import { guidelines } from '../src/data/guidelines.ts';
import { tools } from '../src/scripts/tools.js';
import { oncologyTools } from '../src/scripts/oncology-tools.js';

test('英文指南不进入公开目录，曾断连的工具链接已改到可访问入口', () => {
  assert.ok(guidelines.every((entry) => entry.language === '中文'));
  assert.ok(!guidelines.some((entry) => ['nice-ng136', 'nice-ng28', 'nice-ng238', 'nice-ng106', 'who-hypertension-2021', 'kdigo-ckd-2024', 'asco-nsclc-without-driver-living-2025'].includes(entry.id)));
  assert.ok(!guidelines.some((entry) => /nice\.org\.uk|pmc\.ncbi\.nlm\.nih\.gov\/articles/i.test(entry.url)));

  const hba1c = tools.find((tool) => tool.id === 'hba1c');
  assert.deepEqual(hba1c.sources.map((source) => source.url), ['https://ngsp.org/ifccngsp.asp']);
  assert.ok(!JSON.stringify(tools).includes('www.ngsp.org'));

  const calvert = oncologyTools.find((tool) => tool.id === 'calvert-carboplatin');
  assert.ok(calvert.sources.some((source) => source.url === 'https://doi.org/10.1200/JCO.1989.7.11.1748'));
  assert.ok(calvert.sources.some((source) => source.url === 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12644916/'));
  assert.ok(!JSON.stringify([...tools, ...oncologyTools]).includes('Carboplatin_Information_Letter.pdf'));
  assert.ok(!JSON.stringify([...tools, ...oncologyTools]).includes('ctep.cancer.gov'));
});
