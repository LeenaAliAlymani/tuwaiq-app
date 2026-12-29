/**
 * لغة صغيرة لوصف التفاعلات داخل الواجهات:
 *   on={[set('user/home', 'trainee'), go('23-trainee-home-default', 'fade')]}
 * الأفعال بيانات فقط، والتنفيذ في app/runner.ts
 */
import type { Primitive } from '../data/variables';

export type Expr = Primitive | { op: string; args: Expr[] };
export type Transition = 'none' | 'fade' | 'forward' | 'back' | 'sheet';

export type Action =
  | { type: 'go' | 'open' | 'swap'; to: string; transition: Transition }
  | { type: 'back' }
  | { type: 'close' }
  | { type: 'set'; name: string; value: Expr }
  | { type: 'mode'; group: string; value: string }
  | { type: 'when'; branches: [Expr, Action[]][] }
  | { type: 'change'; set: string; variant: string }
  | { type: 'theme' }
  | { type: 'url'; href: string }
  | { type: 'call'; fn: () => void | false };

export const go = (to: string, transition: Transition = 'fade'): Action => ({ type: 'go', to, transition });
export const open = (to: string, transition: Transition = 'sheet'): Action => ({ type: 'open', to, transition });
export const swap = (to: string, transition: Transition = 'sheet'): Action => ({ type: 'swap', to, transition });
export const back = (): Action => ({ type: 'back' });
export const close = (): Action => ({ type: 'close' });
export const set = (name: string, value: Expr): Action => ({ type: 'set', name, value });
export const mode = (group: string, value: string): Action => ({ type: 'mode', group, value });
export const when = (...branches: [Expr, Action[]][]): Action => ({ type: 'when', branches });
export const change = (setKey: string, variant: string): Action => ({ type: 'change', set: setKey, variant });
export const url = (href: string): Action => ({ type: 'url', href });
/** ينفّذ دالة، وإذا رجعت false تتوقف بقية الأفعال */
export const call = (fn: () => void | false): Action => ({ type: 'call', fn });
export const theme = (): Action => ({ type: 'theme' });

const fn =
  (op: string) =>
  (...args: Expr[]): Expr => ({ op, args });
export const ref = fn('ref');
export const eq = fn('eq');
export const neq = fn('neq');
export const and = fn('and');
export const or = fn('or');
export const add = fn('add');
export const sub = fn('sub');
export const gt = fn('gt');
export const gte = fn('gte');
export const lt = fn('lt');
export const lte = fn('lte');
export const neg = fn('neg');
export const not = fn('not');
/** يتحقق أن الحقل المحفوظ رقم جوال سعودي من 9 أرقام يبدأ بـ5 */
export const validPhone = (field: string, initial: string): Expr => ({ op: 'phone', args: [field, initial] });
/** يتحقق أن المستخدم كتب شيئًا في الحقل */
export const filled = (field: string): Expr => ({ op: 'filled', args: [field] });
