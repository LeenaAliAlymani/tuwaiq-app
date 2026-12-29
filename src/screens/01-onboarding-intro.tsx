/** 01 · التعريف — صورة التخرج — Figma 315:56397 */
import { Screen, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { Button } from '../design-system/components';

export default function Screen01OnboardingIntro() {
  return (
    <Screen name="01-onboarding-intro" minHeight={287} className="bg-surface-brand-strong">
      <div
        className="absolute inset-x-0 inset-y-0 bleed-media"
        style={{ background: `url(${img('graduation-crowd')}) center / cover no-repeat` }}
      />
      <div
        className="absolute inset-x-0 inset-y-0 bleed-media"
        style={{ background: 'linear-gradient(180deg, #2a1c6b00 0%, #2a1c6b26 45%, #2a1c6bf2 100%)' }}
      />
      <Tap
        className="absolute left-[18px] top-[calc(58px+var(--dt))] min-w-[44px] h-[44px] flex justify-center items-center text-[14px] font-semibold leading-[20px] text-text-on-action"
        on={[set('nav/interests-from', 'intro'), go('05-firstlaunch-interests-selected', 'fade')]}
      >
        تخطي
      </Tap>
      <div className="absolute inset-x-0 bottom-[calc(12px+var(--sab))] flex flex-col gap-[12px] items-start pr-[21.5px] pl-[21.5px] overflow-hidden">
        <div className="relative shrink-0 flex justify-end items-start pt-[5px] pb-[5px] pr-[12px] pl-[12px] bg-surface-motif-on-brand rounded-full overflow-hidden">
          <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-on-action">
            أكثر من 55 ألف خريج
          </p>
        </div>
        <p className="w-full wide-row shrink-0 text-right whitespace-pre-line text-[30px] font-bold leading-[40px] text-text-on-action">
          {'تعلّم تقنيات المستقبل\nفي مكانٍ واحد'}
        </p>
        <p className="w-full wide-row shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-brand-muted">
          معسكرات وبرامج ولقاءات، وتطبيق يرافقك من أول تسجيل لين يوم تخرّجك.
        </p>
        <div className="relative w-[10px] h-[8px] shrink-0 overflow-hidden" />
        <Button
          v="inverse-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['ابدأ رحلتك']}
          a={[[go('01b-firstlaunch-onboarding-academyoffer', 'fade')]]}
        />
        <Tap
          className="w-full h-[44px] shrink-0 text-center flex flex-col justify-center text-[14px] font-semibold leading-[20px] text-text-on-action"
          on={[go('07-login-default', 'fade')]}
        >
          عندي حساب، تسجيل الدخول
        </Tap>
      </div>
    </Screen>
  );
}
