/** مخزن الحالة: يحفظ كل شيء محليًا على الجهاز (localStorage) */
import { useSyncExternalStore } from 'react';
import { initialVariables, modeSets, type Primitive } from '../data/variables';
import type { Expr } from './actions';

export type Theme = 'system' | 'light' | 'dark';

export interface State {
  /** نسخة البيانات المحفوظة */
  v: number;
  theme: Theme;
  lang: 'ar' | 'en';
  vars: Record<string, Primitive>;
  modes: Record<string, string>;
  variants: Record<string, string>;
  fields: Record<string, string>;
  lastScreen: string;
  /** تعديلات المستخدم على بيانات كل شخص: الاسم والبريد والشخصية */
  people: Record<string, PersonEdit>;
  /** مفضلة كل حساب، بأرقام الأنشطة */
  favorites: Record<string, string[]>;
}
export interface Look {
  hair: string;
  eyes: string;
  mouth: string;
  accessory: string;
  female: boolean;
  /** صورة رفعها المستخدم بدل الشخصية */
  photo?: string;
}
export interface PersonEdit {
  name?: string;
  en?: string;
  email?: string;
  phone?: string;
  look?: Look;
}

const KEY = 'tuwaiq-app';
const defaults = (): State => ({
  v: 2,
  theme: 'light',
  lang: 'ar',
  vars: {},
  modes: {},
  variants: {},
  fields: {},
  lastScreen: '',
  people: {},
  favorites: {},
});

function load(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    // النسخة الأولى كانت تتبع الجهاز افتراضيًا، والآن الافتراضي فاتح
    if (saved.v !== 2) delete saved.theme;
    return { ...defaults(), ...saved, v: 2 };
  } catch {
    return defaults();
  }
}

let state = load();
const listeners = new Set<() => void>();

export const getState = () => state;

export function update(patch: Partial<State>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* التخزين ممتلئ أو معطّل: نكمل من الذاكرة */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state));
}

/** يقرأ متغيرًا، بما فيها متغيرات الفلاتر بصيغة group:name */
export function read(name: string, s: State = state): Primitive {
  const i = name.indexOf(':');
  if (i > 0) {
    const group = modeSets[name.slice(0, i)];
    if (group) return group.values[s.modes[name.slice(0, i)] ?? group.initial]?.[name.slice(i + 1)] ?? '';
  }
  return s.vars[name] ?? initialVariables[name] ?? '';
}

export const useVar = (name: string) => useStore((s) => read(name, s));

export const setVar = (name: string, value: Primitive) => update({ vars: { ...state.vars, [name]: value } });
export const setMode = (group: string, value: string) => update({ modes: { ...state.modes, [group]: value } });
export const setVariant = (id: string, v: string) => update({ variants: { ...state.variants, [id]: v } });
export const setField = (id: string, v: string) => update({ fields: { ...state.fields, [id]: v } });

/** تسجيل الخروج: يمسح بيانات التجربة ويُبقي المظهر واللغة */
export const resetSession = () => update({ ...defaults(), theme: state.theme, lang: state.lang });

export function evaluate(e: Expr): Primitive {
  if (typeof e !== 'object') return e;
  const a = e.op === 'ref' ? [] : e.args.map(evaluate);
  const n = (i: number) => Number(a[i]);
  switch (e.op) {
    case 'ref':
      return read(String(e.args[0]));
    case 'filled':
      return !!state.fields[String(a[0])]?.trim();
    case 'phone':
      return /^5\d{8}$/.test((state.fields[String(a[0])] ?? String(a[1])).replace(/\s/g, ''));
    case 'eq':
      return a[0] === a[1];
    case 'neq':
      return a[0] !== a[1];
    case 'and':
      return a.every(Boolean);
    case 'or':
      return a.some(Boolean);
    case 'not':
      return !a[0];
    case 'neg':
      return -n(0);
    case 'add':
      return typeof a[0] === 'number' && typeof a[1] === 'number' ? a[0] + a[1] : a.map(String).join('');
    case 'sub':
      return n(0) - n(1);
    case 'gt':
      return n(0) > n(1);
    case 'gte':
      return n(0) >= n(1);
    case 'lt':
      return n(0) < n(1);
    case 'lte':
      return n(0) <= n(1);
    default:
      return '';
  }
}
