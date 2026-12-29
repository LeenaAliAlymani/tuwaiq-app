import { img, cx } from '../../ui';
import { variants } from '../variants';

export const CoverAi = variants('CoverAi', {
  // إضافة / صورة / الذكاء الاصطناعي
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')} style={{ background: `url(${img('cover-ai')}) center / cover no-repeat` }} />
  ),
  // إضافة / صورة / الذكاء الاصطناعي
  'default-2': ({ className }) => (
    <div
      className={cx(className, 'rounded-[20px] overflow-hidden')}
      style={{ background: `url(${img('cover-ai')}) center / cover no-repeat` }}
    />
  ),
});
