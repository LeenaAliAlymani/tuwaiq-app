import type { Kind } from '../data/catalog';
import { useJoined, useRegistered } from './activity';
import { history, type Initiative } from '../data/initiatives';
import { read, useStore } from '../lib/store';
import { useField } from '../ui/Form';

/** مبادرات صاحب الحساب: سجله السابق، وطلبه الحالي، واللقاءات اللي سجّل فيها من التطبيق */
export function useInitiatives(): Initiative[] {
  const role = useStore((s) => String(read('user/home', s)));
  const applied = useRegistered();
  const joined: Initiative[] = useJoined().map((a) => ({
    title: a.title,
    kind: a.kind,
    status: 'مسجّل',
    length: a.length,
    date: '20/12/2026',
    place: a.mode === 'عن بعد' ? 'عن بعد' : 'الرياض',
    note: 'وصلنا تسجيلك، ونذكّرك قبل الموعد.',
  }));
  if (role === 'applicant')
    return [
      { title: applied.title, kind: applied.kind, status: 'مرشّح', length: applied.length, date: '20/12/2026', place: 'الرياض', note: '' },
      ...joined,
    ];
  return ['new', 'guest', 'exec'].includes(role) ? joined : [...joined, ...history];
}

const kinds: Record<string, Kind | undefined> = {
  الكل: undefined,
  المعسكرات: 'معسكر',
  البرامج: 'برنامج',
  اللقاءات: 'لقاء',
  الويبينارات: 'ويبينار',
};
export function useActivityKinds() {
  const label = useField('63f|نوع', 'الكل');
  return { labels: Object.keys(kinds), label, kind: kinds[label] };
}
