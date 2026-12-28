import test from 'node:test';
import assert from 'node:assert/strict';
import { books } from '../src/data/books.ts';
import { locVolumeSets } from '../src/data/loc-volumes.ts';

test('美国国会图书馆64个书目全部有卷册总览，覆盖990个数字对象', () => {
  const sets = Object.values(locVolumeSets);
  const loc = books.filter((book) => book.sourceLabel === '美国国会图书馆');
  assert.equal(sets.length, 64);
  assert.equal(loc.length, 64);
  assert.equal(sets.reduce((sum, set) => sum + set.volumeCount, 0), 990);
  assert.equal(sets.reduce((sum, set) => sum + set.volumes.length, 0), 990);
  assert.equal(sets.reduce((sum, set) => sum + set.pageCount, 0), 42127);
  assert.equal(sets.reduce((sum, set) => sum + set.pdfCount, 0), 501);
  assert.equal(sets.filter((set) => set.pdfCount === set.volumeCount).length, 33);
  assert.equal(sets.filter((set) => set.pdfCount === 0).length, 31);

  for (const set of sets) {
    assert.equal(set.volumeCount, set.volumes.length);
    assert.equal(set.pdfCount, set.volumes.filter((volume) => volume.pdf).length);
    assert.equal(set.pageCount, set.volumes.reduce((sum, volume) => sum + volume.pages, 0));
    assert.ok(set.volumes.every((volume) => volume.pages > 0 && volume.caption));
    for (const volume of set.volumes) {
      assert.match(volume.viewer, /^https:\/\/www\.loc\.gov\/resource\/(?:lcnclscd\.[a-z0-9]+\.[a-z0-9]+|asian\.[a-z0-9]+_[a-z0-9]+)\/$/i);
      if (set.pdfCount) {
        assert.ok(volume.pdf, `${set.pid} 的每个卷册都应有整册 PDF`);
        assert.match(volume.pdf, /^https:\/\/tile\.loc\.gov\/storage-services\/public\/asian\/\w+_\w+\/\w+_\w+\.pdf$/);
        assert.equal(volume.pageUrls, undefined, 'PDF 卷册不必重复保存页图清单');
      } else {
        assert.equal(volume.pdf, undefined, '影像型卷册不得伪造整册 PDF 地址');
        assert.equal(volume.pageUrls?.length, volume.pages, `${set.pid} 每页都应有高清 JPEG 地址`);
        assert.ok(volume.pageUrls.every((url) => /^https:\/\/tile\.loc\.gov\/image-services\/iiif\/service:asian:lcnclscd:\w+:\w+:[A-Za-z0-9_.:-]+\/full\/(?:full|pct:100)\/0\/default\.jpg$/.test(url)));
      }
    }
    const book = loc.find((item) => item.volumesUrl === `/books/loc/${set.pid}/`);
    assert.ok(book, `缺少卷册导航对应书目卡片 ${set.pid}`);
    assert.equal(book.volumeCount, set.volumeCount);
    assert.equal(book.volumePdfCount, set.pdfCount);
    assert.equal(book.volumePageCount, set.pageCount);
    assert.ok(book.summary.includes(`共${set.volumeCount}个卷册单元、共${set.pageCount}页`) || book.summary.includes(`全部${set.volumeCount}个卷册单元均可整册下载PDF`) || book.summary.includes(`共${set.pageCount}页高清影像`));
    assert.ok(book.summary.includes('现改为卷册总览'));
    assert.ok(!book.summary.includes('本条目按钮直达'));
    if (set.pdfCount) {
      assert.equal(book.format, `数字馆藏 · ${set.volumeCount}个卷册单元，均可整册下载 PDF`);
      assert.ok(book.summary.includes(`全部${set.volumeCount}个卷册单元均可整册下载PDF`));
    } else {
      assert.equal(book.format, `数字馆藏 · ${set.volumeCount}个卷册单元、${set.pageCount}页，可在线阅读并逐页下载`);
      assert.ok(book.summary.includes(`原馆未提供整册PDF，但${set.volumeCount}个卷册单元、共${set.pageCount}页高清影像均可逐页打开或保存`));
    }
  }
});

test('两个关键书目分别覆盖全部PDF卷册与影像型逐页清单', () => {
  const pdfSet = locVolumeSets['2012402727'];
  assert.equal(pdfSet.volumeCount, 31);
  assert.equal(pdfSet.pdfCount, 31);
  assert.equal(pdfSet.pageCount, 1280);
  assert.equal(pdfSet.volumes[0].caption, 'Preface/Table of Contents');
  assert.equal(pdfSet.volumes[30].caption, 'Juan 30');
  assert.ok(pdfSet.volumes.every((volume) => volume.pdf?.includes('/2012402727_1A')));
  assert.ok(!pdfSet.volumes.some((volume) => volume.pageUrls));

  const imageSet = locVolumeSets['2012402210'];
  assert.equal(imageSet.volumeCount, 2);
  assert.equal(imageSet.pdfCount, 0);
  assert.equal(imageSet.pageCount, 159);
  assert.deepEqual(imageSet.volumes.map((volume) => volume.pages), [8, 151]);
  assert.ok(imageSet.volumes.every((volume) => !volume.pdf));
  assert.ok(imageSet.volumes.flatMap((volume) => volume.pageUrls).length === 159);
  assert.ok(imageSet.volumes.flatMap((volume) => volume.pageUrls).every((url) => url.startsWith('https://tile.loc.gov/image-services/iiif/')));
  const book = books.find((item) => item.id === 'loc-2012402210');
  assert.ok(book.summary.includes('原馆未提供整册PDF，但2个卷册单元、共159页高清影像均可逐页打开或保存'));
  assert.equal(book.volumesUrl, '/books/loc/2012402210/');
});

test('全部影像型书目的逐页直链相加为20,585页，PDF书目不混入影像型分支', () => {
  const sets = Object.values(locVolumeSets);
  const images = sets.filter((set) => set.pdfCount === 0);
  const pdfs = sets.filter((set) => set.pdfCount > 0);
  assert.equal(images.reduce((sum, set) => sum + set.pageCount, 0), 20585);
  assert.equal(images.reduce((sum, set) => sum + set.volumes.flatMap((volume) => volume.pageUrls ?? []).length, 0), 20585);
  assert.equal(pdfs.reduce((sum, set) => sum + set.pageCount, 0), 21542);
  assert.ok(pdfs.every((set) => set.volumes.every((volume) => volume.pdf && !volume.pageUrls)));
});
