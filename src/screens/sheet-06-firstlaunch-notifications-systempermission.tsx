/** Overlay / 06-FirstLaunch-Notifications-SystemPermission — Figma 928:37928 */
import { Screen, Tap } from '../ui';
import { go, when, ref, eq, or } from '../lib/actions';

export default function ScreenSheet06FirstlaunchNotificationsSystempermission() {
  return (
    <Screen name="sheet-06-firstlaunch-notifications-systempermission" overlay className="">
      <div className="absolute inset-x-0 inset-y-0 bleed-media bg-surface-scrim opacity-[0.45]" />
      <div
        className="absolute left-[46px] right-[47px] top-[calc(50%-114px)] h-[228px] flex flex-col items-start pt-[14px] pb-[14px] pr-[14px] pl-[14px]"
        dir="ltr"
      >
        <div className="absolute inset-x-0 top-[0px] bottom-[0px]">
          <div
            className="absolute inset-x-0 top-[0px] bottom-[0px] bg-ios-material/86 rounded-[34px] backdrop-blur-[12px] overflow-hidden"
            style={{ boxShadow: '0px 8px 48px 0px #00000040' }}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[10px] items-center pt-[8px] pb-[24px] pr-[8px] pl-[8px]">
          <p className="w-full shrink-0 text-right font-system text-[17px] font-semibold leading-[22px] text-ios-label tracking-[-0.43px]">
            “Tuwaiq Academy” Would Like to Send You Notifications
          </p>
          <p className="w-full shrink-0 text-right font-system text-[17px] font-normal leading-[22px] text-ios-label tracking-[-0.43px]">
            Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.
          </p>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] items-start">
          <Tap
            className="relative flex-1 min-w-0 min-h-[48px] flex gap-[10px] justify-center items-center pt-[13px] pb-[13px] pr-[16px] pl-[16px] rounded-full"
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
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px] bg-[#78788029] rounded-full" />
            <p className="shrink-0 relative text-left whitespace-nowrap font-system text-[17px] font-semibold leading-[22px] text-ios-label tracking-[-0.43px]">
              Don’t Allow
            </p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 min-h-[48px] flex gap-[10px] justify-center items-center pt-[13px] pb-[13px] pr-[16px] pl-[16px] bg-[#ffffff99] rounded-full"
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
          >
            <div className="absolute inset-x-0 top-[0px] bottom-[0px] bg-[#0088ff] rounded-full" />
            <p className="shrink-0 relative text-left whitespace-nowrap font-system text-[17px] font-semibold leading-[22px] text-[#ffffff] tracking-[-0.43px]">
              Allow
            </p>
          </Tap>
        </div>
      </div>
    </Screen>
  );
}
