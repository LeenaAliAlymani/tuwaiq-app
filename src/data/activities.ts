import type { Activity } from '../ui/ActivityCard';
import type { Expo } from './expos';
import { findActivity, type CatalogItem } from './catalog';

const tones = { معسكر: 'camp', برنامج: 'program', لقاء: 'meet', ويبينار: 'meet' } as const;
const place = (c: CatalogItem) => (c.mode === 'حضوري' ? 'حضوري في الرياض' : 'عن بُعد');

/** بطاقة النشاط كما تظهر في صفحات القوائم */
export const cardOf = (c: CatalogItem): Activity => ({
  id: c.id,
  photo: c.photo,
  kind: c.kind,
  tone: tones[c.kind],
  title: c.title,
  en: c.en,
  meta: `${c.length}، ${place(c)}`,
  audience: c.group,
  date: c.closed ? `أُقيم ${c.date}` : c.weeks ? `يبدأ ${c.date}` : `${c.date}، ${c.time.split(' –')[0]}`,
  closed: c.closed,
  closing: c.closing,
});
/** بطاقة مختصرة لصفوف السحب في الرئيسيات */
const short = (id: string, photo?: string): Activity => {
  const card = cardOf(findActivity(id));
  return { ...card, tone: 'camp', en: undefined, audience: 'الجميع', photo: photo ?? card.photo };
};
const related = (id: string, photo?: string): Activity => {
  const c = findActivity(id);
  const card = cardOf(c);
  return { ...card, tone: 'camp', audience: c.level, photo: photo ?? card.photo, date: c.closing ? 'يُغلق التسجيل قريبًا' : card.date };
};

export const agentsFull: Activity = { ...cardOf(findActivity('agents')), photo: 'act-code' };
export const cyberFull: Activity = cardOf(findActivity('cyber'));

export const suggested = [short('ai', 'act-code'), short('cyber'), short('ai-web'), short('modern', 'act-hall')];
export const suggestedForApplicant = [short('modern', 'act-hall'), short('agents')];

/** معسكرات وبرامج تهم المتدربة شهد، قريبة من معسكرها */
export const relatedToTrainee: Activity[] = [
  related('frontend'),
  related('design-systems'),
  related('ux-research'),
  related('interaction', 'cover-cyber'),
  related('ui'),
];

export const expoCard = (e: Expo): Activity => ({
  id: e.id,
  photo: e.photo,
  kind: e.kind,
  tone: 'camp',
  title: e.title,
  en: e.en,
  meta: `${e.length}، حضوري في ${e.place}`,
  audience: 'الكل',
  date: e.soon ? 'الموعد يُعلن قريبًا' : `يبدأ ${e.start}`,
  expo: true,
  soon: e.soon,
});
