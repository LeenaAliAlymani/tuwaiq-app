/** السلسلة اليومية: تزيد يومًا عند إجابة سؤال اليوم، وتبدأ من جديد إذا فات يوم */
import { getState, setVar, useStore, type State } from '../lib/store';

const BASE = 6; // رصيد البيانات التجريبية قبل أول إجابة
const day = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const select = (s: State) => {
  const last = s.vars['streak/last'];
  const saved = Number(s.vars['streak/count'] ?? BASE);
  const done = last === day();
  const alive = !last || done || last === day(-1);
  return { done, count: alive ? saved : 0 };
};
export function markAnswered() {
  const { done, count } = select(getState());
  if (done) return;
  setVar('streak/count', count + 1);
  setVar('streak/last', day());
}
export const useStreak = () => {
  const key = useStore((s) => {
    const v = select(s);
    return `${v.count}|${v.done ? 1 : 0}`;
  });
  const [c, d] = key.split('|');
  return { count: +c, done: d === '1' };
};
