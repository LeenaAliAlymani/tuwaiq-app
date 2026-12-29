/** تنقّل بأسلوب iOS: مكدّس شاشات مربوط بسجل المتصفح، فيعمل السحب من الحافة للرجوع */
import { useSyncExternalStore } from 'react';
import { screens } from '../data/screens';
import type { Transition } from '../lib/actions';
import { getState, read, setVar, update } from '../lib/store';
import { homeOf, roleOfHome } from './roles';
import { markAnswered } from './streak';

export interface Entry {
  key: number;
  slug: string;
}
interface Nav {
  stack: Entry[];
  overlays: Entry[];
  transition: Transition;
}

export const HOME = '00-splash';
let seq = 1;
let nav: Nav = { stack: [], overlays: [], transition: 'none' };
const listeners = new Set<() => void>();
const emit = (n: Nav) => {
  nav = n;
  listeners.forEach((l) => l());
};

export const getNav = () => nav;
export const useNav = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => nav,
  );
export const current = () => nav.stack[nav.stack.length - 1]?.slug ?? HOME;

const fromHash = () => {
  const s = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  return screens[s] ? s : '';
};

export function start(initial: string) {
  const slug = fromHash() || initial;
  // فتح رئيسية دور مباشرة من رابط يثبّت صاحب الحساب
  const owner: Record<string, string> = {
    '63-shared-profile-roleswitcher': 'parent',
    '63a-trainee-profile-star': 'trainee',
    '63l-trainer-profile-nodependents': 'exec',
    '63b2-trainee-journeys-shahad': 'trainee',
  };
  if (read('user/home') === 'guest' && getState().vars['user/signed']) setVar('user/home', 'new'); // حسابات محفوظة من نسخة أقدم
  setVar('user/signed', false);
  const opened = roleOfHome(slug) ?? (read('user/home') === 'guest' ? owner[slug] : undefined);
  if (opened) setVar('user/home', opened);
  record(() => history.replaceState({ depth: 0 }, '', `#/${slug}`));
  emit({ stack: [{ key: seq++, slug }], overlays: [], transition: 'none' });
  addEventListener('popstate', (e) => {
    const depth = (e.state as { depth?: number } | null)?.depth ?? 0;
    // بعد تسجيل الخروج، الرجوع ما يفتح صفحات الحساب السابق
    const out = read('user/home') === 'guest';
    const back = fromHash() || HOME;
    const slug = out ? ownPage(back) : back;
    if (slug !== back) record(() => history.replaceState(e.state, '', `#/${slug}`));
    // iOS يرسم حركة السحب بنفسه، فلا نكررها
    const stack = nav.stack.slice(0, depth + 1);
    if (stack[stack.length - 1]?.slug !== slug) stack.push({ key: seq++, slug });
    emit({ stack, overlays: waiting.splice(0).map((slug) => ({ key: seq++, slug })), transition: pendingBack ? 'back' : 'none' });
    pendingBack = false;
    update({ lastScreen: slug });
  });
}
let pendingBack = false;
const waiting: string[] = [];
/** بعض المتصفحات تمنع سجل التصفح عند فتح الملف من الجهاز، فنكمل بالمكدّس الداخلي */
let useHistory = true;
const record = (fn: () => void) => {
  try {
    fn();
  } catch {
    useHistory = false;
  }
};

/** من أكمل التعريف سابقًا ينتقل من السبلاش إلى رئيسيته مباشرة */
export const afterSplash = () => {
  const role = getState().vars['user/home'];
  return role ? homeOf(String(role)) : '01-onboarding-intro';
};

/** من طُلب منه الدخول أثناء خدمة يرجع لها بعد الدخول، ولا يبدأ من الرئيسية */
const afterLogin: Record<string, string> = {
  details: '13-visitor-activitydetails-open',
  'details-closed': '13b-visitor-activitydetails-closed',
  exhibition: '15b-shared-exhibition-details',
  discover: '10-visitor-activities-all',
  'no-results': '12-visitor-activities-noresults',
};
const signIn = (slug: string) => {
  if (!/^0[78]/.test(current())) return slug;
  if (slug === '09-guest-home' || (slug !== '23-trainee-home-default' && slug !== '23n-newuser-home-firstday')) return slug;
  setVar('user/home', roleOfHome(slug) ?? 'guest');
  const from = String(read('nav/after-login'));
  setVar('nav/after-login', '');
  return afterLogin[from] ?? slug;
};

