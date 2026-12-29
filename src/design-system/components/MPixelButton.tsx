import { Art, Tap, cx } from '../../ui';
import { variants } from '../variants';

export const MPixelButton = variants('MPixelButton', {
  // Modern/Pixel Button — State=Default
  default: ({ className, t, a }) => (
    <Tap
      className={cx(
        className,
        'flex gap-[10px] justify-center items-center pr-[22px] pl-[22px] bg-surface-elevated rounded-[12px] outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary',
      )}
      style={{ boxShadow: '-4px 4px 0px 0px #4d2eb2ff' }}
      on={a[0]}
    >
      <p className="shrink-0 text-left whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-action">{t[0]}</p>
      <Art name="modern-icon-pixel-arrow" className="relative text-action-primary" />
    </Tap>
  ),
});
