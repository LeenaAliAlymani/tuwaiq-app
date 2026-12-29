/** السلسلة اليومية: تزيد يومًا عند إجابة سؤال اليوم، وتبدأ من جديد إذا فات يوم */
import { me } from './people';
import { getState, setVar, useStore, type State } from '../lib/store';

const BASE = 6; // رصيد البيانات التجريبية قبل أول إجابة
const day = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** سلسلة المستخدمة الجديدة تبدأ من الصفر، ومنفصلة عن بقية الحسابات */
const keys = (s: State) => (me(s) === 'dima' ? ['streak/dima-count', 'streak/dima-last'] : ['streak/count', 'streak/last']);
const select = (s: State) => {
  const [countKey, lastKey] = keys(s);
  const last = s.vars[lastKey];
  const saved = Number(s.vars[countKey] ?? (me(s) === 'dima' ? 0 : BASE));
  const done = last === day();
  const alive = !last || done || last === day(-1);
  return { done, count: alive ? saved : 0 };
};
export function markAnswered() {
  const { done, count } = select(getState());
  if (done) return;
  const [countKey, lastKey] = keys(getState());
  setVar(countKey, count + 1);
  setVar(lastKey, day());
}
export const useStreak = () => {
  const key = useStore((s) => {
    const v = select(s);
    return `${v.count}|${v.done ? 1 : 0}`;
  });
  const [c, d] = key.split('|');
  return { count: +c, done: d === '1', first: useStore((s) => me(s) === 'dima' && (+c === 0 || (+c === 1 && d === '1'))) };
};
