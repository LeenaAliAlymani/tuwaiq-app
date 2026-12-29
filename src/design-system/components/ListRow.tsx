import { Art, Tap, Toggle, cx } from '../../ui';
import { variants } from '../variants';

export const ListRow = variants('ListRow', {
  // إضافة / List Row — Trailing=Chevron
  chevron: ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="clock" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-2': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="help" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Toggle on
  'toggle-on': ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
        <div className="relative w-[20px] shrink-0 h-[20px]">
          <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
        </div>
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <Toggle id={t[2]} initial className="relative w-[48px] shrink-0 h-[44px]" />
    </div>
  ),
  // إضافة / List Row — Trailing=None
  none: ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <Art name="circle-check-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-3': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="map-pin-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-4': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="calendar-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=None
  'none-2': ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <Art name="star-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-5': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="megaphone" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Value
  value: ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
        <div className="relative w-[24px] shrink-0 h-[24px]">
          <Art name="vector-7" className="absolute left-[4px] top-[2px] text-icon-default" />
        </div>
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[2]}</p>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-6': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="users-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-7': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="mail-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-8': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="folder-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-9': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="award-2" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-10': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="cap-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-11': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="requests" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-12': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="message-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Value
  'value-2': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="folder-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">{t[2]}</p>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Toggle off
  'toggle-off': ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
        <div className="relative w-[20px] shrink-0 h-[20px]">
          <Art name="vector-5" className="absolute left-[2.5px] top-[1.67px] text-icon-default" />
        </div>
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <Toggle id={t[2]} className="relative w-[48px] shrink-0 h-[44px]" />
    </div>
  ),
  // إضافة / List Row — Trailing=Toggle on
  'toggle-on-2': ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <Art name="globe-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <Toggle id={t[2]} initial className="relative w-[48px] shrink-0 h-[44px]" />
    </div>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-13': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="award-2" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-14': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="megaphone" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-15': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="calendar-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-16': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="heart-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-17': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="id-card-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-18': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="users-24" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-19': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <div className="relative w-[24px] shrink-0 h-[24px] flex justify-center items-center rounded-full">
        <div className="relative w-[24px] shrink-0 h-[24px]">
          <Art name="vector-8" className="absolute left-[4px] top-[3px] text-icon-default" />
        </div>
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-20': ({ className, t, a }) => (
    <Tap className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')} on={a[0]}>
      <Art name="requests" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </Tap>
  ),
  // إضافة / List Row — Trailing=Chevron
  'chevron-21': ({ className, t }) => (
    <div className={cx(className, 'min-h-[56px] flex gap-[12px] justify-start items-center pt-[8px] pb-[8px]')}>
      <Art name="camera-2" className="relative text-icon-default" />
      <div className="relative flex-1 min-w-0 flex flex-col items-start">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
      <div className="relative w-[20px] shrink-0 h-[20px]">
        <Art name="vector-2" className="absolute left-[7.5px] top-[5px] text-icon-default" />
      </div>
    </div>
  ),
});
