import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const TopBar = variants('TopBar', {
  // إضافة / Top Bar — Action=None
  none: ({ className, t, a }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]')}>
      <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={a[0]} label="رجوع">
        <Art name="chevron-right-24" className="relative text-text-primary" />
      </Tap>
      <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
    </div>
  ),
  // إضافة / Top Bar — Action=Icon
  icon: ({ className, t, a }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]')}>
      <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={a[0]} label="رجوع">
        <Art name="chevron-right-24" className="relative text-text-primary" />
      </Tap>
      <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
      <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={a[1]} label="مشاركة">
        <Art name="share-24" className="relative text-text-primary" />
      </Tap>
    </div>
  ),
  // إضافة / Top Bar — Action=Icon
  'icon-2': ({ className, t, a }) => (
    <div className={cx(className, 'flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]')}>
      <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={a[0]} label="رجوع">
        <Art name="chevron-right-24" className="relative text-text-primary" />
      </Tap>
      <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
      <Tap className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center" on={a[1]} label="الإعدادات">
        <Art name="settings-2" className="relative text-text-primary" />
      </Tap>
    </div>
  ),
});
