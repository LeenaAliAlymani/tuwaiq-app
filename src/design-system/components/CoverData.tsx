import { img, cx } from '../../ui';
import { variants } from '../variants';

export const CoverData = variants('CoverData', {
  // إضافة / صورة / علم البيانات
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')} style={{ background: `url(${img('cover-web')}) center / cover no-repeat` }} />
  ),
});
