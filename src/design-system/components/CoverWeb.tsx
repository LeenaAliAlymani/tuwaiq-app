import { img, cx } from '../../ui';
import { variants } from '../variants';

export const CoverWeb = variants('CoverWeb', {
  // إضافة / صورة / تطوير الويب
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')} style={{ background: `url(${img('cover-cloud')}) center / cover no-repeat` }} />
  ),
});
