import { Tap, cx } from '../../ui';
import { variants } from '../variants';

export const MButton = variants('MButton', {
  // Modern/Button — Type=Primary
  primary: ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center bg-action-primary rounded-[16px]')}
      style={{ boxShadow: '0px 8px 24px -4px var(--glow-brand)' }}
      on={a[0]}
    >
      <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // Modern/Button — Type=Primary
  'primary-2': ({ className, t }) => (
    <div
      className={cx(className, 'flex gap-[8px] justify-center items-center bg-action-primary rounded-[16px]')}
      style={{ boxShadow: '0px 8px 24px -4px var(--glow-brand)' }}
    >
      <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </div>
  ),
  // Modern/Button — Type=Secondary
  secondary: ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
      on={a[0]}
    >
      <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">{t[0]}</p>
    </Tap>
  ),
  // Modern/Button — Type=Secondary
  'secondary-2': ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center bg-surface-elevated rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">{t[0]}</p>
    </div>
  ),
  // Modern/Button — Type=Ghost
  ghost: ({ className, t, a }) => (
    <Tap className={cx(className, 'flex gap-[8px] justify-center items-center rounded-[16px]')} on={a[0]}>
      <p className="shrink-0 text-center whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">{t[0]}</p>
    </Tap>
  ),
});
