import { cx } from '../../ui';
import { variants } from '../variants';

export const Progress = variants('Progress', {
  // إضافة / Progress — Value=15
  '15': ({ className }) => (
    <div className={cx(className, 'bg-surface-motif rounded-full overflow-hidden')}>
      <div className="absolute right-[0px] w-[52.95px] top-[0px] bottom-[0px] bg-theme-accent rounded-full" />
    </div>
  ),
});
