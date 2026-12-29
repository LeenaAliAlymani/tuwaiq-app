import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const Button = variants('Button', {
  // إضافة / Button — Type=Inverse, State=Default, Size=Full
  'inverse-default-full': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
      )}
      style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-2': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}>
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </div>
  ),
  // إضافة / Button — Type=Secondary, State=Default, Size=Full
  'secondary-default-full': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Text, State=Default, Size=Full
  'text-default-full': ({ className, t, a }) => (
    <Tap className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] rounded-[12px]')} on={a[0]}>
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-3': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <div className="relative w-[24px] shrink-0 h-[24px]">
        <Art name="vector-3" className="absolute left-[3px] top-[2px] text-text-on-action" />
      </div>
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Inverse, State=Default, Size=Full
  'inverse-default-full-2': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-action-inverse rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
      )}
      style={{ boxShadow: '4px 4px 0px 0px var(--action-primary)' }}
      on={a[0]}
    >
      <Art name="award" className="relative text-text-on-inverse" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-inverse">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Soft, State=Default, Size=Compact
  'soft-default-compact': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-4': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <Art name="book-20" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Secondary, State=Default, Size=Compact
  'secondary-default-compact': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong',
      )}
      on={a[0]}
    >
      <Art name="share" className="relative text-text-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-5': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <Art name="download" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Soft, State=Default, Size=Compact
  'soft-default-compact-2': ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default',
      )}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / Button — Type=Danger, State=Default, Size=Full
  'danger-default-full': ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-text-error',
      )}
      on={a[0]}
    >
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-error">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-6': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <Art name="plus-20" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
  // إضافة / Button — Type=Primary, State=Default, Size=Full
  'primary-default-full-7': ({ className, t, a }) => (
    <Tap
      className={cx(className, 'flex gap-[8px] justify-center items-center pr-[16px] pl-[16px] bg-action-primary rounded-[12px]')}
      on={a[0]}
    >
      <Art name="play-20" className="relative text-text-on-action" />
      <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">{t[0]}</p>
    </Tap>
  ),
});
