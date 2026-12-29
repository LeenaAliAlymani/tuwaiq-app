import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldNetwork = variants('FieldNetwork', {
  // إضافة / صورة مجال / أنظمة الشبكات
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-network')}) center / contain no-repeat` }} />
  ),
});
