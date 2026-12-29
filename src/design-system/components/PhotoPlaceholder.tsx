import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const PhotoPlaceholder = variants('PhotoPlaceholder', {
  // إضافة / Photo Placeholder
  default: ({ className, t }) => (
    <div
      className={cx(
        className,
        'flex flex-col gap-[4px] justify-center items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-dashed -outline-offset-[1px] outline-border-strong',
      )}
    >
      <Art name="camera-24" className="relative text-icon-default" />
      <p className="w-full shrink-0 text-center text-[14px] font-semibold leading-[20px] text-text-secondary">{t[0]}</p>
      <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">{t[1]}</p>
    </div>
  ),
});
