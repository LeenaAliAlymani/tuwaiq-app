import { type CSSProperties, type ReactNode, type WheelEvent } from 'react';
import { run } from '../app/runner';
import type { Action } from '../lib/actions';
import { closeOverlay } from '../app/navigation';
import { cx } from '../lib/cx';

interface Props {
  name: string;
  className?: string;
  layout?: string;
  style?: CSSProperties;
  minHeight?: number;
  dir?: 'ltr' | 'rtl';
  overlay?: boolean;
  popover?: [number, number];
  camp?: string;
  on?: Action[];
  bar?: string;
  /** عرض عمود المحتوى على الشاشات الكبيرة */
  size?: 'narrow' | 'wide' | 'device';
  children?: ReactNode;
}

/** التمرير من الهوامش الجانبية على الشاشات العريضة يحرّك المحتوى */
function forwardWheel(e: WheelEvent<HTMLElement>) {
  const target = e.target as HTMLElement;
  if (target.closest('.overflow-y-auto')) return;
  e.currentTarget.querySelector('.stage .overflow-y-auto')?.scrollBy({ top: e.deltaY });
}

/** إطار الشاشة: يملأ جهاز المستخدم، ويمرّر على الشاشات القصيرة عند الحاجة */
export function Screen({
  name,
  className,
  layout,
  style,
  minHeight,
  dir = 'rtl',
  overlay,
  popover,
  camp,
  on,
  bar,
  size = 'narrow',
  children,
}: Props) {
  if (popover) {
    const [width, height] = popover;
    return (
      <div className="absolute inset-0" onClick={closeOverlay}>
        <section
          dir="ltr"
          data-overlay={name}
          className={cx('absolute bottom-[calc(108px+var(--sab))]', className)}
          style={{ ...style, width, height, left: `calc(50% - ${width / 2}px)` }}
        >
          {children}
        </section>
      </div>
    );
  }
  return (
    <section
      data-screen={overlay ? undefined : name}
      data-overlay={overlay ? name : undefined}
      data-camp={camp}
      data-bar={bar}
      dir={dir}
      onWheel={forwardWheel}
      onClick={on ? () => run(on) : undefined}
      className={cx('absolute inset-0 overflow-hidden', className)}
      style={style}
    >
      {minHeight ? (
        <div className="absolute inset-0 overflow-y-auto overflow-x-hidden scrollbar-none">
          <div className={cx('stage h-full', layout)} data-size={size} style={{ minHeight: `calc(${minHeight}px + var(--sat))` }}>
            {children}
          </div>
        </div>
      ) : (
        <div className={cx('stage h-full', layout)} data-size={size}>
          {children}
        </div>
      )}
    </section>
  );
}

/** يحجز مكان شريط الحالة الحقيقي بدل الشريط المرسوم في التصميم */
export const StatusBarSpace = () => <div aria-hidden className="w-full shrink-0 h-[var(--sat)]" />;
