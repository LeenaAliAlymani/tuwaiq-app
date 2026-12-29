import type { ReactNode } from 'react';
import { toggleFavorite, useIsFavorite } from '../app/activity';
import { Art } from './Art';
import { cx } from '../lib/cx';

const box = 'bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default';

/** أجزاء صفحة التفاصيل: مشتركة بين المعسكر واللقاء والمعرض */
export function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={cx('relative w-full shrink-0 flex flex-col gap-[12px] items-start p-[16px] rounded-[16px]', box)}>
      <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{title}</p>
      {children}
    </div>
  );
}

export function DetailText({ children }: { children: ReactNode }) {
  return <p className="w-full text-right text-[16px] font-normal leading-[24px] text-text-secondary">{children}</p>;
}

export function DetailList({ icon, tone, items }: { icon: string; tone: string; items: string[] }) {
  return (
    <div className="relative w-full flex flex-col gap-[8px]">
      {items.map((t) => (
        <div key={t} className="flex gap-[8px] items-start">
          <Art name={icon} className={cx('relative', tone)} />
          <p className="flex-1 min-w-0 text-right text-[14px] font-normal leading-[20px] text-text-primary">{t}</p>
        </div>
      ))}
    </div>
  );
}

/** شبكة المعلومات السريعة، كل صف بارتفاع واحد */
export function DetailFacts({ items }: { items: [icon: string, label: string, value: string][] }) {
  return (
    <div className="relative w-full shrink-0 grid grid-cols-2 gap-[8px]">
      {items.map(([icon, label, value]) => (
        <div key={label} className={cx('min-w-0 flex gap-[8px] items-start p-[12px] rounded-[12px]', box)}>
          <Art name={icon} className="relative text-icon-default" />
          <div className="flex-1 min-w-0">
            <p className="text-right text-[12px] font-medium leading-[16px] text-text-secondary">{label}</p>
            <p className="text-right text-[14px] font-semibold leading-[20px] text-text-primary">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailHead({
  kind,
  tone,
  title,
  en,
  status,
}: {
  kind: string;
  tone: string;
  title: string;
  en: string;
  status: ReactNode;
}) {
  return (
    <div className={cx('relative w-full shrink-0 flex flex-col gap-[4px] items-start p-[16px] rounded-[16px]', box)}>
      <div className="flex gap-[8px] items-start">
        <span
          className={cx(
            'h-[24px] flex items-center px-[12px] rounded-full whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary',
            tone,
          )}
        >
          {kind}
        </span>
        {status}
      </div>
      <p className="w-full text-right text-[20px] font-bold leading-[28px] text-text-primary">{title}</p>
      <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">{en}</p>
    </div>
  );
}

/** قلب المفضلة أعلى صفحة التفاصيل. للزائر يطلب تسجيل الدخول أولًا */
export function HeartButton({ id, guest }: { id: string; guest?: () => void }) {
  const on = useIsFavorite(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
      onClick={() => (guest ? guest() : toggleFavorite(id))}
      className="tap relative w-[44px] h-[44px] shrink-0"
    >
      <Art
        name={on ? 'shape-15' : 'vector-4'}
        className={cx('absolute left-[12px] top-[13.98px]', on ? 'text-status-alert' : 'text-text-primary')}
      />
    </button>
  );
}
