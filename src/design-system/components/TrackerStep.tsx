import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const TrackerStep = variants('TrackerStep', {
  // إضافة / Tracker Step — State=Done, Last=No
  'done-no': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[12px] justify-start items-start')}>
      <Art name="shape-18" className="relative self-stretch" />
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
  // إضافة / Tracker Step — State=Current, Last=No
  'current-no': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[12px] justify-start items-start')}>
      <div className="relative w-[32px] shrink-0 self-stretch flex flex-col gap-[4px] items-center">
        <div className="relative w-[32px] h-[32px] shrink-0 flex justify-center items-center bg-action-primary rounded-full">
          <div className="relative w-[12px] shrink-0 h-[12px] bg-text-on-action rounded-full" />
        </div>
        <div className="relative w-[2px] flex-1 min-h-0 bg-border-strong" />
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
  // إضافة / Tracker Step — State=Upcoming, Last=Yes
  'upcoming-yes': ({ className, t }) => (
    <div className={cx(className, 'flex gap-[12px] justify-start items-start')}>
      <div className="relative w-[32px] shrink-0 self-stretch flex flex-col gap-[4px] items-center">
        <div className="relative w-[32px] h-[32px] shrink-0 flex justify-center items-center bg-surface-card rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
          <div className="relative w-[8px] shrink-0 h-[8px] bg-border-strong rounded-full" />
        </div>
      </div>
      <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start pt-[4px] pb-[20px]">
        <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-secondary">{t[0]}</p>
        <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{t[1]}</p>
      </div>
    </div>
  ),
});
