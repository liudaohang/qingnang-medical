// @ts-nocheck
// Build-time search index. The browser fetches this as a separate JSON asset so the
// search page itself stays small and interactive while the index is loading.
import { books, bookHoldings } from '../data/books.ts';
import { guidelines } from '../data/guidelines.ts';
import { residency } from '../data/residency.ts';
import { videos } from '../data/videos.ts';
import { works, workCategories } from '../data/works.ts';
import { tools } from './tools.js';

export const searchIndex = [
  ...books.map((b) => ({ type: 'book', typeLabel: '中医古籍', title: b.title, description: b.summary, url: `/books/#${b.id}`, meta: `${b.category} · ${b.sourceLabel || b.language} · ${b.license}`, text: `${b.title} ${b.englishTitle || ''} ${b.author} ${b.summary} ${b.highlights.join(' ')} ${(b.keywords || []).join(' ')} ${b.category} ${b.language} ${b.license} ${b.audience} ${b.sourceLabel || ''} ${b.shelf || ''} ${bookHoldings(b).join(' ')}` })),
  ...guidelines.map((g) => ({ type: 'guideline', typeLabel: '指南共识', title: g.title, description: g.summary, url: `/guidelines/#${g.id}`, meta: `${g.region} · ${g.organization} · ${g.year} · ${g.specialty}`, text: `${g.title} ${g.issuer} ${g.organization} ${g.summary} ${g.keywords.join(' ')} ${g.specialty} ${g.region} ${g.year} ${g.access} ${g.via ?? ''}` })),
  ...tools.map((t) => ({ type: 'tool', typeLabel: '医学工具', title: t.name, description: t.summary, url: `/tools/${t.id}/`, meta: `${t.category} · ${t.shortName}`, text: `${t.name} ${t.shortName} ${t.category} ${t.summary} ${t.keywords.join(' ')} ${t.evidence}` })),
  ...videos.map((v) => ({ type: 'video', typeLabel: '医学视听', title: v.name, description: v.description, url: `/videos/#${v.id}`, meta: `${v.source} · ${v.provider} · ${v.category}`, text: `${v.name} ${v.provider} ${v.category} ${v.description} ${v.focus.join(' ')} ${v.language} ${v.level} ${v.source}` })),
  ...residency.map((r) => ({ type: 'residency', typeLabel: '规培资源', title: r.title, description: r.description, url: `/residency/#${r.id}`, meta: `${r.category} · ${r.source} · ${r.access}`, text: `${r.title} ${r.category} ${r.source} ${r.via} ${r.format} ${r.access} ${r.year || ''} ${r.spec || ''} ${r.description} ${r.focus.join(' ')} ${r.note || ''}` })),
  ...works.map((w) => ({ type: 'work', typeLabel: '个人作品', title: w.title, description: w.summary, url: `/works/#${w.slug}`, meta: `${workCategories.find((c) => c.id === w.category)?.name || ''} · ${w.type} · ${w.date}`, text: `${w.title} ${w.type} ${w.summary} ${w.tags.join(' ')}` })),
];

export const searchCounts = { all: searchIndex.length, book: books.length, guideline: guidelines.length, tool: tools.length, video: videos.length, residency: residency.length, work: works.length };
export const searchTypeLabels = { all: '全部', book: '图书', guideline: '指南共识', tool: '工具', video: '视听', residency: '规培', work: '作品' };
