/** النشاط المفتوح، والمسجَّل فيه، ومفضلة كل حساب */
import { catalog, findActivity } from '../data/catalog';
import { getState, read, setVar, update, useStore, useVar, type State } from '../lib/store';
import { me, type PersonId } from './people';

export const useActivity = () => findActivity(useVar('activity/current'));
export const useRegistered = () => findActivity(useVar('activity/registered'));
export const registerCurrent = () => setVar('activity/registered', read('activity/current'));

/** المحفوظ في كل حساب قبل أي تعديل. الحساب الجديد يبدأ بمفضلة فاضية */
const saved: Partial<Record<PersonId, string[]>> = {
  shahad: ['cyber', 'frontend'],
  abdullah: ['modern', 'ai'],
  reem: ['cyber'],
};
const isGuest = (s: State) => read('user/home', s) === 'guest';
const account = (s: State) => (isGuest(s) ? 'guest' : me(s));
const list = (s: State): string[] => s.favorites[account(s)] ?? (isGuest(s) ? [] : (saved[me(s)] ?? []));

export const useFavorites = () =>
  useStore((s) => list(s).join('|'))
    .split('|')
    .filter(Boolean);
export const useIsFavorite = (id: string) => useStore((s) => list(s).includes(id));
export function toggleFavorite(id: string) {
  const s = getState();
  const now = list(s);
  update({ favorites: { ...s.favorites, [account(s)]: now.includes(id) ? now.filter((x) => x !== id) : [id, ...now] } });
}

/** الحجوزات والتسجيل السريع لكل حساب لوحده، والضيف بدون حساب ما عنده شيء محفوظ */
export const mineKey = (name: string, s: State = getState()) => `mine/${account(s)}/${name}`;
export const useMine = (name: string) => useStore((s) => (isGuest(s) ? false : read(mineKey(name, s), s) === true));
/** اللقاءات والويبينارات اللي سجّل فيها */
export const useJoined = () =>
  useStore((s) =>
    isGuest(s)
      ? ''
      : catalog
          .filter((c) => read(mineKey(`joined/${c.id}`, s), s) === true)
          .map((c) => c.id)
          .join('|'),
  )
    .split('|')
    .filter(Boolean)
    .map(findActivity);

/** حذف الحساب: يمسح كل ما عدّله صاحبه من هذا الجهاز ويرجع لبيانات النموذج الأساسية */
export function forgetMe() {
  const s = getState();
  const id = me(s);
  const { [id]: _person, ...people } = s.people;
  const { [account(s)]: _favorites, ...favorites } = s.favorites;
  const drop = [`mine/${account(s)}/`, ...(id === 'dima' ? ['streak/dima'] : id === 'shahad' ? ['streak/', 'rated/', 'attendance/'] : [])];
  const vars = Object.fromEntries(Object.entries(s.vars).filter(([k]) => !drop.some((d) => k.startsWith(d))));
  update({ people, favorites, vars });
}
