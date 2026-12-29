/** 01b-FirstLaunch-Onboarding-AcademyOffer — Figma 466:26242 */
import { Art, Screen, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { MButton } from '../design-system/components';

export default function Screen01bFirstlaunchOnboardingAcademyoffer() {
  return (
    <Screen name="01b-firstlaunch-onboarding-academyoffer" minHeight={672} className="bg-surface-canvas">
      <div className="absolute right-[21.5px] w-[50px] top-[calc(76px+var(--dt))] flex gap-[6px] justify-end items-center overflow-hidden">
        <div className="relative w-[8px] shrink-0 h-[8px] bg-border-default rounded-full overflow-hidden" />
        <div className="relative w-[22px] shrink-0 h-[8px] bg-action-primary rounded-full overflow-hidden" />
        <div className="relative w-[8px] shrink-0 h-[8px] bg-border-default rounded-full overflow-hidden" />
      </div>
      <p className="absolute left-[21.5px] w-[36px] top-[calc(58px+var(--dt))] h-[44px] text-right flex flex-col justify-center text-[14px] font-semibold leading-[20px] text-text-action">
        تخطي
      </p>
      <div className="absolute left-[21.5px] right-[21.5px] top-[calc(112px+var(--dt))] flex flex-col gap-[8px] items-start overflow-hidden">
        <p className="w-full wide-row shrink-0 text-right text-[30px] font-bold leading-[39px] text-text-primary">ثلاث طرق تتعلّم فيها</p>
        <p className="w-full wide-row shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
          اختر اللي يناسب وقتك وهدفك، وكلها بشهادات ومحتوى عملي.
        </p>
      </div>
      <div
        className="absolute left-[21.5px] right-[21.5px] top-[calc(199px+var(--dt))] h-[260px] rounded-[28px] overflow-hidden"
        style={{ background: `url(${img('camp-classroom')}) center / cover no-repeat`, boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
      >
        <div
          className="absolute inset-x-0 top-[0px] bottom-[0px]"
          style={{ background: 'linear-gradient(180deg, #291c6b00 20%, #291c6be6 100%)' }}
        />
        <div className="absolute right-[16px] w-[97px] top-[16px] flex justify-end items-start pt-[5px] pb-[5px] pr-[10px] pl-[10px] bg-glass-on-photo/18 rounded-full outline-[0.5px] outline-solid -outline-offset-[0.5px] outline-glass-stroke/90 backdrop-blur-[12px] overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-on-action">الأطول والأعمق</p>
        </div>
        <div className="absolute left-[34px] right-[16px] top-[198px] flex flex-col gap-[2px] items-start overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[20px] font-bold leading-[28px] text-text-on-action">المعسكرات</p>
          <p className="w-full wide-row shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-on-brand-muted">
            من شهر إلى 9 أشهر، وتنتهي بالتوظيف للمتميزين.
          </p>
        </div>
      </div>
      <div className="absolute left-[21.5px] right-[21.5px] top-[calc(471px+var(--dt))] flex gap-[12px] justify-end items-start overflow-hidden">
        <div className="relative flex-1 min-w-0 max-w-[169px] flex flex-col gap-[10px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-type-program rounded-[24px] overflow-hidden">
          <div
            className="relative w-[44px] h-[44px] shrink-0 flex justify-center items-center bg-surface-elevated rounded-[14px] overflow-hidden"
            style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
          >
            <Art name="book" className="relative text-icon-active" />
          </div>
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">البرامج</p>
          <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
            من أسبوع إلى 3 أسابيع، لتطوير مهارة محددة.
          </p>
        </div>
        <div className="relative flex-1 min-w-0 max-w-[169px] flex flex-col gap-[10px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-type-meet rounded-[24px] overflow-hidden">
          <div
            className="relative w-[44px] h-[44px] shrink-0 flex justify-center items-center bg-surface-elevated rounded-[14px] overflow-hidden"
            style={{ boxShadow: '0px 12px 32px -8px var(--shadow-soft)' }}
          >
            <Art name="users" className="relative text-icon-active" />
          </div>
          <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">اللقاءات</p>
          <p className="w-full shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">
            جلسات معرفية مع جهات رائدة في التقنية.
          </p>
        </div>
      </div>
      <MButton
        v="primary"
        className="absolute left-[21.5px] right-[21.5px] bottom-[calc(40px+var(--sab))] h-[48px]"
        t={['التالي']}
        a={[[go('01c-firstlaunch-onboarding-academynumbers', 'fade')]]}
      />
      <Tap
        className="absolute left-[17.5px] w-[44px] top-[calc(58px+var(--dt))] h-[44px] overflow-hidden"
        on={[set('nav/interests-from', 'offer'), go('05-firstlaunch-interests-selected', 'fade')]}
        label="تخطي"
      ></Tap>
    </Screen>
  );
}
