import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const ConfirmationToast = variants('ConfirmationToast', {
  // إضافة / تأكيد
  default: ({ className, t }) => (
    <div
      className={cx(
        className,
        'toast-in flex gap-[12px] justify-end items-center pt-[10px] pb-[10px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
      style={{ boxShadow: '0px 8px 24px -6px #291c6b2e' }}
    >
      <Art name="check" className="relative" />
      <div className="relative flex-1 min-w-0 flex flex-col items-end overflow-hidden">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
});