const profiles = ['63-shared-profile-roleswitcher', '63a-trainee-profile-star', '63l-trainer-profile-nodependents', '09e-guest-profile'];
const journeys = [
  '63b-shared-journeys-default',
  '63b2-trainee-journeys-shahad',
  '09d-guest-journeys',
  '63b3-newuser-journeys-empty',
  '63b4-newuser-journeys-applied',
];
/** «حسابي» و«مبادراتي» تفتح صفحة صاحب الحساب المفتوح، مهما كانت الشاشة اللي جاي منها */
function ownPage(slug: string) {
  const role = String(read('user/home'));
  if (role === 'dependent') return slug;
  const signed = role !== 'guest';
  if (profiles.includes(slug))
    return !signed ? profiles[3] : role === 'parent' || role === 'trainer' ? profiles[0] : role === 'exec' ? profiles[2] : profiles[1];
  if (journeys.includes(slug))
    return { guest: journeys[2], trainee: journeys[1], new: journeys[3], applicant: journeys[4] }[role] ?? journeys[0];
  return slug;
}

/** exact: يفتح الشاشة بعينها، ويستخدمه دليل النموذج */
export function goTo(slug: string, transition: Transition, exact = false) {
  if (!screens[slug]) return;
  if (current() === HOME && slug === '01-onboarding-intro') slug = afterSplash();
  slug = signIn(slug);
  if (!exact) slug = ownPage(slug);
  if (slug === '65b-streak-answer-correct' || slug === '65c-streak-answer-wrong') markAnswered();
  const role = roleOfHome(slug);
  if (role) setVar('user/home', role);
  if (slug === '23-trainee-home-default' && current() === '21-applicant-status-accepted') setVar('trainee/who', 'dima');
  if (slug === '07-login-default') {
    setVar('user/home', 'guest');
    setVar('trainee/who', '');
  }
  if (slug === '09-guest-home') setVar('nav/after-login', '');
  if (slug === current()) {
    emit({ ...nav, overlays: [] });
    return;
  }
  const prev = nav.stack[nav.stack.length - 2];
  if (transition === 'back' && prev?.slug === slug) {
    goBack();
    return;
  }
  const stack = [...nav.stack, { key: seq++, slug }].slice(-60);
  if (useHistory) record(() => history.pushState({ depth: stack.length - 1 }, '', `#/${slug}`));
  emit({ stack, overlays: [], transition });
  update({ lastScreen: slug });
}
export function goBack() {
  if (nav.overlays.length) {
    closeOverlay();
    return;
  }
  if (nav.stack.length > 1 && !useHistory) {
    emit({ stack: nav.stack.slice(0, -1), overlays: [], transition: 'back' });
    return;
  }
  if (nav.stack.length > 1) {
    pendingBack = true;
    history.back();
    return;
  }
  // فُتحت الشاشة مباشرة من رابط: الرجوع يعيد إلى رئيسية الدور
  const home = homeOf(String(getState().vars['user/home'] ?? 'guest'));
  goTo(current() === home ? 'guide' : home, 'back');
}
export function openOverlay(slug: string) {
  if (!screens[slug]) return;
  // الرجوع في المتصفح يكتمل بعد لحظة، فالإشعار المطلوب معه ينتظره ولا يختفي
  if (pendingBack) waiting.push(slug);
  else emit({ ...nav, overlays: [...nav.overlays, { key: seq++, slug }] });
}
export const swapOverlay = (slug: string) => emit({ ...nav, overlays: [...nav.overlays.slice(0, -1), { key: seq++, slug }] });
export const closeOverlay = () => emit({ ...nav, overlays: nav.overlays.slice(0, -1) });
