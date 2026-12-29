import { cx } from '../../ui';
import { variants } from '../variants';

export const Avatar = variants('Avatar', {
  // إضافة / Avatar — Size=40
  '40': ({ className, t }) => (
    <div className={cx(className, 'flex justify-center items-center bg-theme-accent rounded-full')}>
      <p className="shrink-0 text-center whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-on-action">{t[0]}</p>
    </div>
  ),
});
