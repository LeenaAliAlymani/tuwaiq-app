import { img, cx } from '../../ui';
import { variants } from '../variants';

export const CoverCloud = variants('CoverCloud', {
  // إضافة / صورة / الحوسبة السحابية
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')} style={{ background: `url(${img('cover-meetup')}) center / cover no-repeat` }} />
  ),
});
