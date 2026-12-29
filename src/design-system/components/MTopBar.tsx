import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const MTopBar = variants('MTopBar', {
  // Modern/Top Bar — Action=None
  none: ({ className, a }) => (
    <div className={cx(className, 'flex justify-between items-center pr-[16px] pl-[16px]')}>
      <Tap
        className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-elevated rounded-[14px] overflow-hidden"
        style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
        on={a[0]}
        label="رجوع"
      >
        <Art name="chevron-right" className="relative text-icon-default" />
      </Tap>
      <div className="relative w-[44px] shrink-0 h-[44px] overflow-hidden" />
    </div>
  ),
  // Modern/Top Bar — Action=None
  'none-2': ({ className, t, a }) => (
    <div className={cx(className, 'flex justify-between items-center pr-[16px] pl-[16px]')}>
      <Tap
        className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center bg-surface-elevated rounded-[14px] overflow-hidden"
        style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
        on={a[0]}
        label="رجوع"
      >
        <Art name="chevron-right" className="relative text-icon-default" />
      </Tap>
      <p className="shrink-0 text-center whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
      <div className="relative w-[44px] shrink-0 h-[44px] overflow-hidden" />
    </div>
  ),
});
