import { motion } from 'motion/react';
import { isDark, toggleTheme } from '../app/theme';
import { run } from '../app/runner';
import type { Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { read, setVariant, useStore } from '../lib/store';

interface Props {
  id: string;
  initial?: boolean;
  bind?: string;
  theme?: boolean;
  on?: Action[];
  className?: string;
}

/** مفتاح تشغيل بحركة iOS. يحفظ حالته، أو يرتبط بمتغير، أو يتحكم بالوضع الداكن */
export function Toggle({ id, initial = false, bind, theme, on, className }: Props) {
  const value = useStore((s) => {
    if (theme) return isDark();
    if (bind) return read(bind, s) === 'On';
    const saved = s.variants[id];
    return saved ? saved === 'on' : initial;
  });
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      dir="ltr"
      className={cx('grid place-items-center', className)}
      onClick={(e) => {
        e.stopPropagation();
        if (theme) toggleTheme();
        else if (on?.length) run(on);
        else setVariant(id, value ? 'off' : 'on');
      }}
    >
      <span
        className={cx(
          'flex w-[48px] h-[28px] p-[2px] rounded-full transition-colors duration-200',
          value ? 'bg-action-primary justify-start' : 'bg-border-strong justify-end',
        )}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 620, damping: 36 }}
          className="w-[24px] h-[24px] rounded-full bg-white shadow-sm"
        />
      </span>
    </button>
  );
}
