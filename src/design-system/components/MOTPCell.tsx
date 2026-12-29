import { cx } from '../../ui';
import { variants } from '../variants';

export const MOTPCell = variants('MOTPCell', {
  // Modern/OTP Cell — State=Filled
  filled: ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <p className="shrink-0 text-left whitespace-nowrap font-plex text-[20px] font-normal leading-[28px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // Modern/OTP Cell — State=Error
  error: ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex justify-center items-center bg-surface-elevated rounded-[16px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-status-alert',
      )}
    >
      <p className="shrink-0 text-left whitespace-nowrap font-plex text-[20px] font-normal leading-[28px] text-text-error">{t[0]}</p>
    </div>
  ),
});
