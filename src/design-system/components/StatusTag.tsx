import { cx } from '../../ui';
import { variants } from '../variants';

export const StatusTag = variants('StatusTag', {
  // إضافة / Status Tag — Tone=Brand
  brand: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-surface-motif rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-action">{t[0]}</p>
    </div>
  ),
  // إضافة / Status Tag — Tone=Success
  success: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-surface-success rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">{t[0]}</p>
    </div>
  ),
  // إضافة / Status Tag — Tone=Neutral
  neutral: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-border-default rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / Status Tag — Tone=On brand
  'on-brand': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-surface-motif-on-brand rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-on-action">{t[0]}</p>
    </div>
  ),
  // إضافة / Status Tag — Tone=Warning
  warning: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-surface-warning rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-warning">{t[0]}</p>
    </div>
  ),
  // إضافة / Status Tag — Tone=Error
  error: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[10px] pl-[10px] bg-surface-error rounded-full')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-error">{t[0]}</p>
    </div>
  ),
});
