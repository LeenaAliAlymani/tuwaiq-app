import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const Notification = variants('Notification', {
  // إضافة / Notification — State=Read
  read: ({ className, t }) => (
    <div
      className={cx(
        className,
        'card-cell flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <Art name="clock-40" className="relative" />
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
          <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full opacity-[0]" />
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
        <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t[2]}</p>
      </div>
    </div>
  ),
  // إضافة / Notification — State=Read
  'read-2': ({ className, t }) => (
    <div
      className={cx(
        className,
        'card-cell flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <Art name="message-40" className="relative" />
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
          <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full opacity-[0]" />
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
        <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t[2]}</p>
      </div>
    </div>
  ),
  // إضافة / Notification — State=Read
  'read-3': ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[12px] justify-end items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <Art name="attend-40" className="relative" />
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-end overflow-hidden">
        <div className="relative w-full shrink-0 flex gap-[8px] justify-end items-center overflow-hidden">
          <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
          <div className="relative w-[8px] shrink-0 h-[8px] bg-status-alert rounded-full opacity-[0]" />
        </div>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
        <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">{t[2]}</p>
      </div>
    </div>
  ),
});
