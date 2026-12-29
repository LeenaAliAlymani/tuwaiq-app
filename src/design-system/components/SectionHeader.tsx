import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const SectionHeader = variants('SectionHeader', {
  // إضافة / Section Header — Action=Off
  off: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[8px] justify-start items-center')}>
      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / Section Header — Action=On
  on: ({ className, t, a }) => (
    <Tap className={cx(className, 'flex gap-[8px] justify-start items-center')} on={a[0]}>
      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      <div className="relative shrink-0 min-h-[44px] flex justify-start items-center">
        <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">{t[1]}</p>
          <Art name="arrow-left" className="relative text-text-action" />
        </div>
      </div>
    </Tap>
  ),
  // إضافة / Section Header — Action=On
  'on-2': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[8px] justify-start items-center')}>
      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      <div className="relative shrink-0 min-h-[44px] flex justify-start items-center">
        <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">{t[1]}</p>
          <Art name="arrow-left" className="relative text-text-action" />
        </div>
      </div>
    </div>
  ),
  // إضافة / Section Header — Action=On
  'on-3': ({ className, t, a }) => (
    <Tap className={cx(className, 'flex gap-[8px] justify-start items-center')} on={a[0]}>
      <p className="flex-1 min-w-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
      <div className="relative shrink-0 min-h-[44px] flex justify-start items-center">
        <div className="relative shrink-0 flex gap-[6px] justify-end items-center overflow-hidden">
          <Art name="user-plus-20" className="relative text-text-action" />
          <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-action">{t[1]}</p>
        </div>
      </div>
    </Tap>
  ),
});
