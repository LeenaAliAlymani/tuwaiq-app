import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldCloud = variants('FieldCloud', {
  // إضافة / صورة مجال / الحوسبة السحابية
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-cloud')}) center / contain no-repeat` }} />
  ),
});
