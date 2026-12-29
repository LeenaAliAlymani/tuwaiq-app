import { img, cx } from '../../ui';
import { variants } from '../variants';

export const FieldCyber = variants('FieldCyber', {
  // إضافة / صورة مجال / الأمن السيبراني
  default: ({ className }) => (
    <div className={cx(className, '')} style={{ background: `url(${img('field-cyber')}) center / contain no-repeat` }} />
  ),
  // إضافة / صورة مجال / الأمن السيبراني
  'default-2': ({ className }) => (
    <div className={cx(className, 'rounded-[12px]')} style={{ background: `url(${img('field-cyber')}) center / contain no-repeat` }} />
  ),
});
