import { motion } from 'motion/react';
import { goTo } from '../app/navigation';
import { homeOf } from '../app/roles';
import { run } from '../app/runner';
import { go, type Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { read } from '../lib/store';
import { Art } from './Art';

/** وجهة كل تبويب حسب صاحب الحساب. الضغط على التبويب المفتوح يرجع لأعلى الصفحة */
function press(label: string, on: Action[], active: boolean, i: number, el: HTMLElement) {
  if (active) {
    el.closest('[data-screen]')?.querySelector('.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const role = String(read('user/home'));
  if (label === 'الرئيسية')
    goTo(role === 'guest' && read('nav/guest-home') === 'personalized' ? '09c-visitor-home-personalized' : homeOf(role), 'none');
  else if (label === 'مبادراتي') goTo('63b-shared-journeys-default', 'none');
  else if (label === 'حسابي') goTo('63-shared-profile-roleswitcher', 'none');
  else run(on.length ? on : [go(fallback[i])]);
}

/** وجهات احتياطية لشاشات الحالات التي لا روابط لها في النموذج */
const fallback = ['50-trainer-home-default', '10-visitor-activities-all', '63b-shared-journeys-default', '63-shared-profile-roleswitcher'];

export function TabBar({ active, items }: { active: number; items: { label: string; icon: string; on: Action[] }[] }) {
  return (
    <nav
      className="tabbar absolute inset-x-0 bottom-0 flex justify-between items-start pt-[6px] px-[28px] h-[calc(80px+var(--sab))] rounded-t-[24px] bg-surface-card/94 backdrop-blur-[16px]"
      style={{ boxShadow: '0 -6px 28px -8px var(--shadow-brand-12)' }}
    >
      {items.map((it, i) => {
        const on = i === active;
        return (
          <button
            key={it.label}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={(e) => press(it.label, it.on, on, i, e.currentTarget)}
            className={cx('tap relative w-[64px] h-[64px] flex flex-col items-center', on ? 'text-text-action' : 'text-text-secondary')}
          >
            {on && (
              <motion.span
                layoutId="tab"
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                className="tab-mark absolute -top-[1px] w-[20px] h-[3px] rounded-[2px] bg-text-action"
              />
            )}
            <span className="h-[38px] grid place-items-center">
              <Art name={it.icon} />
            </span>
            <span className="mt-[2px] text-[12px] leading-[16px] font-medium whitespace-nowrap">{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
