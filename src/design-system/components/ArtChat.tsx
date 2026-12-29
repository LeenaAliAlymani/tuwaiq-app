import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const ArtChat = variants('ArtChat', {
  // إضافة / رسمة / محادثة وإشعارات
  default: ({ className }) => (
    <div className={cx(className, 'overflow-hidden')}>
      <Art name="shape-10" className="absolute left-[calc(50%-86.4px)] top-[7px] text-action-primary opacity-[0.05]" />
      <div className="absolute left-[calc(50%-36.09px)] w-[72.17px] top-[38px] h-[72.17px]">
        <div className="absolute left-[0px] w-[72.17px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[3.2px] outline-solid -outline-offset-[3.2px] outline-tq-accent-default blur-[1.6px] opacity-[0.7]" />
        <Art name="message" className="absolute left-[13.29px] top-[12.39px] text-action-primary" />
      </div>
    </div>
  ),
  // إضافة / رسمة / محادثة وإشعارات
  'default-2': ({ className }) => (
    <div className={cx(className, 'overflow-hidden')}>
      <Art name="shape-14" className="absolute left-[26px] top-[30px] text-action-primary opacity-[0.05]" />
      <div className="absolute left-[89px] w-[90.21px] top-[90px] h-[90.21px]">
        <div className="absolute left-[0px] w-[90.21px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[4px] outline-solid -outline-offset-[4px] outline-tq-accent-default blur-[2px] opacity-[0.7]" />
        <Art name="message-58" className="absolute left-[16.61px] top-[15.49px] text-action-primary" />
      </div>
    </div>
  ),
});
