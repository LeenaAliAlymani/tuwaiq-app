import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const MCheckbox = variants('MCheckbox', {
  // Modern/Checkbox — Checked=On
  on: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[10px] justify-start items-center')}>
      <Art name="check-22" className="relative" />
      <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-primary">{t[0]}</p>
    </div>
  ),
});
