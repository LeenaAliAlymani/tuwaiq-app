/** 01c-FirstLaunch-Onboarding-AcademyNumbers — Figma 466:26290 */
import { Screen, img } from '../ui';
import { go, set } from '../lib/actions';
import { MButton } from '../design-system/components';

export default function Screen01cFirstlaunchOnboardingAcademynumbers() {
  return (
    <Screen name="01c-firstlaunch-onboarding-academynumbers" minHeight={793} className="bg-surface-brand-strong">
      <div
        className="absolute inset-x-0 top-0 h-[430px] bleed-media"
        style={{ background: `url(${img('arena-event')}) center / cover no-repeat` }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[430px] bleed-media"
        style={{ background: 'linear-gradient(180deg, #2a1c6b1a 0%, #2a1c6b 100%)' }}
      />
      <div className="absolute right-[21.5px] w-[50px] top-[calc(76px+var(--dt))] flex gap-[6px] justify-end items-center overflow-hidden">
        <div className="relative w-[8px] shrink-0 h-[8px] bg-glass-on-photo/18 rounded-full overflow-hidden" />
        <div className="relative w-[8px] shrink-0 h-[8px] bg-glass-on-photo/18 rounded-full overflow-hidden" />
        <div className="relative w-[22px] shrink-0 h-[8px] bg-gradient-accent rounded-full overflow-hidden" />
      </div>
      <div className="absolute left-[21.5px] right-[21.5px] top-[calc(320px+var(--dt))] flex flex-col gap-[8px] items-start overflow-hidden">
        <p className="w-full wide-row shrink-0 text-right text-[30px] font-bold leading-[39px] text-text-on-action">أرقام تحكي عن طويق</p>
        <p className="w-full wide-row shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-on-brand-muted">
          أكاديمية سعودية تبني كفاءات التقنية مع كبرى الجهات العالمية.
        </p>
      </div>
      <div className="absolute right-[21.5px] w-[169px] top-[calc(407px+var(--dt))] min-h-[97px] flex flex-col gap-[2px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-glass-on-photo/18 rounded-[22px] outline-[0.5px] outline-solid -outline-offset-[0.5px] outline-glass-stroke/90 backdrop-blur-[12px] overflow-hidden">
        <p className="shrink-0 text-right whitespace-nowrap text-[26px] font-bold leading-[34px] text-text-on-action">+60 ألف</p>
        <p className="w-[137px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-on-brand-muted">خريج وخريجة</p>
      </div>
      <div className="absolute left-[21.5px] w-[169px] top-[calc(407px+var(--dt))] min-h-[97px] flex flex-col gap-[2px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-glass-on-photo/18 rounded-[22px] outline-[0.5px] outline-solid -outline-offset-[0.5px] outline-glass-stroke/90 backdrop-blur-[12px] overflow-hidden">
        <p className="shrink-0 text-right whitespace-nowrap text-[26px] font-bold leading-[34px] text-text-on-action">+80٪</p>
        <p className="w-[137px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-on-brand-muted">
          نسبة توظيف خريجي المعسكرات
        </p>
      </div>
      <div className="absolute right-[21.5px] w-[169px] bottom-[calc(239px+var(--sab))] h-[97px] flex flex-col gap-[2px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-glass-on-photo/18 rounded-[22px] outline-[0.5px] outline-solid -outline-offset-[0.5px] outline-glass-stroke/90 backdrop-blur-[12px] overflow-hidden">
        <p className="shrink-0 text-right whitespace-nowrap text-[26px] font-bold leading-[34px] text-text-on-action">+60</p>
        <p className="w-[137px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-on-brand-muted">شراكة عالمية</p>
      </div>
      <div className="absolute left-[21.5px] w-[169px] bottom-[calc(239px+var(--sab))] h-[97px] flex flex-col gap-[2px] items-start pt-[14px] pb-[14px] pr-[16px] pl-[16px] bg-glass-on-photo/18 rounded-[22px] outline-[0.5px] outline-solid -outline-offset-[0.5px] outline-glass-stroke/90 backdrop-blur-[12px] overflow-hidden">
        <p className="shrink-0 text-right whitespace-nowrap text-[26px] font-bold leading-[34px] text-text-on-action">+3 آلاف</p>
        <p className="w-[137px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-on-brand-muted">معسكر وبرنامج</p>
      </div>
      <MButton
        v="primary"
        className="absolute left-[21.5px] right-[21.5px] bottom-[calc(40px+var(--sab))] h-[48px]"
        t={['ابدأ رحلتك']}
        a={[[set('nav/interests-from', 'numbers'), go('05-firstlaunch-interests-selected', 'fade')]]}
      />
    </Screen>
  );
}
