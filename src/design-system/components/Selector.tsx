import { cx } from '../../ui';
import { variants } from '../variants';

export const Selector = variants('Selector', {
  // إضافة / Selector — Kind=Radio, State=Off
  'radio-off': ({ className }) => (
    <div className={cx(className, 'overflow-hidden')}>
      <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-border-strong" />
    </div>
  ),
  // إضافة / Selector — Kind=Radio, State=On
  'radio-on': ({ className }) => (
    <div className={cx(className, 'overflow-hidden')}>
      <div className="absolute left-[0px] w-[24px] top-[0px] bottom-[0px] bg-surface-base rounded-full outline-[2px] outline-solid -outline-offset-[2px] outline-action-primary" />
      <div className="absolute left-[6px] w-[12px] top-[6px] h-[12px] bg-action-primary rounded-full" />
    </div>
  ),
});
