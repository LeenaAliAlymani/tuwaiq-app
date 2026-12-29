import { useStreak } from '../app/streak';
import { go, set } from '../lib/actions';
import { cx } from '../lib/cx';
import { Art } from './Art';
import { StreakDots, StreakText } from './Streak';
import { Tap } from './Tap';

/** بطاقة السلسلة اليومية: بعد إجابة سؤال اليوم يختفي السؤال ويبقى رصيد الأيام */
export function StreakCard({ from }: { from: 'trainee' | 'visitor' | 'new' }) {
  const { done } = useStreak();
  const pixel = 'absolute bg-surface-brand-soft opacity-[0.9]';
  return (
    <Tap
      className="relative w-full shrink-0 flex flex-col gap-[12px] items-end pt-[16px] pb-[16px] pr-[16px] pl-[16px] rounded-[20px] outline-[1px] outline-solid -outline-offset-[1px] outline-[#6b54e538] overflow-hidden"
      style={{
        background:
          'linear-gradient(-90deg, color-mix(in srgb, var(--streak-wash) 35%, transparent) 0%, var(--streak-wash) 100%), linear-gradient(var(--surface-card), var(--surface-card))',
      }}
      on={done ? undefined : [set('nav/streak-from', from), go('65a-streak-dailyquestion', 'forward')]}
    >
      <div className={cx(pixel, 'left-[44px] w-[14px] top-[0px] h-[14px]')} />
      <div className={cx(pixel, 'left-[0px] w-[22px] top-[44px] h-[22px]')} />
      <div className={cx(pixel, 'left-[22px] w-[22px] top-[22px] h-[22px]')} />
      <div className={cx(pixel, 'left-[0px] w-[22px] top-[0px] h-[22px]')} />
      <div className="relative w-full shrink-0 flex justify-between items-center">
        <div className={cx('shrink-0 flex items-center', done ? 'gap-[10px]' : 'gap-[5px]')}>
          <Art name="streak-flame" className="relative" />
          <div className={cx('shrink-0 min-h-[58px] flex flex-col items-start whitespace-nowrap', done ? 'justify-center' : 'justify-end')}>
            <p className="text-[18px] font-bold leading-[28px] text-text-primary">
              <StreakText part="title" />
            </p>
            <p className={cx('text-[12px] font-normal leading-[18px]', done ? 'text-text-success' : 'text-text-secondary')}>
              <StreakText part="hint" />
            </p>
          </div>
        </div>
        <StreakDots />
      </div>
      {!done && (
        <>
          <div className="relative w-full h-[1px] shrink-0 bg-[#6b54e526]" />
          <div className="relative w-full shrink-0 flex justify-between items-center">
            <div className="shrink-0 flex flex-col gap-[2px] items-start whitespace-nowrap">
              <p className="text-[14px] font-semibold leading-[22px] text-text-action">
                <StreakText part="question" />
              </p>
              <p className="text-[12px] font-normal leading-[18px] text-text-secondary">
                <StreakText part="questionHint" />
              </p>
            </div>
            <div className="shrink-0 pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-action-primary rounded-[10px]">
              <p className="whitespace-nowrap text-[14px] font-semibold leading-[22px] text-text-on-action">
                <StreakText part="cta" />
              </p>
            </div>
          </div>
        </>
      )}
    </Tap>
  );
}
