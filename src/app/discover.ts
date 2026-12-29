/** البحث والتصفية: خيارات المستخدم محفوظة، والنتائج تُحسب من قائمة الأنشطة */
import { catalog, type CatalogItem } from '../data/catalog';
import { read, setVar, useVar } from '../lib/store';

export interface Filters {
  field: string[];
  group: string[];
  level: string[];
  mode: string[];
  length: string[];
  start: string;
}
export const noFilters: Filters = { field: [], group: [], level: [], mode: [], length: [], start: 'أي وقت' };
export const filterGroups: { key: Exclude<keyof Filters, 'start'>; label: string; options: string[] }[] = [
  {
    key: 'field',
    label: 'المجالات الرئيسية',
    options: [
      'علم البيانات والذكاء الاصطناعي',
      'الأمن السيبراني',
      'الحوسبة السحابية',
      'هندسة البرمجيات',
      'أنظمة الشبكات',
      'تطوير البرمجيات والتطبيقات',
      'هندسة الميكاترونكس',
      'البرامج التنفيذية',
    ],
  },
  { key: 'group', label: 'الفئة', options: ['كبار', 'ناشئون'] },
  { key: 'level', label: 'المستوى', options: ['مبتدئ', 'متوسط', 'متقدم'] },
  { key: 'mode', label: 'نمط الحضور', options: ['حضوري', 'عن بعد'] },
  { key: 'length', label: 'المدة', options: ['أسبوع أو أقل', 'حتى 4 أسابيع', 'أكثر من 4 أسابيع'] },
];
export const startOptions = ['أي وقت', 'ديسمبر ويناير', 'فبراير', 'مارس'];
export const sortOptions = ['الأقرب بداية', 'الأقصر مدة', 'الأطول مدة'];
export const kindChips = ['الكل', 'معسكر', 'برنامج', 'لقاء', 'ويبينار'];

const parse = (v: unknown): Filters => {
  try {
    return { ...noFilters, ...JSON.parse(String(v)) };
  } catch {
    return noFilters;
  }
};
export const useFilters = () => parse(useVar('filters'));
export const saveFilters = (f: Filters) => setVar('filters', JSON.stringify(f));
export const clearFilters = () => {
  setVar('filters', '');
  setVar('discover/kind', 'الكل');
};
export const chosen = (f: Filters) => [
  ...filterGroups.flatMap(({ key }) => f[key].map((value) => ({ key, value }))),
  ...(f.start !== noFilters.start ? [{ key: 'start' as const, value: f.start }] : []),
];
export const without = (f: Filters, key: keyof Filters, value: string): Filters =>
  key === 'start' ? { ...f, start: noFilters.start } : { ...f, [key]: f[key].filter((v) => v !== value) };
export const toggled = (f: Filters, key: Exclude<keyof Filters, 'start'>, value: string): Filters => ({
  ...f,
  [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
});

const lengthOf = (c: CatalogItem) => (c.weeks <= 1 ? 'أسبوع أو أقل' : c.weeks <= 4 ? 'حتى 4 أسابيع' : 'أكثر من 4 أسابيع');
const month = (c: CatalogItem) => +c.start.slice(5, 7);
const startOf = (c: CatalogItem) => (month(c) === 2 ? 'فبراير' : month(c) === 3 ? 'مارس' : 'ديسمبر ويناير');

export function matches(f: Filters, kind = 'الكل', sort = sortOptions[0]) {
  const ok = (picked: string[], value: string) => !picked.length || picked.includes(value);
  return catalog
    .filter(
      (c) =>
        (kind === 'الكل' || c.kind === kind) &&
        ok(f.field, c.field) &&
        ok(f.group, c.group) &&
        ok(f.level, c.level) &&
        ok(f.mode, c.mode) &&
        ok(f.length, lengthOf(c)) &&
        (f.start === noFilters.start || (!c.closed && startOf(c) === f.start)),
    )
    .sort(
      (a, b) =>
        Number(!!a.closed) - Number(!!b.closed) ||
        (sort === 'الأقصر مدة' ? a.weeks - b.weeks : sort === 'الأطول مدة' ? b.weeks - a.weeks : 0) ||
        a.start.localeCompare(b.start),
    );
}
export const countLabel = (n: number) => (n === 1 ? 'نشاط واحد' : n === 2 ? 'نشاطين' : n <= 10 ? `${n} أنشطة` : `${n} نشاطًا`);

/** توحيد الحروف حتى يلقى البحث الكلمة مهما كانت طريقة كتابتها */
const plain = (t: string) =>
  t
    .toLowerCase()
    .replace(/[\u064b-\u0652ـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
const stem = (w: string) => w.replace(/^(وال|بال|لل|ال)/, '');

export interface Found {
  id: string;
  kind: string;
  title: string;
  meta: string;
  field: string;
  expo?: boolean;
}
const everything: (Found & { text: string })[] = [
  ...catalog.map((c) => ({
    id: c.id,
    kind: c.kind as string,
    title: c.title,
    meta: c.closed ? `أُقيم ${c.date}` : `${c.length}، ${c.weeks ? 'يبدأ ' : ''}${c.date}`,
    field: c.field,
    text: `${c.title} ${c.en} ${c.field} ${c.kind}`,
  })),
  {
    id: 'saif',
    kind: 'معرض',
    title: 'معرض سيف',
    meta: '3 أيام، يبدأ الأحد 24 يناير',
    text: 'معرض سيف SAIF Expo الأمن والابتكار',
    field: 'expo',
    expo: true,
  },
  {
    id: 'hackathon',
    kind: 'هاكاثون',
    title: 'هاكاثون الذكاء الاصطناعي',
    meta: '48 ساعة، الموعد قريبًا',
    text: 'هاكاثون الذكاء الاصطناعي',
    field: 'expo',
    expo: true,
  },
  { id: 'madar', kind: 'فعالية', title: 'مدار', meta: '3 أيام، الموعد قريبًا', text: 'مدار فعالية تقنية', field: 'expo', expo: true },
];
export function search(query: string, kind = 'الكل'): Found[] {
  const words = plain(query).split(/\s+/).map(stem).filter(Boolean);
  if (!words.length) return [];
  return everything.filter(
    (e) =>
      words.every((w) => plain(e.text).includes(w)) &&
      (kind === 'الكل' || (kind === 'فعالية' ? !['معسكر', 'برنامج'].includes(e.kind) : e.kind === kind)),
  );
}

/** آخر عمليات البحث، الأحدث أولًا */
const starter = 'الذكاء الاصطناعي|الأمن السيبراني|معرض سيف';
export const useRecent = () =>
  String(useVar('search/recent') || starter)
    .split('|')
    .filter(Boolean);
export function remember(query: string) {
  const q = query.trim();
  if (!q) return;
  const now = String(read('search/recent') || starter).split('|');
  setVar('search/recent', [q, ...now.filter((x) => x !== q)].slice(0, 5).join('|'));
}
