import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldMechatronics = variants('FieldMechatronics', {
  // إضافة / صورة مجال / هندسة الميكاترونكس
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-chip')}) center / contain no-repeat` }} />
  ),
});
