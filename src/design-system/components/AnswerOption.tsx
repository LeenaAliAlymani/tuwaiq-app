import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const AnswerOption = variants('AnswerOption', {
  // إضافة / خيار الإجابة — State=Default
  default: ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
      on={a[0]}
    >
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-[6px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
      <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / خيار الإجابة — State=Correct
  correct: ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-success rounded-[16px] outline-[2px] outline-solid -outline-offset-[2px] outline-text-success',
      )}
    >
      <Art name="check-4" className="relative" />
      <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / خيار الإجابة — State=Default
  'default-2': ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[12px] justify-end items-center pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-[6px] outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong overflow-hidden" />
      <p className="flex-1 min-w-0 text-right text-[16px] font-medium leading-[24px] text-text-primary">{t[0]}</p>
    </div>
  ),
});
