import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldSoftware = variants('FieldSoftware', {
  // إضافة / صورة مجال / هندسة البرمجيات
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-code')}) center / contain no-repeat` }} />
  ),
});
