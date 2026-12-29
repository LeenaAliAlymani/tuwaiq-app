import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldExecutive = variants('FieldExecutive', {
  // إضافة / صورة مجال / البرامج التنفيذية
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-data')}) center / contain no-repeat` }} />
  ),
});
