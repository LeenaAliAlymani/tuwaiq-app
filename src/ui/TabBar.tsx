import { motion } from 'motion/react';
import { run } from '../app/runner';
import { go, type Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { Art } from './Art';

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
            onClick={() => run(it.on.length || on ? it.on : [go(fallback[i])])}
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
