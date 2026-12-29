import { Art, cx } from '../../ui';
import { variants } from '../variants';

export const AchievementBadge = variants('AchievementBadge', {
  // إضافة / Achievement Badge — State=Unlocked
  unlocked: ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-30" className="absolute left-[16px] top-[6px]" />
      <Art name="logo-mark-2" className="absolute left-[54px] top-[30px] text-text-on-action" />
      <p className="absolute left-[28px] w-[120px] top-[82px] h-[36px] text-center text-[26px] font-semibold leading-[36px] text-text-on-action">
        {t[0]}
      </p>
      <div className="absolute left-[28px] w-[104px] top-[128px] h-[36px] bg-surface-brand-strong rounded-[8px] overflow-hidden">
        <p className="absolute left-[2px] w-[84px] top-[2px] h-[32px] text-center text-[22px] font-semibold leading-[32px] text-text-on-action">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[112px] w-[48px] top-[122px] h-[48px] bg-surface-brand-soft rounded-full outline-[3px] outline-solid -outline-offset-[3px] outline-art-light-violet" />
      <Art name="award-28" className="absolute left-[122px] top-[132px] text-text-action" />
    </div>
  ),
  // إضافة / Achievement Badge — State=Locked
  locked: ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-32" className="absolute left-[6.55px] top-[2.45px]" />
      <Art name="logo-mark-4" className="absolute left-[22.09px] top-[12.27px] text-text-secondary" />
      <p className="absolute left-[11.45px] w-[49.09px] top-[33.55px] h-[14.73px] text-center text-[10.64px] font-semibold leading-[14.73px] text-text-secondary">
        {t[0]}
      </p>
      <div className="absolute left-[11.45px] w-[42.55px] top-[52.36px] h-[14.73px] bg-border-strong rounded-[3.27px] overflow-hidden">
        <p className="absolute left-[0px] w-[34.36px] top-[0.82px] h-[13.09px] text-center text-[9px] font-semibold leading-[13.09px] text-text-primary">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[45.82px] w-[19.64px] top-[49.91px] h-[19.64px] bg-surface-brand-soft rounded-full outline-[1.23px] outline-solid -outline-offset-[1.23px] outline-border-strong" />
      <Art name="lock-11" className="absolute left-[49.91px] top-[54px] text-text-secondary" />
    </div>
  ),
  // إضافة / Achievement Badge — State=Current
  current: ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-33" className="absolute left-[6.55px] top-[2.45px]" />
      <Art name="logo-mark-4" className="absolute left-[22.09px] top-[12.27px] text-text-action" />
      <p className="absolute left-[11.45px] w-[49.09px] top-[33.55px] h-[14.73px] text-center text-[10.64px] font-semibold leading-[14.73px] text-text-action">
        {t[0]}
      </p>
      <div className="absolute left-[11.45px] w-[42.55px] top-[52.36px] h-[14.73px] bg-action-primary rounded-[3.27px] overflow-hidden">
        <p className="absolute left-[0px] w-[34.36px] top-[0.82px] h-[13.09px] text-center text-[9px] font-semibold leading-[13.09px] text-text-on-action">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[45.82px] w-[19.64px] top-[49.91px] h-[19.64px] bg-surface-brand-soft rounded-full outline-[1.23px] outline-solid -outline-offset-[1.23px] outline-action-primary" />
      <Art name="clock-11" className="absolute left-[49.91px] top-[54px] text-text-action" />
    </div>
  ),
  // إضافة / Achievement Badge — State=Unlocked
  'unlocked-2': ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-34" className="absolute left-[6.55px] top-[2.45px]" />
      <Art name="logo-mark-4" className="absolute left-[22.09px] top-[12.27px] text-text-on-action" />
      <p className="absolute left-[11.45px] w-[49.09px] top-[33.55px] h-[14.73px] text-center text-[10.64px] font-semibold leading-[14.73px] text-text-on-action">
        {t[0]}
      </p>
      <div className="absolute left-[11.45px] w-[42.55px] top-[52.36px] h-[14.73px] bg-surface-brand-strong rounded-[3.27px] overflow-hidden">
        <p className="absolute left-[0.82px] w-[34.36px] top-[0.82px] h-[13.09px] text-center text-[9px] font-semibold leading-[13.09px] text-text-on-action">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[45.82px] w-[19.64px] top-[49.91px] h-[19.64px] bg-surface-brand-soft rounded-full outline-[1.23px] outline-solid -outline-offset-[1.23px] outline-art-light-violet" />
      <Art name="award-11" className="absolute left-[49.91px] top-[54px] text-text-action" />
    </div>
  ),
  // إضافة / Achievement Badge — State=Unlocked
  'unlocked-3': ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-36" className="absolute left-[8px] top-[3px]" />
      <Art name="logo-mark-6" className="absolute left-[27px] top-[15px] text-text-on-action" />
      <p className="absolute left-[14px] w-[60px] top-[41px] h-[18px] text-center text-[13px] font-semibold leading-[18px] text-text-on-action">
        {t[0]}
      </p>
      <div className="absolute left-[14px] w-[52px] top-[64px] h-[18px] bg-surface-brand-strong rounded-[4px] overflow-hidden">
        <p className="absolute left-[1px] w-[42px] top-[1px] h-[16px] text-center text-[11px] font-semibold leading-[16px] text-text-on-action">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[56px] w-[24px] top-[61px] h-[24px] bg-surface-brand-soft rounded-full outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-art-light-violet" />
      <Art name="award-14" className="absolute left-[61px] top-[66px] text-text-action" />
    </div>
  ),
  // إضافة / Achievement Badge — State=Current
  'current-2': ({ className, t }) => (
    <div className={cx(className, '')}>
      <Art name="shape-37" className="absolute left-[8px] top-[3px]" />
      <Art name="logo-mark-6" className="absolute left-[27px] top-[15px] text-text-action" />
      <p className="absolute left-[14px] w-[60px] top-[41px] h-[18px] text-center text-[13px] font-semibold leading-[18px] text-text-action">
        {t[0]}
      </p>
      <div className="absolute left-[14px] w-[52px] top-[64px] h-[18px] bg-action-primary rounded-[4px] overflow-hidden">
        <p className="absolute left-[0px] w-[42px] top-[1px] h-[16px] text-center text-[11px] font-semibold leading-[16px] text-text-on-action">
          {t[1]}
        </p>
      </div>
      <div className="absolute left-[56px] w-[24px] top-[61px] h-[24px] bg-surface-brand-soft rounded-full outline-[1.5px] outline-solid -outline-offset-[1.5px] outline-action-primary" />
      <Art name="clock-14" className="absolute left-[61px] top-[66px] text-text-action" />
    </div>
  ),
});
