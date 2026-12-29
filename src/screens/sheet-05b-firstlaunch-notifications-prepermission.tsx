/** Overlay / 05b-FirstLaunch-Notifications-PrePermission — Figma 852:37028 */
import { Art, Screen, Tap } from '../ui';
import { go, swap, close, when, ref, eq, or } from '../lib/actions';
import { ArtChat, Button } from '../design-system/components';

export default function ScreenSheet05bFirstlaunchNotificationsPrepermission() {
  return (
    <Screen name="sheet-05b-firstlaunch-notifications-prepermission" overlay className="">
      <Tap className="absolute inset-x-0 inset-y-0 bleed-media bg-[#00000040]" on={[close()]} label="تعتيم — يغلق الورقة"></Tap>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] items-center pt-[12px] pb-[34px] pr-[22px] pl-[22px] bg-surface-elevated rounded-t-[32px] max-h-[calc(100dvh-40px)] overflow-y-auto scrollbar-none"
        style={{ boxShadow: '0px -8px 32px 0px var(--shadow-brand-12)' }}
        data-sheet
      >
        <div className="relative w-[40px] h-[5px] shrink-0 bg-border-default rounded-full" />
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start overflow-hidden">
          <ArtChat v="default" className="relative w-full h-[134px] shrink-0" />
          <p className="w-full shrink-0 relative text-center text-[24px] font-bold leading-[32px] text-text-primary">
            نبلغك أول ما يفتح التسجيل؟
          </p>
          <p className="w-full shrink-0 relative text-center text-[14px] font-normal leading-[20px] text-text-secondary">
            نرسل لك تنبيه إذا فُتح معسكر في علم البيانات والذكاء الاصطناعي أو تطوير البرمجيات والتطبيقات، وقبل ما يغلق التسجيل.
          </p>
          <div className="relative w-full shrink-0 flex gap-[10px] justify-end items-center pt-[10px] pb-[10px] pr-[14px] pl-[14px] bg-surface-brand-soft rounded-[16px] overflow-hidden">
            <div className="relative w-[24px] shrink-0 h-[24px]">
              <Art name="vector" className="absolute left-[3px] top-[2px] text-text-action" />
            </div>
            <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] items-start overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-primary">
                فُتح التسجيل في معسكر تحليل البيانات
              </p>
              <p className="shrink-0 text-right whitespace-nowrap text-[12px] font-medium leading-[16px] text-text-secondary">
                يغلق 7 يناير · حضوري في الرياض
              </p>
            </div>
          </div>
          <Button
            v="primary-default-full"
            className="relative w-full min-h-[48px] shrink-0"
            t={['فعّل الإشعارات']}
            a={[[swap('sheet-06-firstlaunch-notifications-systempermission', 'fade')]]}
          />
          <p className="w-full shrink-0 relative text-center text-[14px] font-semibold leading-[20px] text-text-action">مو الحين</p>
          <Tap
            className="absolute inset-x-0 top-[380px] h-[44px] overflow-hidden"
            on={[
              when(
                [eq(ref('nav/interests-from'), 'shared'), [go('44-shared-home-default', 'fade')]],
                [
                  or(eq(ref('nav/interests-from'), 'guest'), eq(ref('nav/interests-from'), 'personal')),
                  [go('09c-visitor-home-personalized', 'fade')],
                ],
                [true, [go('09-guest-home', 'fade')]],
              ),
            ]}
            label="مو الحين"
          ></Tap>
        </div>
      </div>
    </Screen>
  );
}
