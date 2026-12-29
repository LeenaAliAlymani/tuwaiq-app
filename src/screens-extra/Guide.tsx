/** دليل النموذج: تبديل الأدوار وفهرس الواجهات. ليس من تصميم Figma */
import { useState } from 'react';
import { goBack, goTo, HOME } from '../app/navigation';
import { roles } from '../app/roles';
import { applyTheme } from '../app/theme';
import { screens } from '../data/screens';
import { resetSession, setVar, update, useStore, type Theme } from '../lib/store';
import { Art, Screen, StatusBarSpace, cx } from '../ui';

const groups: [string, RegExp][] = [
  ['أول تشغيل والحساب', /^0[0-8]|^09-forgot|^09[a-d]-forgot/],
  ['الزائر', /^(09|1[0-5])/],
  ['المتقدم', /^(1[6-9]|2[0-2])/],
  ['المتدرب', /^(2[3-9]|3[0-8])/],
  ['السلسلة اليومية', /^65[a-d]-streak/],
  ['الخريج', /^(39|4[0-2])/],
  ['ولي الأمر والتابع', /^(4[4-9]|69)/],
  ['المدرب', /^5[0-8]/],
  ['التنفيذي', /^(59|60)/],
  ['مشترك وحسابي', /^(6[1-4]|70)/],
  ['خارج التطبيق', /^6[5-8]/],
  ['English', /^en-/],
];
const sectionOf = (slug: string) => groups.find(([, r]) => r.test(slug))?.[0];
const themes: [Theme, string][] = [
  ['system', 'حسب الجهاز'],
  ['light', 'فاتح'],
  ['dark', 'داكن'],
];

export default function Guide() {
  const role = useStore((s) => s.vars['user/home'] ?? 'guest');
  const theme = useStore((s) => s.theme);
  const [q, setQ] = useState('');
  const list = Object.entries(screens).filter(
    ([s, e]) => s !== 'guide' && !e.overlay && !/overlay/.test(s) && (s + e.title).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Screen name="guide" className="bg-surface-base" layout="flex flex-col">
      <StatusBarSpace />
      <header className="h-[56px] shrink-0 px-[8px] flex items-center">
        <button type="button" aria-label="رجوع" onClick={goBack} className="tap size-[44px] grid place-items-center text-text-primary">
          <Art name="chevron-right-24" />
        </button>
        <h1 className="text-[20px] leading-[28px] font-bold">دليل النموذج</h1>
      </header>
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none px-[20px] pb-[calc(32px+env(safe-area-inset-bottom))]">
        <p className="text-[14px] leading-[22px] text-text-secondary">
          مشروع تخرج تعليمي ببيانات تجريبية، وليس تطبيقًا رسميًا لأكاديمية طويق. كل ما تكتبه يبقى على جهازك.
        </p>

        <h2 className="mt-[24px] mb-[8px] text-[16px] leading-[24px] font-semibold">ادخل بدور</h2>
        <div className="grid grid-cols-2 gap-[8px]">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setVar('user/home', r.id);
                goTo(r.home, 'fade', true);
              }}
              className={cx(
                'tap min-h-[84px] p-[14px] rounded-[16px] text-start outline-solid',
                role === r.id
                  ? 'bg-surface-brand-soft outline-[2px] -outline-offset-[2px] outline-action-primary'
                  : 'bg-surface-card outline-[1px] -outline-offset-[1px] outline-border-default',
              )}
            >
              <span className="block text-[16px] leading-[24px] font-semibold">{r.name}</span>
              <span className="block text-[12px] leading-[18px] text-text-secondary">{r.hint}</span>
            </button>
          ))}
        </div>

        <h2 className="mt-[24px] mb-[8px] text-[16px] leading-[24px] font-semibold">المظهر</h2>
        <div className="flex p-[4px] rounded-full bg-surface-card outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          {themes.map(([id, name]) => (
            <button
              key={id}
              type="button"
              aria-pressed={theme === id}
              onClick={() => {
                update({ theme: id });
                applyTheme();
              }}
              className={cx(
                'flex-1 h-[44px] rounded-full text-[14px] font-semibold',
                theme === id ? 'bg-action-primary text-text-on-action' : 'text-text-secondary',
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            resetSession();
            goTo(HOME, 'fade', true);
          }}
          className="tap mt-[12px] w-full h-[48px] rounded-[12px] bg-surface-card text-text-action text-[16px] font-semibold outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
        >
          ابدأ من جديد
        </button>

        <h2 className="mt-[24px] mb-[8px] text-[16px] leading-[24px] font-semibold">كل الواجهات</h2>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="رقم الواجهة أو اسمها"
          aria-label="بحث في الواجهات"
          className="field h-[48px] px-[16px] rounded-full bg-surface-card text-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong"
        />
        {groups.map(([name]) => {
          const items = list.filter(([s]) => sectionOf(s) === name);
          if (!items.length) return null;
          return (
            <details key={name} open={!!q} className="border-b border-border-default">
              <summary className="min-h-[52px] flex items-center justify-between cursor-pointer list-none text-[16px] font-medium">
                {name}
                <span className="text-[14px] text-text-secondary">{items.length}</span>
              </summary>
              <ul className="pb-[8px]">
                {items.map(([slug, e]) => (
                  <li key={slug}>
                    <button
                      type="button"
                      dir="ltr"
                      onClick={() => goTo(slug, 'fade', true)}
                      className="tap w-full min-h-[44px] py-[8px] text-left text-[14px] leading-[20px] text-text-secondary"
                    >
                      {e.title}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </Screen>
  );
}
