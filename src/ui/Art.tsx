import type { CSSProperties } from 'react';
import { art } from '../design-system/art';

interface Props {
  name: string;
  className?: string;
  style?: CSSProperties;
  stretch?: boolean;
}

/** أيقونة أو رسم متجه من Figma. الأيقونات أحادية اللون تأخذ لون النص */
export function Art({ name, className, style, stretch }: Props) {
  const a = art[name];
  if (!a) return null;
  return (
    <svg
      viewBox={`0 0 ${a.w || 1} ${a.h || 1}`}
      width={stretch ? undefined : a.w}
      height={a.h}
      preserveAspectRatio={stretch ? 'none' : undefined}
      fill="none"
      aria-hidden
      className={'block shrink-0 ' + (className ?? '')}
      style={{ overflow: a.clip ? 'hidden' : 'visible', ...style }}
    >
      {a.body}
    </svg>
  );
}
