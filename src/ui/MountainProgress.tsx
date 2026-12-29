import { animate, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { Action } from '../lib/actions';
import { cx } from '../lib/cx';
import { Tap } from './Tap';

interface Props {
  /** 0 إلى 100 */
  percent: number;
  title?: string;
  subtitle?: string;
  size?: 'wide' | 'small';
  className?: string;
  on?: Action[];
}

const SIZES = {
  card: { w: 353, h: 214, s: 30.4, step: 30, x: 231, y: 164, slope: [64.75, 104, 76.25, 90.4], r: 5.2 },
  wide: { w: 319, h: 94, s: 22.4, step: 22, x: 197, y: 69, slope: [74.86, 25, 56.14, 66.4], r: 3.85 },
  small: { w: 145, h: 64, s: 15.4, step: 15, x: 97, y: 47, slope: [13.35, 17, 38.65, 45.4], r: 2.65 },
};
const STEP_DELAY = 0.28;

/**
 * مؤشر التقدم المستوحى من شعار طويق.
 * الجبل أربع قطع، كل قطعة 25%. القطع المكتملة تمتلئ بالتتابع من السفح،
 * والقطعة الحالية تمتلئ من الأسفل بقدر ما أُنجز منها، ثم يكتمل السفح عند 100%.
 */
export function MountainProgress({ percent, title, subtitle, size, className, on }: Props) {
  const g = SIZES[size ?? 'card'];
  const still = useReducedMotion();
  const [count, setCount] = useState(still ? percent : 0);
  useEffect(() => {
    if (still) {
      setCount(percent);
      return;
    }
    const c = animate(0, percent, {
      duration: 0.4 + (percent / 25) * STEP_DELAY,
      ease: 'easeOut',
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => c.stop();
  }, [percent, still]);

  const [sx, sy, sw, sh] = g.slope;
  const slope = `M${sx + sw} ${sy}V${sy + sh * 0.353}L${sx} ${sy + sh}V${sy + sh * 0.647}Z`;
  const card = !size;
  const fillOf = (i: number) => Math.min(Math.max((percent - i * 25) / 25, 0), 1);

  const art = (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      width={g.w}
      height={g.h}
      className="absolute top-0 left-[calc(50%-var(--half))]"
      style={{ '--half': `${g.w / 2}px` } as object}
      aria-hidden
    >
      <path d={slope} fill="var(--border-default)" />
      {percent >= 100 && (
        <motion.path
          d={slope}
          fill="var(--theme-accent)"
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 * STEP_DELAY, duration: 0.5 }}
        />
      )}
      {[0, 1, 2, 3].map((i) => {
        const x = g.x - i * g.step,
          y = g.y - i * g.step,
          f = fillOf(i),
          done = f === 1,
          now = f > 0 && f < 1;
        const cx0 = x + g.s / 2,
          cy0 = y + g.s / 2,
          u = g.s / 30.4,
          delay = still ? 0 : i * STEP_DELAY;
        const appear = {
          initial: still ? (false as const) : { opacity: 0, scale: 0.5 },
          animate: { opacity: 1, scale: 1 },
          transition: { delay: delay + 0.22, type: 'spring' as const, stiffness: 420, damping: 20 },
        };
        return (
          <g key={i}>
            <clipPath id={`m${size ?? 'c'}${i}`}>
              <rect x={x} y={y} width={g.s} height={g.s} rx={g.r} />
            </clipPath>
            <rect
              x={x}
              y={y}
              width={g.s}
              height={g.s}
              rx={g.r}
              fill={now ? 'var(--art-ridge-far)' : card ? 'var(--surface-brand-soft)' : 'var(--surface-card)'}
            />
            {f > 0 && (
              <g clipPath={`url(#m${size ?? 'c'}${i})`}>
                <motion.rect
                  x={x}
                  width={g.s}
                  fill={done ? 'var(--theme-accent)' : 'var(--action-primary)'}
                  opacity={done ? 1 : 0.28}
                  initial={still ? false : { y: y + g.s, height: 0 }}
                  animate={{ y: y + g.s * (1 - f), height: g.s * f + 1 }}
                  transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </g>
            )}
            {!done && (
              <rect
                x={x + 0.45}
                y={y + 0.45}
                width={g.s - 0.9}
                height={g.s - 0.9}
                rx={g.r}
                fill="none"
                stroke={now ? 'var(--theme-accent)' : 'var(--border-strong)'}
                strokeWidth={0.9}
              />
            )}
            {done && (
              <motion.path
                {...appear}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                d={`M${cx0 + 5.5 * u} ${cy0 - 3.8 * u}L${cx0 - 2 * u} ${cy0 + 3.8 * u}L${cx0 - 5.5 * u} ${cy0 + 0.3 * u}`}
                fill="none"
                stroke="#fff"
                strokeWidth={1.83 * Math.max(u, 0.8)}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {now && (
              <motion.g {...appear} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <circle cx={cx0} cy={cy0} r={10.05 * u} fill="var(--theme-accent)" />
                {card && (
                  <path
                    d={`M${cx0} ${cy0 + 4.6}V${cy0 - 4.6}M${cx0 - 3.6} ${cy0 - 1}L${cx0} ${cy0 - 4.6}L${cx0 + 3.6} ${cy0 - 1}`}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </motion.g>
            )}
            {card && f === 0 && (
              <g
                transform={`translate(${cx0 - 7.3} ${cy0 - 7.3}) scale(.61)`}
                fill="none"
                stroke="var(--icon-default)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x={3} y={11} width={18} height={11} rx={2} />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
  return (
    <Tap
      on={on}
      className={cx(
        className,
        card && 'bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden',
      )}
      style={{ height: g.h }}
    >
      <span role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="نسبة الإنجاز" />
      {art}
      {card && (
        <>
          <p
            className="absolute right-[16px] top-[14px] h-[48px] text-[40px] leading-[48px] font-bold text-text-action tabular-nums"
            dir="ltr"
          >
            {count}%
          </p>
          <div className="absolute right-[144px] left-[17px] top-[18px] text-right">
            <p className="text-[16px] leading-[24px] font-semibold text-text-primary">{title}</p>
            <p className="text-[14px] leading-[20px] text-text-secondary">{subtitle}</p>
          </div>
        </>
      )}
    </Tap>
  );
}
