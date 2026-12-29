import { cx } from '../../ui';
import { variants } from '../variants';

export const MDivider = variants('MDivider', {
  // Modern/Divider
  default: ({ className, t }) => (
    <div className={cx(className, 'flex gap-[12px] justify-end items-center')}>
      <div className="relative flex-1 min-w-0 h-[1px] bg-border-default" />
      <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">{t[0]}</p>
      <div className="relative flex-1 min-w-0 h-[1px] bg-border-default" />
    </div>
  ),
});
