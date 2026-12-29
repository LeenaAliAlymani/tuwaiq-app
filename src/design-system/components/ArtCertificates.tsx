import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const ArtCertificates = variants('ArtCertificates', {
  // إضافة / رسمة / شهادات وشارات
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')}>
      <Art name="shape-14" className="absolute left-[26px] top-[30px] text-action-primary opacity-[0.05]" />
      <div className="absolute left-[89px] w-[90.21px] top-[90px] h-[90.21px]">
        <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
        <Art name="award-58" className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
      </div>
    </div>
  ),
});
