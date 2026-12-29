import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const StreakDay = variants('StreakDay', {
  // إضافة / يوم السلسلة — State=Done
  done: ({ className, t }) => (
    <div className={cx(className, 'flex flex-col gap-[4px] items-center')}>
      <Art name="check-5" className="relative" />
      <p className="shrink-0 text-center whitespace-nowrap text-[12px] font-semibold leading-[16px] text-text-on-action">{t[0]}</p>
    </div>
  ),
});
