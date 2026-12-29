import { img, cx } from '../../ui';
import { variants } from '../variants';

export const CoverCyber = variants('CoverCyber', {
  // إضافة / صورة / الأمن السيبراني
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')} style={{ background: `url(${img('cover-cyber')}) center / cover no-repeat` }} />
  ),
});
