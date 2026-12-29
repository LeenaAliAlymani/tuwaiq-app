import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldApps = variants('FieldApps', {
  // إضافة / صورة مجال / تطوير البرمجيات والتطبيقات
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-apps')}) center / contain no-repeat` }} />
  ),
});
