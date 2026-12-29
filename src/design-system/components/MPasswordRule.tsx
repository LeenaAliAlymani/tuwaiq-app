import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const MPasswordRule = variants('MPasswordRule', {
  // Modern/Password Rule — State=Met
  met: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[8px] justify-end items-center')}>
      <Art name="check-18" className="relative text-text-success" />
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-success">{t[0]}</p>
    </div>
  ),
});
