import { useContext, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { run } from '../app/runner';
import type { Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { SwapContext } from './Swap';

interface Props {
  on?: Action[];
  className?: string;
  style?: CSSProperties;
  label?: string;
  dir?: string;
  children?: ReactNode;
  'data-camp'?: string;
}

/** أي عنصر قابل للضغط: استجابة لمس بأسلوب iOS، ويعمل بلوحة المفاتيح وقارئ الشاشة */
export function Tap({ on, className, style, label, children, ...rest }: Props) {
  const change = useContext(SwapContext);
  if (!on?.length)
    return (
      <div className={className} style={style} {...rest}>
        {children}
      </div>
    );
  const fire = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    navigator.vibrate?.(8);
    run(on, change?.persist);
  };
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      className={cx('tap', className)}
      style={style}
      onClick={fire}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          fire(e);
        }
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
