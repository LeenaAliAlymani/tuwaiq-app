import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldData = variants('FieldData', {
  // إضافة / صورة مجال / علم البيانات والذكاء الاصطناعي
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-ai')}) center / contain no-repeat` }} />
  ),
});
