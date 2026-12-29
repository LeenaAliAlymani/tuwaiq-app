import { cx } from '../../ui';
import { variants } from '../variants';

export const FormSteps = variants('FormSteps', {
  // إضافة / Form Steps — Step=1
  '1': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
        <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
        <div className="relative flex-1 min-w-0 h-[4px] bg-surface-motif rounded-full" />
      </div>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-action">{t[0]}</p>
    </div>
  ),
  // إضافة / Form Steps — Step=3
  '3': ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[8px] items-start')}>
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
        <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
        <div className="relative flex-1 min-w-0 h-[4px] bg-action-primary rounded-full" />
      </div>
      <p className="w-full shrink-0 text-right text-[14px] font-semibold leading-[20px] text-text-action">{t[0]}</p>
    </div>
  ),
});
